# Sabores Peruanos 🍽️

Sitio web de una sola página para un restaurante de comida peruana.
Hecho con **HTML, CSS y JavaScript puros**: no necesita instalaciones,
dependencias ni proceso de compilación.

![Vista del proyecto](assets/img/hero.jpg)

**🌐 Sitio publicado:** <https://gcardenaslaz-web.github.io/sabores-peruanos/>  
**📦 Repositorio:** <https://github.com/gcardenaslaz-web/sabores-peruanos>

---

## ✨ Qué incluye

- Diseño responsive (móvil, tablet y escritorio).
- Encabezado fijo que cambia al hacer scroll y menú móvil accesible.
- Hero con fotografía, llamadas a la acción y datos del restaurante.
- Sección **Nosotros** con collage de fotos, historia y contadores animados.
- **Carta filtrable** por entradas, fondos, postres y bebidas.
- Visor de fotos (lightbox) para cada plato.
- Testimonios y sección de experiencias.
- **Formulario de reservas** que arma el mensaje y abre WhatsApp.
- Mapa de ubicación, horarios y datos de contacto.
- Botón flotante de WhatsApp.
- Animaciones suaves que respetan `prefers-reduced-motion`.
- SEO básico: metadatos, Open Graph y datos estructurados `Restaurant`.

---

## 🚀 Ver el sitio en tu computadora

Solo abre `index.html` con doble clic. El navegador lo mostrará tal cual.

> Consejo: para que todo funcione igual que en internet, puedes usar la
> extensión **Live Server** de VS Code, o cualquier servidor local.

---

## 📁 Estructura

```
sabores-peruanos/
├── index.html          → toda la página
├── css/
│   └── styles.css      → diseño, colores y responsive
├── js/
│   └── main.js         → menú, filtros, lightbox y formulario
├── assets/
│   ├── favicon.svg
│   └── img/            → fotografías de los platos
├── ATTRIBUTION.md      → créditos de las fotos
├── .gitignore
└── README.md
```

---

## 🎨 Personaliza el contenido

### 1. Nombre, teléfono y dirección

Busca y reemplaza en `index.html`:

| Qué cambiar | Dónde aparece |
| --- | --- |
| `Sabores Peruanos` | Logo, títulos, footer, metadatos |
| `+51 999 888 777` | Hero, reservas, footer, botón de WhatsApp |
| `hola@saboresperuanos.pe` | Reservas y footer |
| `Av. La Mar 1234` | Hero, contacto y mapa |
| `Miraflores, Lima` | Textos y mapa |
| Enlaces `href="#"` de Instagram/Facebook/TikTok | Footer |

### 2. Número de WhatsApp del formulario

Abre `js/main.js` y cambia la primera línea de configuración:

```js
const WHATSAPP_NUMBER = "51999888777"; // código de país + número, sin + ni espacios
```

El formulario **no envía correos**: valida los datos y abre WhatsApp con el
mensaje de reserva ya escrito. Así no necesitas servidor ni base de datos.

### 3. Colores y tipografías

Todo el sistema visual está en `css/styles.css`, al inicio:

```css
:root {
  --cream: #faf5ec;
  --ink: #191410;
  --gold: #b8843c;
  --wine: #7c2b27;
  --font-display: "Cormorant Garamond", serif;
  --font-body: "Manrope", sans-serif;
}
```

Cambia esos valores y todo el sitio se actualiza.

### 4. Precios y platos

Cada plato es un bloque `<article class="dish" data-category="...">` en
`index.html`. Copia uno, cambia el nombre, la descripción, el precio, la foto
y la categoría (`entradas`, `fondos`, `postres`, `bebidas`).

### 5. Fotos

Reemplaza los archivos de `assets/img/` manteniendo el mismo nombre, o cambia
las rutas `src` en el HTML. Usa fotos horizontales de al menos 1200 px de ancho
y guárdalas en formato `.jpg` o `.webp` para que carguen rápido.

### 6. Mapa

El mapa usa un iframe de Google Maps con la búsqueda de la dirección. Cambia la
dirección dentro de la URL del `iframe` en la sección `#contacto`:

```
https://maps.google.com/maps?q=TU+DIRECCION&output=embed
```

---

## 🌐 Publicar gratis en GitHub Pages

> Este proyecto ya está publicado en
> <https://gcardenaslaz-web.github.io/sabores-peruanos/>. Los pasos siguientes
> sirven si necesitas recrearlo o publicar una copia.

### Opción A — Desde la web de GitHub (sin instalar nada)

1. Crea una cuenta en <https://github.com> si aún no tienes.
2. Entra a **New repository**, nómbralo `sabores-peruanos` y créalo como público.
3. En el repositorio, pulsa **Add file → Upload files**.
4. **Sube el contenido de la carpeta**, no la carpeta en sí: `index.html`,
   `css/`, `js/`, `assets/`, `README.md`, etc.
5. Ve a **Settings → Pages**.
6. En *Build and deployment*, elige **Deploy from a branch**.
7. Selecciona la rama `main` y la carpeta `/ (root)`. Pulsa **Save**.
8. Espera 1–2 minutos. Tu sitio estará en:

```
https://TU-USUARIO.github.io/sabores-peruanos/
```

### Opción B — Con Git (recomendado a futuro)

Instala Git desde <https://git-scm.com/download/win>, abre una terminal en la
carpeta del proyecto y ejecuta:

```bash
git init
git add .
git commit -m "Primer versión del sitio Sabores Peruanos"
git branch -M main
git remote add origin https://github.com/TU-USUARIO/sabores-peruanos.git
git push -u origin main
```

Luego activa GitHub Pages como en los pasos 5–8 de la opción A.

### Después de publicar

El sitio ya está publicado en:

```
https://gcardenaslaz-web.github.io/sabores-peruanos/
```

Las URLs canónicas, Open Graph y los datos estructurados de `index.html` ya
apuntan a esa dirección. Si más adelante usas un dominio propio, actualiza esas
mismas etiquetas y la sección **Settings → Pages → Custom domain**.

---

## ✅ Lista de revisión antes de publicar

- [ ] Reemplacé el nombre, teléfono, correo y dirección.
- [ ] Cambié `WHATSAPP_NUMBER` en `js/main.js`.
- [ ] Probé el formulario y el botón flotante en el celular.
- [ ] Revisé los enlaces de redes sociales.
- [ ] Actualicé las fotos por las reales del restaurante (si las tienes).
- [ ] Comprobé el sitio en móvil y escritorio.
- [ ] Actualicé la URL canónica y las metadatos después de publicar.

---

## 📸 Créditos

Las fotografías de los platos son de Wikimedia Commons y se usan con licencias
libres. Los detalles y autores están en [`ATTRIBUTION.md`](ATTRIBUTION.md).

---

## 🧭 Próximos pasos sugeridos

1. **Dominio propio** (por ejemplo `saboresperuanos.pe`) desde el panel de
   GitHub Pages → *Custom domain*.
2. **Reservas reales** con un servicio como Formspree o un backend propio.
3. **Google Analytics** o Plausible para saber cuántas personas visitan.
4. **Google Business Profile** para aparecer en Maps y reseñas.
5. **Menú descargable en PDF** o código QR para las mesas.

Hecho con cariño en Lima 🇵🇪
