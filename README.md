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
La tienda se genera estáticamente, pero `/api/location` necesita el adaptador Vercel y su función de servidor. Despliega el repositorio completo en Vercel, no solo `dist/`. Usa la raíz del dominio `comuny-dar.com` para esta prueba.

## Personalización
- `src/data/products.ts`: catálogo, categorías, precios en MXN y descripciones.
- `src/components/Shop.tsx`: tienda, búsqueda, filtros, ordenamiento, fichas, carrito y checkout.
- `src/styles/global.css`: identidad visual, colores y diseño responsivo.
- `public/products/`: recurso local de respaldo si falla una fotografía externa.
- `src/pages/index.astro`: título y metadatos.

## Alcance
Las fotografías son referenciales; los precios y envíos son ficticios. El carrito persiste en localStorage. El formulario de checkout no envía datos, no guarda datos personales y no realiza cobros. La referencia de pedido solo se muestra durante la sesión de interfaz; el checkout no tiene backend ni base de datos. Usa datos ficticios. El laboratorio `/asistencia` y el aviso de la página principal guardan mediciones en Supabase únicamente con autorización explícita y código de prueba.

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


## Laboratorio de ubicación (sin geocerca)

1. En AntimatterMX, ejecutar `supabase/002_location_measurements.sql` en SQL Editor. Es independiente de cualquier migración anterior; no necesita `001_attendance_lab.sql` ni modifica registros anteriores.
2. Conservar el `.env` local que ya funciona. Añadir `ATTENDANCE_TEST_CODE` con un código generado mediante `openssl rand -hex 24`. Mantener `LOCATION_TEST_ENABLED=true`. `.env.example` contiene solo marcadores.
3. En Vercel → Settings → Environment Variables, configurar para Production `SUPABASE_URL`, `SUPABASE_SECRET_KEY`, `LOCATION_TEST_ENABLED` y `ATTENDANCE_TEST_CODE`. Activar Automatically expose System Environment Variables para que `VERCEL=1` permita identificar el proxy de confianza. No compartir la clave secreta ni el código en GitHub. La URL debe llevar un solo `https://`.
4. `npm ci`, `npm run build` y `npm run dev`. Abrir `http://localhost:4321/asistencia` y probar con el código. Desde un móvil usar el dominio HTTPS de producción; HTTP sobre una IP de la LAN no es un contexto seguro para geolocalización.
5. Al desplegar, compartir `https://comuny-dar.com/asistencia` y el código solo con participantes informados. En la raíz se abre un aviso una vez por sesión de pestaña. Solo después de introducir el código y pulsar Aceptar y compartir se solicita el permiso nativo y se registra automáticamente una lectura de alta precisión. El formulario de /asistencia conserva su medición de 20 segundos. El participante autoriza y pulsa Medir y registrar ubicación; se toman lecturas hasta 20 segundos, se selecciona la de menor incertidumbre y se guarda una sola. Puede cancelar antes del envío. No hay radio ni umbral de precisión. Si deniega el permiso o no hay lectura, no se inserta ningún registro.

La tabla registra latitud y longitud sin redondear, incertidumbre reportada, IP pública de conexión (o dirección local al probar en localhost), tipo aproximado de dispositivo, versión de consentimiento, UUID y fecha/hora del servidor. Si la IP no está disponible se registra NULL, nunca se inventa. La IP no identifica de manera única un dispositivo: NAT, redes móviles, VPN y proxies pueden compartirla o modificarla. Las coordenadas de la API se pueden falsificar; este laboratorio no acredita presencia física ni identidad individual. El código compartido no reemplaza autenticación de empleados. No usar para decisiones laborales ni habilitar seguimiento continuo. Restringir el acceso a RH y administradores autorizados, informar a los participantes y eliminar los datos de prueba al terminar. La RPC restringida aplica un límite global de 30 registros por minuto.

Consultar registros en SQL Editor:

```sql
SELECT id, created_at AT TIME ZONE 'America/Mexico_City' AS hora_local,
       latitude, longitude, accuracy_m, request_ip, device_type
FROM public.comunydar_location_measurements
ORDER BY created_at DESC;
```

Limpieza manual al terminar el laboratorio (o después de siete días):

```sql
DELETE FROM public.comunydar_location_measurements
WHERE created_at < now() - interval '7 days';
```

Deshabilitar el laboratorio cambiando `LOCATION_TEST_ENABLED=false` y redesplegando. Revocar/rotar el código si se comparte fuera del grupo autorizado. La tienda y el checkout no recopilan ubicación por sí solos. El aviso inicial de RH permite continuar sin compartir; el botón al pie reabre el aviso.

### Pruebas

`node --experimental-strip-types --test tests/location-measurement.test.mjs` verifica precisión sin umbral, preservación de coordenadas, validación de consentimiento y selección de lectura. Probar también aceptación, cancelación, denegación y registro de IP desde el dominio desplegado. Verificar en Supabase que no se insertan filas al cancelar. No se realizó la compilación integral en el entorno de generación (Node inferior al requisito y dependencias no instaladas).

### Aviso de entrada
No requiere migraciones nuevas ni cambios en las variables existentes. En la página principal el aviso se muestra una vez por sesión de pestaña; no se guardan código ni coordenadas en sessionStorage. Al aceptar el aviso con código, la API getCurrentPosition solicita una lectura de alta precisión (máximo 30 s, sin caché) y se envía al mismo endpoint. Si el usuario deniega, cancela antes del envío o no se obtiene lectura, no se envían coordenadas. La página /asistencia conserva la medición de 20 s. No hay seguimiento posterior ni captura por el mero hecho de visitar el sitio.
