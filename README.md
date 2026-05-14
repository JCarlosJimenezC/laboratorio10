# Carteles UCR — Web Components

Dos Web Components nativos que muestran rótulos informativos de la UCR Sede Guanacaste.  
Usan **Shadow DOM**, **CSS Custom Properties**, **`::part()`** y **slots**.

---

## `<rotulo-aulas>`

Muestra un rótulo de directorio con filas de texto y flecha.

### Uso básico

```html
<rotulo-aulas></rotulo-aulas>
```

### Slots

| Slot | Descripción | Valor por defecto |
|------|-------------|-------------------|
| `title` | Encabezado opcional sobre las filas | *(oculto si está vacío)* |
| `footer` | Etiqueta del pie del rótulo | `UCR` |

```html
<rotulo-aulas>
  <span slot="title">Edificio de Informática</span>
  <span slot="footer">UCR-SG</span>
</rotulo-aulas>
```

### CSS Custom Properties

| Propiedad | Descripción | Por defecto |
|-----------|-------------|-------------|
| `--sign-bg` | Color de fondo del rótulo | `#1b2a4a` |
| `--sign-text` | Color del texto | `#ffffff` |
| `--sign-accent` | Color de las flechas | `#4fc3f7` |
| `--sign-divider` | Color de los separadores | `rgba(255,255,255,0.15)` |
| `--sign-footer-bg` | Fondo del pie | `#ffffff` |
| `--sign-footer-text` | Color del texto del pie | `#1b2a4a` |
| `--sign-radius` | Radio de esquinas | `0.75rem` |
| `--sign-font` | Familia tipográfica | `"Segoe UI", …` |

```css
rotulo-aulas {
  --sign-bg:          #0d1f3c;
  --sign-accent:      #ffd700;
  --sign-footer-bg:   #0d1f3c;
  --sign-footer-text: #ffd700;
}
```

### CSS Parts

| Part | Elemento |
|------|----------|
| `sign` | `<article>` contenedor principal |
| `header` | Zona del slot `title` |
| `rows` | Contenedor de todas las filas |
| `row` | Cada fila individual |
| `row-text` | Texto de una fila |
| `row-arrow` | Flecha `→` de una fila |
| `footer` | `<footer>` con el slot `footer` |

```css
rotulo-aulas::part(sign) {
  border: 2px solid gold;
}
rotulo-aulas::part(row-arrow) {
  color: #ffd700;
}
rotulo-aulas::part(footer) {
  background: navy;
}
```

---

## `<rotulo-campana>`

Muestra un rótulo de campaña anti-acoso con cabecera animada, mensaje, imagen y logos.

### Uso básico

```html
<rotulo-campana></rotulo-campana>
```

### Slots

| Slot | Descripción | Valor por defecto |
|------|-------------|-------------------|
| `message` | Mensaje principal de la campaña | Texto integrado |
| `image` | Imagen de campaña | *(vacío)* |

```html
<rotulo-campana>
  <p slot="message">
    Tu voz importa<br><strong>¡Di no al acoso!</strong>
  </p>
  <img slot="image" src="./assets/images/cartel.png" alt="Campaña UCR" />
</rotulo-campana>
```

### CSS Custom Properties

| Propiedad | Descripción | Por defecto |
|-----------|-------------|-------------|
| `--campaign-bg` | Fondo del rótulo | `#e8901a` |
| `--campaign-badge-cyan` | Color del badge "LA SEDE" | `#3ab3e0` |
| `--campaign-badge-purple` | Color de los badges "TE ACOMPAÑA" | `#5b2d8e` |
| `--campaign-excl-purple` | Color del `¡` | `#5b2d8e` |
| `--campaign-excl-cyan` | Color del `!` | `#3ab3e0` |
| `--campaign-footer-bg` | Fondo del pie con logos | `#1a1a2e` |
| `--campaign-message-color` | Color del texto del mensaje | `#5b2d8e` |
| `--campaign-radius` | Radio de esquinas | `0.75rem` |
| `--campaign-font` | Familia tipográfica | `"Segoe UI", …` |

```css
rotulo-campana {
  --campaign-bg:            #c0392b;
  --campaign-badge-cyan:    #e74c3c;
  --campaign-badge-purple:  #8e44ad;
  --campaign-message-color: #ffffff;
}
```

### CSS Parts

| Part | Elemento |
|------|----------|
| `sign` | `<article>` contenedor principal |
| `header` | `<header>` con los badges animados |
| `message` | Zona del slot `message` |
| `image-wrapper` | Contenedor del slot `image` |
| `footer` | `<footer>` con los logos |
| `logo` | Cada bloque de logo |
| `logo-text` | Texto grande del logo (UCR / SG) |

```css
rotulo-campana::part(sign) {
  border-radius: 1.5rem;
}
rotulo-campana::part(footer) {
  background: #2c3e50;
}
rotulo-campana::part(logo-text) {
  color: #f1c40f;
}
```
