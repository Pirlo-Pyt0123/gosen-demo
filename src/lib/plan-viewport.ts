export interface Size {
    width: number;
    height: number;
}

export interface Point {
    x: number;
    y: number;
}

export interface Rect {
    x: number;
    y: number;
    w: number;
    h: number;
}

export interface Insets {
    top: number;
    right: number;
    bottom: number;
    left: number;
}

/** pantalla = contenido * scale + (x, y) */
export interface Viewport {
    scale: number;
    x: number;
    y: number;
}

export interface ZoomLimits {
    min: number;
    max: number;
}

export interface FocusOptions {
    padding?: number;
    maxScale?: number;
}

export const NO_INSETS: Insets = { top: 0, right: 0, bottom: 0, left: 0 };
export const IDENTITY_VIEWPORT: Viewport = { scale: 1, x: 0, y: 0 };
export const FIT_PADDING = 12;
export const MAX_ZOOM_FACTOR = 40;
export const FOCUS_PADDING = 48;
export const FOCUS_MAX_FACTOR = 14;

const clamp = (value: number, min: number, max: number): number => Math.min(Math.max(value, min), max);

export const hasArea = (size: Size): boolean => size.width > 0 && size.height > 0;

export const distance = (a: Point, b: Point): number => Math.hypot(a.x - b.x, a.y - b.y);

export const midpoint = (a: Point, b: Point): Point => ({ x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 });

export function fitScale(content: Rect, size: Size, padding: number = FIT_PADDING): number {
    const width = Math.max(size.width - padding * 2, 1);
    const height = Math.max(size.height - padding * 2, 1);
    return Math.min(width / content.w, height / content.h);
}

export function zoomLimits(content: Rect, size: Size, maxFactor: number = MAX_ZOOM_FACTOR): ZoomLimits {
    const min = fitScale(content, size);
    return { min: min, max: min * maxFactor };
}

function available(size: Size, insets: Insets): { width: number; height: number } {
    return {
        width: Math.max(size.width - insets.left - insets.right, 1),
        height: Math.max(size.height - insets.top - insets.bottom, 1),
    };
}

function clampAxis(
    position: number,
    contentStart: number,
    contentLength: number,
    scale: number,
    insetStart: number,
    availableLength: number,
): number {
    const scaledLength = contentLength * scale;
    if (scaledLength <= availableLength) {
        return insetStart + (availableLength - scaledLength) / 2 - contentStart * scale;
    }

    const max = insetStart - contentStart * scale;
    const min = insetStart + availableLength - (contentStart + contentLength) * scale;
    return clamp(position, min, max);
}

export function clampViewport(
    view: Viewport,
    content: Rect,
    size: Size,
    insets: Insets,
    limits: ZoomLimits,
): Viewport {
    const scale = clamp(view.scale, limits.min, limits.max);
    const area = available(size, insets);

    return {
        scale: scale,
        x: clampAxis(view.x, content.x, content.w, scale, insets.left, area.width),
        y: clampAxis(view.y, content.y, content.h, scale, insets.top, area.height),
    };
}

export function fitViewport(content: Rect, size: Size, focus?: Rect): Viewport {
    const limits = zoomLimits(content, size);
    if (!focus) return clampViewport({ scale: limits.min, x: 0, y: 0 }, content, size, NO_INSETS, limits);

    return viewportForRect(focus, content, size, NO_INSETS, limits, { padding: FIT_PADDING });
}

export function contentToScreen(view: Viewport, point: Point): Point {
    return { x: point.x * view.scale + view.x, y: point.y * view.scale + view.y };
}

export function screenToContent(view: Viewport, point: Point): Point {
    return { x: (point.x - view.x) / view.scale, y: (point.y - view.y) / view.scale };
}

export function zoomAt(
    view: Viewport,
    factor: number,
    anchor: Point,
    content: Rect,
    size: Size,
    insets: Insets,
    limits: ZoomLimits,
): Viewport {
    const scale = clamp(view.scale * factor, limits.min, limits.max);
    const applied = scale / view.scale;

    return clampViewport(
        {
            scale: scale,
            x: anchor.x - (anchor.x - view.x) * applied,
            y: anchor.y - (anchor.y - view.y) * applied,
        },
        content,
        size,
        insets,
        limits,
    );
}

export function panBy(
    view: Viewport,
    dx: number,
    dy: number,
    content: Rect,
    size: Size,
    insets: Insets,
    limits: ZoomLimits,
): Viewport {
    return clampViewport({ ...view, x: view.x + dx, y: view.y + dy }, content, size, insets, limits);
}

