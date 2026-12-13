# Fábrica de Peluches Mundo Disney

Sitio en Next.js. El deploy a producción es automático en Vercel desde la rama `main`.

- Blog: cada entrada se agrega **al inicio** del arreglo `blogPosts` en `lib/blog-data.ts` (la lista de `/blog` no ordena por fecha).
- Build: usa `next build --webpack`. Turbopack falla al restaurar la caché de build por el módulo interno de `next/font/google` que usa `app/layout.tsx`. Si alguien quiere volver a Turbopack, primero hay que pasar esas fuentes a `next/font/local`.

## Precios: de dónde salen

Los precios que ve el cliente salen de la base de datos (Turso, tablas `products` y `product_variants`) y se editan en el panel `/admin`.

`lib/products-data.ts` **no es la fuente de verdad**. Es una copia estática que solo alimenta el sitemap y el rango del filtro de precios de las páginas de categoría. No lo uses para un feed, un PDF ni una lista de precios: se queda viejo sin avisar.

Desfases conocidos en ese archivo, dejados a propósito hasta enero para no tocar el catálogo en temporada alta:

- Llavero Surtidos: el archivo dice 20.000 y 40.000; la web muestra 30.000 y 60.000.
- Cervical Fútbol Argentina: el archivo dice 20.000 en la variante "Sin Antifaz"; la web muestra 25.000 y el campo base de la base dice 50.000.
- 17 productos cambiaron de id en la base (los cojines pasaron de 235-241 a 201-218); el archivo todavía tiene los ids viejos.

El arreglo de fondo, pendiente para enero: que el filtro de precios lea de la misma consulta que los productos y que este archivo deje de usarse para precios.
