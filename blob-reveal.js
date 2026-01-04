/**
 * ============================================
 *  BLOB REVEAL MODULE - JavaScript
 * ============================================
 *
 *  Usage:
 *    initBlobReveal({
 *      root: '.reveal-root',       // Container selector
 *      revealLayer: '.layer-reveal', // Image to reveal
 *      targets: '[data-invert]'    // Elements to invert color
 *    });
 *
 * ============================================
 */

function initBlobReveal(options = {}) {
    const {
        root = '.reveal-root',
        revealLayer = '.layer-reveal',
        targets = '[data-invert]'
    } = options;

    const rootEl = document.querySelector(root);
    if (!rootEl) {
        console.warn('[BlobReveal] Root element not found:', root);
        return;
    }

    const revealEl = rootEl.querySelector(revealLayer);
    if (!revealEl) {
        console.warn('[BlobReveal] Reveal layer not found:', revealLayer);
        return;
    }

    const invertTargets = rootEl.querySelectorAll(targets);

    // === State ===
    // === State ===
    let clientX = 0, clientY = 0; // Track global mouse pos
    let mouseX = 0, mouseY = 0;   // Relative to container
    let blobX = 0, blobY = 0;
    let velocityX = 0, velocityY = 0;
    let lastMouseX = 0, lastMouseY = 0;
    let rootRect = rootEl.getBoundingClientRect();
    let isInside = false;

    // === Config ===
    const MAIN_BLOB_RADIUS = 80;
    const SMOOTHING = 0.12;
    const TAIL_COUNT = 4;
    const TAIL_DECAY = 0.6;
    const TAIL_OPACITY_DECAY = 0.25;
    const TAIL_DELAY_FRAMES = 4;

    // === Tail History ===
    const positionHistory = [];
    const HISTORY_LENGTH = TAIL_COUNT * TAIL_DELAY_FRAMES + 1;

    // === Measure bounding box ===
    function measureRoot() {
        rootRect = rootEl.getBoundingClientRect();
    }

    // === Generate mask string ===
    function generateMask() {
        if (!isInside) return 'none';

        // ... (rest is same)
        const blobs = [];

        // Main blob
        const speed = Math.sqrt(velocityX * velocityX + velocityY * velocityY);
        const squishFactor = Math.min(speed * 0.002, 0.15);
        const radiusX = MAIN_BLOB_RADIUS * (1 + squishFactor);
        const radiusY = MAIN_BLOB_RADIUS * (1 - squishFactor * 0.5);

        blobs.push(`radial-gradient(ellipse ${radiusX}px ${radiusY}px at ${blobX}px ${blobY}px, black 60%, transparent 100%)`);

        // Tail blobs
        for (let i = 0; i < TAIL_COUNT; i++) {
            const historyIndex = (i + 1) * TAIL_DELAY_FRAMES;
            if (historyIndex < positionHistory.length) {
                const pos = positionHistory[positionHistory.length - 1 - historyIndex];
                const tailRadius = MAIN_BLOB_RADIUS * Math.pow(TAIL_DECAY, i + 1);
                const tailOpacity = 1 - (i + 1) * TAIL_OPACITY_DECAY;
                blobs.push(`radial-gradient(circle ${tailRadius}px at ${pos.x}px ${pos.y}px, rgba(0,0,0,${tailOpacity}) 50%, transparent 100%)`);
            }
        }

        return blobs.join(', ');
    }

    // === Apply mask ===
    function applyMask(maskValue) {
        revealEl.style.webkitMaskImage = maskValue;
        revealEl.style.maskImage = maskValue;
        revealEl.style.webkitMaskComposite = 'source-over';
        revealEl.style.maskComposite = 'add';
    }

    // === Check overlap for inversion ===
    function checkInversions() {
        const mainBlobRect = {
            x: rootRect.left + blobX - MAIN_BLOB_RADIUS,
            y: rootRect.top + blobY - MAIN_BLOB_RADIUS,
            width: MAIN_BLOB_RADIUS * 2,
            height: MAIN_BLOB_RADIUS * 2
        };

        invertTargets.forEach(el => {
            const elRect = el.getBoundingClientRect();
            const overlaps = rectsIntersect(mainBlobRect, elRect);
            el.classList.toggle('is-inverted', overlaps);
        });
    }

    function rectsIntersect(r1, r2) {
        return !(
            r1.x + r1.width < r2.left ||
            r1.x > r2.right ||
            r1.y + r1.height < r2.top ||
            r1.y > r2.bottom
        );
    }

    // === Animation Loop ===
    function animate() {
        if (isInside) {
            // Re-measure rect every frame to handle scrolling
            // (getBoundingClientRect is usually fast enough for a single element)
            rootRect = rootEl.getBoundingClientRect();

            // Update relative mouse position based on current scroll/bounds
            mouseX = clientX - rootRect.left;
            mouseY = clientY - rootRect.top;
        }

        // Lerp blob position towards mouse
        blobX += (mouseX - blobX) * SMOOTHING;
        blobY += (mouseY - blobY) * SMOOTHING;

        // Calculate velocity
        velocityX = mouseX - lastMouseX;
        velocityY = mouseY - lastMouseY;
        lastMouseX = mouseX;
        lastMouseY = mouseY;

        // Store position history for tails
        positionHistory.push({ x: blobX, y: blobY });
        if (positionHistory.length > HISTORY_LENGTH) {
            positionHistory.shift();
        }

        // Apply mask
        const maskValue = generateMask();
        applyMask(maskValue);

        // Check inversions
        checkInversions();

        requestAnimationFrame(animate);
    }

    // === Event Handlers ===
    function onMouseMove(e) {
        // Just store global client coords
        clientX = e.clientX;
        clientY = e.clientY;
    }

    function onMouseEnter(e) {
        isInside = true;
        revealEl.classList.add('blob-active');
        // Initial sync
        clientX = e.clientX;
        clientY = e.clientY;
    }

    function onMouseLeave() {
        isInside = false;
        revealEl.classList.remove('blob-active');
        applyMask('none');
        // Reset inversions
        invertTargets.forEach(el => el.classList.remove('is-inverted'));
    }

    function onResize() {
        measureRoot();
    }

    // === Init ===
    measureRoot();
    rootEl.addEventListener('mousemove', onMouseMove);
    rootEl.addEventListener('mouseenter', onMouseEnter);
    rootEl.addEventListener('mouseleave', onMouseLeave);
    window.addEventListener('resize', onResize);

    // Start animation loop
    requestAnimationFrame(animate);

    // Return cleanup function
    return function destroy() {
        rootEl.removeEventListener('mousemove', onMouseMove);
        rootEl.removeEventListener('mouseenter', onMouseEnter);
        rootEl.removeEventListener('mouseleave', onMouseLeave);
        window.removeEventListener('resize', onResize);
    };
}

// Auto-init if not using as module
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { initBlobReveal };
}
