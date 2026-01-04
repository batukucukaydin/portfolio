# Blob Reveal Module - Integration Guide

## Files Delivered
- `blob-reveal.css` - Required styles
- `blob-reveal.js` - Core logic

---

## Required DOM Structure

```html
<div class="reveal-root" style="width: 600px; height: 800px;">
    <!-- Base Image (always visible) -->
    <img src="me.png" class="layer-base" alt="Base">
    
    <!-- Reveal Image (shown through blob mask) -->
    <img src="ironman.png" class="layer-reveal" alt="Reveal">
    
    <!-- UI Overlay (text/buttons that can invert) -->
    <div class="ui-overlay">
        <h1 data-invert>I am</h1>
        <h1 data-invert>Tony Stark</h1>
        <button data-invert>Learn More</button>
    </div>
</div>
```

---

## Integration Steps

### 1. Add CSS to your stylesheet

```html
<link rel="stylesheet" href="blob-reveal.css">
```
Or paste the contents of `blob-reveal.css` into your existing `style.css`.

### 2. Add JS to your page

```html
<script src="blob-reveal.js"></script>
<script>
    document.addEventListener('DOMContentLoaded', () => {
        initBlobReveal({
            root: '.reveal-root',
            revealLayer: '.layer-reveal',
            targets: '[data-invert]'
        });
    });
</script>
```

---

## Alignment Requirements

Both images MUST have identical:
- Dimensions (same width/height)
- Framing/crop
- The CSS handles `object-fit: cover; object-position: center;` automatically

---

## Customization

Edit these constants at the top of `blob-reveal.js`:

| Constant | Default | Description |
|----------|---------|-------------|
| `MAIN_BLOB_RADIUS` | `80` | Size of the main reveal blob in pixels |
| `SMOOTHING` | `0.12` | Lower = smoother/slower trailing (0.05–0.2 recommended) |
| `TAIL_COUNT` | `4` | Number of trailing blobs |
| `TAIL_DECAY` | `0.6` | Size reduction per tail blob (0.5–0.8) |

---

## Browser Support

- ✅ Chrome, Edge, Safari, Firefox (modern versions)
- ⚠️ Fallback: Uses `clip-path: circle()` if `mask-image` is unsupported

---

## Cleanup

If you need to remove the effect (e.g., SPA navigation):

```javascript
const destroy = initBlobReveal({ root: '.reveal-root' });
// Later...
destroy();
```
