# Demo pública · Grupo Gosén

Solo front (Vite + React + Tailwind): sin backend ni base de datos.
Proyectos, precios, estados y asesores son de ejemplo.

```bash
pnpm install
pnpm dev      # http://localhost:3100
pnpm build    # carpeta estática en dist/
```

Vercel detecta Vite solo; `vercel.json` pide a los buscadores que no la indexen.

## Panel de administración

`/#/admin` (candado en la barra, o al pie de página). Entra con un botón, sin contraseña.
Permite crear, editar, ocultar y eliminar proyectos, lotes, asesores y preguntas, y cambiar
nombre, textos de portada y contacto.

Los cambios se guardan **solo en el navegador** donde se hacen (`localStorage`). Para que
todos los visitantes los vean hace falta un backend. "Reiniciar demo" vuelve al inicio.

## Valores iniciales

| Qué | Archivo |
|---|---|
| Marca, portada y contacto | `src/data/brand.ts` |
| Asesores | `src/data/advisors.ts` |
| Proyectos y lotes | `src/data/projects.ts`, `src/data/lots-mirador.json` |
| Preguntas frecuentes | `src/data/faqs.ts` |
| Colores | `src/index.css` |

Con el número de WhatsApp vacío se abre WhatsApp con el mensaje escrito y la persona elige el contacto.

## Fotografías

`public/img/` son fotos de [Unsplash](https://unsplash.com/license) (uso libre), solo de referencia.
Antes de usar el sitio de verdad, cambiarlas por fotos propias de los proyectos: la de portada
y la de cada proyecto se suben desde el panel.
