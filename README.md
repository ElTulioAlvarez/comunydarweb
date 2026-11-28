# ComunydarShop
Demo de tienda en español (México) con Astro, React, TypeScript, Tailwind CSS y Zustand. Conserva las versiones y el lockfile del proyecto inicial.

## Desarrollo (Linux Mint)
Usa una versión de Node compatible con `engines` en package.json (>=22.23.4).

```bash
npm ci
npm run dev
```
Abre http://localhost:4321/. Para acceder desde otro equipo de tu red: `npm run dev -- --host 0.0.0.0`.

## Producción
```bash
npm run build
npm run preview
```
Publica el contenido de `dist/` en tu hosting estático. Para una subruta, por ejemplo `/shop/`, usa `SHOP_BASE=/shop/ npm run build`. Para un dominio raíz o subdominio, usa el build normal. No requiere servidor Node en producción.

## Personalización
- `src/data/products.ts`: catálogo, categorías, precios en MXN y descripciones.
- `src/components/Shop.tsx`: tienda, búsqueda, filtros, ordenamiento, fichas, carrito y checkout.
- `src/styles/global.css`: identidad visual, colores y diseño responsivo.
- `public/products/`: recurso local de respaldo si falla una fotografía externa.
- `src/pages/index.astro`: título y metadatos.

## Alcance
Las fotografías son referenciales; los precios y envíos son ficticios. El carrito persiste en localStorage. El formulario de checkout no envía datos, no guarda datos personales y no realiza cobros. La referencia de pedido solo se muestra durante la sesión de interfaz; no hay backend ni base de datos. Usa datos ficticios.

## Pruebas manuales
1. Buscar un producto, cambiar categoría y ordenar precios.
2. Abrir una ficha y agregar un artículo.
3. Cambiar cantidades, eliminar un producto y verificar el total; envío de $99 MXN, gratis desde $799 MXN.
4. Recargar y verificar la persistencia del carrito.
5. Completar checkout con datos ficticios, verificar referencia y carrito vacío.
6. Probar la interfaz en móvil y con teclado; Escape cierra los diálogos.

## Fotografías
Fotografías de referencia de Pexels mediante su CDN; requieren Internet. No se pudieron descargar al entorno de edición ni comprobar su carga directa. Sustituir por archivos propios antes de comercializar productos reales. Fuentes y licencia: https://www.pexels.com/license/
- Taza de cerámica: https://www.pexels.com/photo/white-ceramic-mug-on-brown-wooden-table-6174506/
- Tabla de madera: https://www.pexels.com/photo/wooden-cutting-boards-on-kitchen-table-6208155/
- Jarrón de cerámica: https://www.pexels.com/photo/gray-ceramic-vase-on-the-table-8251758/
- Vela decorativa: https://www.pexels.com/photo/green-plant-beside-white-ceramic-mug-and-pot-8101124/
- Cojín decorativo: https://www.pexels.com/photo/pillow-on-couch-19977531/
- Juego de toallas: https://www.pexels.com/photo/gray-bath-towel-in-the-cabinet-7947260/
- Canasta organizadora: https://www.pexels.com/photo/wicker-basket-for-home-storage-in-modern-interior-34667258/
- Planta con maceta: https://www.pexels.com/photo/green-plant-in-pot-on-table-16903700/
- Portada: https://www.pexels.com/photo/ceramic-vases-and-a-candle-8217492/
