import { useCallback, useEffect, useMemo, useRef, useState, type KeyboardEvent, type PointerEvent } from 'react';
import {
    FOCUS_MAX_FACTOR,
    FOCUS_PADDING,
    IDENTITY_VIEWPORT,
    NO_INSETS,
    centerOnPoint,
    clampViewport,
    fitViewport,
    hasArea,
    isRectVisible,
    panBy,
    pinchTo,
    viewportForRect,
    zoomAt,
    zoomLimits,
    type Insets,
    type Point,
    type Rect,
    type Size,
    type Viewport,
    type ZoomLimits,
} from './plan-viewport';

export interface PanZoomOptions {
    content: Rect | null;
    /** Zona que se encuadra al inicio y al reiniciar; por defecto, todo el contenido. */
    framing?: Rect | null;
    insets?: Insets;
    maxZoomFactor?: number;
}

export interface FocusRectOptions {
    insets?: Insets;
    padding?: number;
    maxFactor?: number;
}

interface PanGesture {
    kind: 'pan';
    startPointer: Point;
    startView: Viewport;
}

interface PinchGesture {
    kind: 'pinch';
    startView: Viewport;
    a: Point;
    b: Point;
    ids: [number, number];
}

type Gesture = PanGesture | PinchGesture;

interface LiveState {
    content: Rect | null;
    size: Size;
    insets: Insets;
    limits: ZoomLimits | null;
}

const TAP_SLOP = 8;
const BUTTON_ZOOM_STEP = 1.6;
const KEY_PAN_STEP = 80;
const KEY_ZOOM_STEP = 1.25;
const WHEEL_SENSITIVITY = 0.0018;
const PINCH_WHEEL_SENSITIVITY = 0.012;
const LINE_HEIGHT_PX = 16;

const areaCenter = (size: Size, insets: Insets): Point => ({
    x: insets.left + (size.width - insets.left - insets.right) / 2,
    y: insets.top + (size.height - insets.top - insets.bottom) / 2,
});

