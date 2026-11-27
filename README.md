# Wist Brand: web estática para GitHub Pages

HTML, CSS y JavaScript sin dependencias. Basta con subir los archivos.

```
index.html        Inicio: hero, best sellers, cómo funciona NFC, novedades, garantías y sobre nosotros
catalogo.html     Tienda con filtros y ficha de producto (fotos, tallas, guía de medidas)
contacto.html     Contacto, precio para grupos y envío de vídeo NFC (Formspree)
legal.html        Aviso legal, privacidad, condiciones de venta y cookies
404.html          Página de error
styles.css        Estilos
products.js    ← CATÁLOGO: precios, fotos y enlaces de Stripe (lo único que editarás a menudo)
script.js      Menú móvil, render de productos, modal y formularios
img/              Fotos de producto
```

## Estado (27/11/2026)
- Web publicada en https://tescomaesp.github.io/wistbrand/
- Stripe: 11 Payment Links creados en **modo prueba** (talla en desplegable, envío 3,50 € a España, teléfono, códigos promocionales). Tarjeta de prueba: 4242 4242 4242 4242, cualquier fecha futura y CVC.
- Formspree: formulario `xppdeadg` conectado (contacto + newsletter), avisos a carlos.banomo@tescoma.es.
- Pendiente: activar la cuenta de Stripe y pasar los enlaces a modo real · datos legales (titular, NIF, dirección) · WhatsApp.

## Checklist original

### 1. Fotos
Ejecuta `descargar-imagenes.ps1` (Windows: clic derecho > Ejecutar con PowerShell) o `bash descargar-imagenes.sh` (Mac/Linux).
Así se descargan las 50 fotos de Wix en `img/`. Mientras no lo hagas, la web las sigue mostrando desde Wix, así que también funciona sin este paso.

### 2. Stripe Payment Links (un enlace por producto)
1. Ve a dashboard.stripe.com > **Catálogo de productos** y crea cada producto con su precio en EUR.
2. Ve a **Payment Links** > **Nuevo**, elige el producto y configura:
   - **Recopilar direcciones de envío** (España) y añade la tarifa de envío (3,50 €, o gratis a partir de 70 €).
   - **Añadir campo personalizado** > *Desplegable* "Talla" con las tallas del producto (no aplica a gorras ni a la bolsa).
   - **Permitir ajustar la cantidad**.
   - En *Página de confirmación*, añade un mensaje de este tipo: "Envíanos tu vídeo en wistbrand…/contacto.html con tu nº de pedido".
3. Copia el enlace `https://buy.stripe.com/...` y pégalo en `products.js`, en el campo `stripe:` del producto.
   Mientras ese campo esté vacío, el botón muestra "Próximamente". Para marcar un producto como agotado, usa `soldOut: true`.

### 3. Formspree
Crea un formulario gratis en formspree.io y sustituye `TU_ID_AQUI` en `contacto.html`, `index.html`, `catalogo.html`, `legal.html` y `404.html`.
Busca y reemplaza en todos los archivos `formspree.io/f/TU_ID_AQUI` por `formspree.io/f/tuID`.

### 4. Datos pendientes (marcados en amarillo en legal.html)
- `legal.html`: titular, NIF y dirección. **Son obligatorios por la LSSI.**
- WhatsApp en `contacto.html`: busca `34600000000` y `+34 600 000 000`.

### 5. Subir a GitHub Pages
1. Ve a github.com > **New repository** (público), con un nombre como `wistbrand`.
2. Pulsa **Add file** > **Upload files** y arrastra todo el contenido de esta carpeta, sin la carpeta en sí. Después pulsa **Commit**.
3. Ve a **Settings** > **Pages** > *Source: Deploy from a branch* > `main` / `(root)` y pulsa **Save**.
4. En 1-2 minutos la web estará en `https://TU_USUARIO.github.io/wistbrand/`.
5. (Opcional) Dominio propio: en *Settings > Pages > Custom domain* escribe `www.wistbrand.es` y crea en tu proveedor DNS un registro CNAME `www` que apunte a `TU_USUARIO.github.io`.
