# Tekofit · Landing page

Landing page de Tekofit, la plataforma para entrenadores y nutricionistas. Está construida como sitio estático con HTML semántico, Tailwind CSS y JavaScript sin dependencias de runtime.

## Ver la página

La página ya incluye el CSS compilado, así que podés abrirla directamente o servirla con PHP:

```bash
# Desde la raíz del proyecto
php -S 127.0.0.1:8000
```

Luego abrí `http://127.0.0.1:8000`.

En XAMPP, copiá la carpeta del proyecto dentro de `htdocs` y accedé desde el navegador.

## Desarrollo

```bash
npm install
npm run dev      # Tailwind en modo watch
npm run build    # Compila y minifica assets/css/app.css
```

### Estructura

```
index.html                    Landing completa
src/input.css                 Fuente de Tailwind + estilos de componentes
tailwind.config.js            Tokens de marca, colores, fuentes y breakpoints
assets/css/app.css            CSS compilado (generado)
assets/js/main.js             Menú móvil, reveals, planes, formulario y FAQ
assets/brand/                 Logos, favicon y imagen Open Graph
```

## Puntos de personalización

- **Marca y colores:** `tailwind.config.js` (`ink`, `brand`, `cream`, `moss`, etc.).
- **Estilos de componentes:** `src/input.css`.
- **Precios y planes:** sección `#planes` de `index.html` y los objetos `offers` del JSON-LD en el `<head>`.
- **Formulario / WhatsApp:** al enviar, `assets/js/main.js` arma un mensaje con los datos y abre `https://wa.me/595961244434`. Para cambiar el número, modificá la constante `WHATSAPP_NUMBER` y los enlaces `wa.me` del HTML.
- **Login:** todos los accesos apuntan a `https://tekofit.com/login`.
- **Imagen Open Graph:** `assets/brand/og-tekofit.png`. El `og:image` apunta a `https://tekofit.com/assets/brand/og-tekofit.png`; si el sitio se publica en otro dominio, actualizá esa URL en el `<head>`.
- **Límites comerciales asumidos:** Free 5 alumnos de prueba; Tradicional hasta 50 alumnos; Pro alumnos ilimitados. Ajustalos si tu operación es distinta.

## Formulario de demo

No requiere backend. El botón **Agendar Demo**:

1. Valida los campos del formulario.
2. Construye un mensaje con nombre, email, WhatsApp, perfil, cantidad de alumnos, plan y descripción.
3. Abre WhatsApp con el mensaje listo para enviar al +595 961 244 434.

Si querés guardar los leads en una base de datos o enviarlos por email, reemplazá el handler de `submit` en `assets/js/main.js` por una llamada a tu endpoint.

## Accesibilidad y rendimiento

- HTML semántico, landmarks, skip link y foco visible.
- Menú móvil con `aria-expanded`, cierre con `Escape`, bloqueo de scroll y devolución de foco.
- Respeto de `prefers-reduced-motion`.
- Sin librerías JavaScript externas.
- Fuentes de Google Fonts (Manrope y Sora) con `display=swap`.
- No se usan imágenes de stock: las vistas de producto son mockups HTML/CSS.

## Notas de publicación

- Subir `index.html`, `assets/` y los archivos de build. `node_modules` no es necesario en producción.
- Si el sitio va a vivir en un subdirectorio, verificá las rutas relativas de `assets/`.
- La sección de planes está en `#planes` dentro del landing. Si necesitás una ruta independiente `/planes`, se puede crear una página reutilizando los mismos componentes.