export function usePanZoom({ content, framing = null, insets = NO_INSETS, maxZoomFactor }: PanZoomOptions) {
    const [container, setContainer] = useState<HTMLDivElement | null>(null);
    const [size, setSize] = useState<Size>({ width: 0, height: 0 });
    const [custom, setCustom] = useState<Viewport | null>(null);
    const [animating, setAnimating] = useState(false);
    const [gesturing, setGesturing] = useState(false);

    const { top, right, bottom, left } = insets;
    const stableInsets = useMemo<Insets>(
        () => ({ top: top, right: right, bottom: bottom, left: left }),
        [top, right, bottom, left],
    );

    const limits = useMemo(
        () => (content && hasArea(size) ? zoomLimits(content, size, maxZoomFactor) : null),
        [content, size, maxZoomFactor],
    );

    const view = useMemo<Viewport>(() => {
        if (!content || !limits) return IDENTITY_VIEWPORT;
        return custom
            ? clampViewport(custom, content, size, stableInsets, limits)
            : fitViewport(content, size, framing ?? undefined);
    }, [content, framing, limits, custom, size, stableInsets]);

    const live = useRef<LiveState>({ content: content, size: size, insets: stableInsets, limits: limits });
    const latest = useRef<Viewport>(view);
    const pointers = useRef(new Map<number, Point>());
    const gesture = useRef<Gesture | null>(null);
    const dragged = useRef(false);

    useEffect(() => {
        live.current = { content: content, size: size, insets: stableInsets, limits: limits };
        latest.current = view;
    }, [content, size, stableInsets, limits, view]);

    useEffect(() => {
        if (!container) return;

        const measure = () => {
            const next = { width: container.clientWidth, height: container.clientHeight };
            setSize((previous) =>
                previous.width === next.width && previous.height === next.height ? previous : next,
            );
        };

        if (typeof ResizeObserver === 'undefined') {
            const frame = requestAnimationFrame(measure);
            window.addEventListener('resize', measure);
            return () => {
                cancelAnimationFrame(frame);
                window.removeEventListener('resize', measure);
            };
        }

        const observer = new ResizeObserver(measure);
        observer.observe(container);
        return () => observer.disconnect();
    }, [container]);

    const commit = useCallback((next: Viewport, animate: boolean) => {
        latest.current = next;
        setAnimating(animate);
        setCustom(next);
    }, []);

    const localPoint = useCallback(
        (clientX: number, clientY: number): Point => {
            const rect = container?.getBoundingClientRect();
            return { x: clientX - (rect?.left ?? 0), y: clientY - (rect?.top ?? 0) };
        },
        [container],
    );

    useEffect(() => {
        if (!container) return;

        const onWheel = (event: WheelEvent) => {
            // En un sitio público la rueda debe seguir bajando la página: acerca
            // solo después de hacer clic en el plano (o con Ctrl).
            if (!event.ctrlKey && !container.contains(document.activeElement)) return;
            event.preventDefault();

            const { content: box, size: area, insets: reserved, limits: bounds } = live.current;
            if (!box || !bounds) return;

            const unit = event.deltaMode === 1 ? LINE_HEIGHT_PX : event.deltaMode === 2 ? area.height : 1;
            const sensitivity = event.ctrlKey ? PINCH_WHEEL_SENSITIVITY : WHEEL_SENSITIVITY;
            const factor = Math.exp(-event.deltaY * unit * sensitivity);
            const rect = container.getBoundingClientRect();
            const anchor = { x: event.clientX - rect.left, y: event.clientY - rect.top };

            commit(zoomAt(latest.current, factor, anchor, box, area, reserved, bounds), false);
        };

        container.addEventListener('wheel', onWheel, { passive: false });
        return () => container.removeEventListener('wheel', onWheel);
    }, [container, commit]);

    const capture = useCallback((target: HTMLElement, pointerId: number) => {
        try {
            target.setPointerCapture(pointerId);
        } catch {
            // El puntero ya termino: no hay nada que capturar.
        }
    }, []);

    const onPointerDown = useCallback(
        (event: PointerEvent<HTMLElement>) => {
            if (event.pointerType === 'mouse' && event.button !== 0) return;

            const point = localPoint(event.clientX, event.clientY);
            pointers.current.set(event.pointerId, point);

            if (pointers.current.size === 1) {
                dragged.current = false;
                gesture.current = { kind: 'pan', startPointer: point, startView: latest.current };
                return;
            }

            if (pointers.current.size === 2) {
                const ids = [...pointers.current.keys()] as [number, number];
                const [a, b] = ids.map((id) => pointers.current.get(id)!);
                gesture.current = { kind: 'pinch', startView: latest.current, a: a, b: b, ids: ids };
                dragged.current = true;
                setAnimating(false);
                setGesturing(true);
                ids.forEach((id) => capture(event.currentTarget, id));
            }
        },
        [capture, localPoint],
    );

    const onPointerMove = useCallback(
        (event: PointerEvent<HTMLElement>) => {
            if (!pointers.current.has(event.pointerId)) return;

            const point = localPoint(event.clientX, event.clientY);
            pointers.current.set(event.pointerId, point);

            const current = gesture.current;
            const { content: box, size: area, insets: reserved, limits: bounds } = live.current;
            if (!current || !box || !bounds) return;

            if (current.kind === 'pinch') {
                const a = pointers.current.get(current.ids[0]);
                const b = pointers.current.get(current.ids[1]);
                if (a && b) {
                    commit(
                        pinchTo({ view: current.startView, a: current.a, b: current.b }, { a: a, b: b }, box, area, reserved, bounds),
                        false,
                    );
                }
                return;
            }

            const dx = point.x - current.startPointer.x;
            const dy = point.y - current.startPointer.y;

            if (!dragged.current) {
                if (Math.hypot(dx, dy) < TAP_SLOP) return;
                dragged.current = true;
                setGesturing(true);
                capture(event.currentTarget, event.pointerId);
            }

            commit(panBy(current.startView, dx, dy, box, area, reserved, bounds), false);
        },
        [capture, commit, localPoint],
    );

    const releasePointer = useCallback((event: PointerEvent<HTMLElement>) => {
        pointers.current.delete(event.pointerId);

        if (pointers.current.size === 1 && gesture.current?.kind === 'pinch') {
            const [remaining] = [...pointers.current.values()];
            gesture.current = { kind: 'pan', startPointer: remaining, startView: latest.current };
            return;
        }

        if (pointers.current.size === 0) {
            gesture.current = null;
            setGesturing(false);
        }
    }, []);

    const zoomBy = useCallback(
        (factor: number, anchor?: Point) => {
            const { content: box, size: area, insets: reserved, limits: bounds } = live.current;
            if (!box || !bounds) return;

            commit(
                zoomAt(latest.current, factor, anchor ?? areaCenter(area, reserved), box, area, reserved, bounds),
                true,
            );
        },
        [commit],
    );

    const zoomIn = useCallback(() => zoomBy(BUTTON_ZOOM_STEP), [zoomBy]);
    const zoomOut = useCallback(() => zoomBy(1 / BUTTON_ZOOM_STEP), [zoomBy]);

    const reset = useCallback(() => {
        setAnimating(true);
        setCustom(null);
    }, []);

    const focusRect = useCallback(
        (rect: Rect, options: FocusRectOptions = {}) => {
            const { content: box, size: area, insets: reserved, limits: bounds } = live.current;
            if (!box || !bounds) return;

            commit(
                viewportForRect(rect, box, area, options.insets ?? reserved, bounds, {
                    padding: options.padding ?? FOCUS_PADDING,
                    maxScale: bounds.min * (options.maxFactor ?? FOCUS_MAX_FACTOR),
                }),
                true,
            );
        },
        [commit],
    );

    const centerOn = useCallback(
        (point: Point, insetsOverride?: Insets) => {
            const { content: box, size: area, insets: reserved, limits: bounds } = live.current;
            if (!box || !bounds) return;

            commit(centerOnPoint(latest.current, point, box, area, insetsOverride ?? reserved, bounds), true);
        },
        [commit],
    );

    const revealRect = useCallback(
        (rect: Rect, point: Point, insetsOverride?: Insets) => {
            const { size: area, insets: reserved } = live.current;
            if (isRectVisible(latest.current, rect, area, insetsOverride ?? reserved)) return;

            centerOn(point, insetsOverride);
        },
        [centerOn],
    );

    const onKeyDown = useCallback(
        (event: KeyboardEvent<HTMLElement>) => {
            const { content: box, size: area, insets: reserved, limits: bounds } = live.current;
            if (!box || !bounds || event.altKey || event.ctrlKey || event.metaKey) return;

            const move = (dx: number, dy: number) => {
                event.preventDefault();
                commit(panBy(latest.current, dx, dy, box, area, reserved, bounds), true);
            };

            switch (event.key) {
                case '+':
                case '=':
                    event.preventDefault();
                    zoomBy(KEY_ZOOM_STEP);
                    break;
                case '-':
                case '_':
                    event.preventDefault();
                    zoomBy(1 / KEY_ZOOM_STEP);
                    break;
                case '0':
                    event.preventDefault();
                    reset();
                    break;
                case 'ArrowLeft':
                    move(KEY_PAN_STEP, 0);
                    break;
                case 'ArrowRight':
                    move(-KEY_PAN_STEP, 0);
                    break;
                case 'ArrowUp':
                    move(0, KEY_PAN_STEP);
                    break;
                case 'ArrowDown':
                    move(0, -KEY_PAN_STEP);
                    break;
            }
        },
        [commit, reset, zoomBy],
    );

    const wasDragged = useCallback(() => dragged.current, []);

    return {
        containerRef: setContainer,
        handlers: {
            onPointerDown: onPointerDown,
            onPointerMove: onPointerMove,
            onPointerUp: releasePointer,
            onPointerCancel: releasePointer,
            onKeyDown: onKeyDown,
        },
        view: view,
        size: size,
        limits: limits,
        animating: animating && !gesturing,
        gesturing: gesturing,
        canZoomIn: limits ? view.scale < limits.max * 0.999 : false,
        canZoomOut: limits ? view.scale > limits.min * 1.001 : false,
        isFramed: custom === null,
        zoomIn: zoomIn,
        zoomOut: zoomOut,
        reset: reset,
        focusRect: focusRect,
        centerOn: centerOn,
        revealRect: revealRect,
        wasDragged: wasDragged,
    };
}