export function pinchTo(
    start: { view: Viewport; a: Point; b: Point },
    now: { a: Point; b: Point },
    content: Rect,
    size: Size,
    insets: Insets,
    limits: ZoomLimits,
): Viewport {
    const startDistance = distance(start.a, start.b);
    if (startDistance === 0) return start.view;

    const scale = clamp(start.view.scale * (distance(now.a, now.b) / startDistance), limits.min, limits.max);
    const anchor = screenToContent(start.view, midpoint(start.a, start.b));
    const center = midpoint(now.a, now.b);

    return clampViewport(
        { scale: scale, x: center.x - anchor.x * scale, y: center.y - anchor.y * scale },
        content,
        size,
        insets,
        limits,
    );
}

export function centerOnPoint(
    view: Viewport,
    point: Point,
    content: Rect,
    size: Size,
    insets: Insets,
    limits: ZoomLimits,
): Viewport {
    const area = available(size, insets);

    return clampViewport(
        {
            scale: view.scale,
            x: insets.left + area.width / 2 - point.x * view.scale,
            y: insets.top + area.height / 2 - point.y * view.scale,
        },
        content,
        size,
        insets,
        limits,
    );
}

export function viewportForRect(
    rect: Rect,
    content: Rect,
    size: Size,
    insets: Insets,
    limits: ZoomLimits,
    options: FocusOptions = {},
): Viewport {
    const padding = options.padding ?? FOCUS_PADDING;
    const area = available(size, insets);
    const wanted = Math.min(
        Math.max(area.width - padding * 2, 1) / Math.max(rect.w, 1e-6),
        Math.max(area.height - padding * 2, 1) / Math.max(rect.h, 1e-6),
    );
    const scale = clamp(wanted, limits.min, Math.min(limits.max, options.maxScale ?? limits.max));
    const center = { x: rect.x + rect.w / 2, y: rect.y + rect.h / 2 };

    return centerOnPoint({ scale: scale, x: 0, y: 0 }, center, content, size, insets, limits);
}

export function isRectVisible(view: Viewport, rect: Rect, size: Size, insets: Insets): boolean {
    const topLeft = contentToScreen(view, { x: rect.x, y: rect.y });
    const bottomRight = contentToScreen(view, { x: rect.x + rect.w, y: rect.y + rect.h });

    return (
        topLeft.x >= insets.left &&
        topLeft.y >= insets.top &&
        bottomRight.x <= size.width - insets.right &&
        bottomRight.y <= size.height - insets.bottom
    );
}

export function unionBounds(rects: Rect[]): Rect | null {
    if (rects.length === 0) return null;

    const minX = Math.min(...rects.map((rect) => rect.x));
    const minY = Math.min(...rects.map((rect) => rect.y));
    const maxX = Math.max(...rects.map((rect) => rect.x + rect.w));
    const maxY = Math.max(...rects.map((rect) => rect.y + rect.h));

    return { x: minX, y: minY, w: maxX - minX, h: maxY - minY };
}

export function inflateRect(rect: Rect, ratio: number): Rect {
    const dx = rect.w * ratio;
    const dy = rect.h * ratio;

    return { x: rect.x - dx, y: rect.y - dy, w: rect.w + dx * 2, h: rect.h + dy * 2 };
}

export function pointsBounds(points: number[][]): Rect | null {
    if (points.length === 0) return null;

    let minX = Infinity;
    let minY = Infinity;
    let maxX = -Infinity;
    let maxY = -Infinity;
    for (const [x, y] of points) {
        minX = Math.min(minX, x);
        minY = Math.min(minY, y);
        maxX = Math.max(maxX, x);
        maxY = Math.max(maxY, y);
    }

    return { x: minX, y: minY, w: maxX - minX, h: maxY - minY };
}

export function polygonCentroid(points: number[][]): Point {
    let area = 0;
    let cx = 0;
    let cy = 0;

    for (let index = 0; index < points.length; index++) {
        const [x1, y1] = points[index];
        const [x2, y2] = points[(index + 1) % points.length];
        const cross = x1 * y2 - x2 * y1;
        area += cross;
        cx += (x1 + x2) * cross;
        cy += (y1 + y2) * cross;
    }

    if (Math.abs(area) < 1e-9) {
        const bounds = pointsBounds(points);
        return bounds ? { x: bounds.x + bounds.w / 2, y: bounds.y + bounds.h / 2 } : { x: 0, y: 0 };
    }

    return { x: cx / (3 * area), y: cy / (3 * area) };
}
