# AR Sunglasses Try-On - Complete Documentation

## 📁 Project Structure

```
ar-sunglasses/
├── index.html          # Main HTML - lightweight structure only
├── styles.css          # All CSS styling
├── config.js           # Configuration and constants
├── app.js              # Main application orchestration
├── camera.js           # Camera/video stream handler
├── detector.js         # Face detection module (TensorFlow)
├── scene.js            # Three.js 3D scene and rendering
├── models.js           # Sunglasses 3D model definitions
├── ui.js               # UI controller and interactions
└── README.md           # This file
```

## 🚀 Quick Start

### Local Testing
1. Download all files to a folder
2. Open `index.html` in a modern browser
3. Click "Start Camera"
4. Allow camera permissions

### Deploy to CDN

**Cloudflare Pages (Recommended - Free)**
```bash
# Option 1: Use Cloudflare Dashboard
1. Go to https://pages.cloudflare.com
2. Connect your GitHub repo
3. Build command: (leave empty)
4. Build output: (leave empty)
5. Deploy

# Option 2: Direct upload
1. Zip all files
2. Upload to Cloudflare Pages directly
```

**AWS S3 + CloudFront**
```bash
# Upload files to S3
aws s3 cp . s3://your-bucket/ar/ --recursive

# CloudFront caching headers
Cache-Control: public, max-age=31536000  # 1 year for versioned assets
Cache-Control: public, max-age=3600      # 1 hour for HTML
```

**Netlify**
```bash
# Easy drag-and-drop upload
# Or use CLI: npm install -g netlify-cli
netlify deploy --prod
```

---

## 📱 Shopify Integration

### Add to Product Page

Edit your Shopify product template and add:

```html
<!-- Product page HTML -->
<button id="arTryOnBtn" class="button" style="background: #667eea; margin: 20px 0;">
  🕶️ Try On with AR
</button>

<!-- Modal -->
<div id="arModal" style="display: none; position: fixed; top: 0; left: 0; right: 0; bottom: 0; 
  background: rgba(0,0,0,0.8); z-index: 999; padding: 20px;">
  <div style="max-width: 600px; margin: 0 auto; height: 100%; position: relative;">
    <button onclick="closeARModal()" style="position: absolute; top: 10px; right: 10px; 
      background: white; border: none; padding: 10px 15px; cursor: pointer; border-radius: 50%; 
      z-index: 1000; font-size: 20px;">×</button>
    
    <iframe id="arFrame" src="https://YOUR_CDN_URL/index.html?product={% raw %}{{ product.id }}{% endraw %}"
      style="width: 100%; height: 100%; border: none; border-radius: 12px;"></iframe>
  </div>
</div>

<script>
  document.getElementById('arTryOnBtn').addEventListener('click', function() {
    document.getElementById('arModal').style.display = 'flex';
  });

  function closeARModal() {
    document.getElementById('arModal').style.display = 'none';
  }
</script>
```

---

## 🎨 Customization Guide

### Add Your Own Sunglasses Model

Edit `models.js` and add a new method:

```javascript
createMyCustomDesign() {
    const group = new THREE.Group();

    // Frame material
    const frameMaterial = new THREE.MeshStandardMaterial({
        color: 0xFF6B35,      // Your color in hex
        metalness: 0.5,
        roughness: 0.4,
    });

    // Lens material
    const lensMaterial = new THREE.MeshStandardMaterial({
        color: 0x004E89,      // Lens color
        metalness: 0.7,
        roughness: 0.2,
        transparent: true,
        opacity: 0.7,
    });

    // Create left lens
    const leftLensGeom = new THREE.BoxGeometry(0.08, 0.06, 0.01);
    const leftLens = new THREE.Mesh(leftLensGeom, lensMaterial);
    leftLens.position.x = -0.055;
    group.add(leftLens);

    // Create right lens
    const rightLensGeom = new THREE.BoxGeometry(0.08, 0.06, 0.01);
    const rightLens = new THREE.Mesh(rightLensGeom, lensMaterial);
    rightLens.position.x = 0.055;
    group.add(rightLens);

    // Add bridge
    const bridgeGeom = new THREE.BoxGeometry(0.02, 0.01, 0.01);
    const bridge = new THREE.Mesh(bridgeGeom, frameMaterial);
    group.add(bridge);

    return group;
}
```

Then register in `getModel()` method:

```javascript
case 'my-custom-design':
    return this.createMyCustomDesign();
```

### Add to HTML

Edit `index.html` glasses selector:

```html
<button class="glasses-option" data-model="my-custom-design">My Design</button>
```

### Color Codes (Hex)

```javascript
0xFF6B35  // Orange
0x004E89  // Navy Blue
0xD4AF37  // Gold
0x8B0000  // Dark Red
0x2F4F4F  // Dark Slate Gray
0xFFD700  // Gold Yellow
0x1a1a2e  // Dark Blue-Black
0xFFFFFF  // White
0x000000  // Black
```

---

## ⚙️ Configuration

Edit `config.js` to customize:

```javascript
// Video quality
VIDEO: {
    width: { ideal: 480 },
    height: { ideal: 640 },
}

// Detection speed (higher = slower but more accurate)
DETECTION: {
    interval: 100, // milliseconds
}

// 3D graphics quality
PERFORMANCE: {
    pixelRatio: Math.min(window.devicePixelRatio, 2), // Max 2 for performance
    antialias: true,
}
```

---

## 🎯 Performance Optimization Tips

### Already Implemented ✅
- Lazy loading of libraries
- Separate CSS/JS files for better caching
- Optimized 3D geometries
- Reduced pixel ratio on mobile
- Efficient face detection (100ms interval)
- Asset compression

### Additional Optimization

**1. Minify CSS/JS**
```bash
# Using UglifyJS
uglifyjs app.js -o app.min.js
cleancss styles.css -o styles.min.css
```

**2. Gzip Compression**
```bash
# Enable on your web server
gzip on;
gzip_types text/javascript text/css;
```

**3. Cache Busting**
```html
<!-- In index.html -->
<link rel="stylesheet" href="styles.css?v=1.0.0">
<script src="config.js?v=1.0.0"></script>
```

**4. Use CDN for Libraries**
Already using fast CDNs:
- Three.js from cdnjs.cloudflare.com
- TensorFlow.js from cdn.jsdelivr.net
- BlazeFace from cdn.jsdelivr.net

---

## 📊 Analytics Integration

Add to `app.js` to track usage:

```javascript
// In ARApp.startCamera()
gtag('event', 'ar_session_started', {
    'timestamp': new Date().getTime(),
});

// In ARApp.changeModel()
gtag('event', 'ar_model_changed', {
    'model_name': modelName,
});

// In ARApp.capturePhoto()
gtag('event', 'ar_photo_captured', {
    'model_name': STATE.currentModel,
});
```

Add Google Analytics to `index.html`:

```html
<!-- Google Analytics -->
<script async src="https://www.googletagmanager.com/gtag/js?id=GA_ID"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', 'GA_ID');
</script>
```

---

## 🔧 Troubleshooting

### Buffering/Slow Performance
- Reduce video quality in `config.js` (lower `width`/`height`)
- Increase detection interval to 150-200ms
- Check browser DevTools Performance tab
- Test on WiFi instead of mobile data

### Camera Not Working
- Check browser permissions
- Ensure HTTPS (required for camera access)
- Try a different browser
- Check `detector.js` initialization

### 3D Models Not Showing
- Check browser console for errors
- Ensure Three.js loaded correctly
- Verify face detection is working
- Check lighting in `scene.js`

### Buffering When Changing Models
- Models are cached after first use
- Pre-load models on app init by adding:
```javascript
// In ARApp.init()
this.scene.setModel('classic-black');
this.scene.setModel('aviator-gold');
this.scene.setModel('cat-eye');
this.scene.setModel('round-tortoise');
```

---

## 📈 File Sizes

| File | Size | Purpose |
|------|------|---------|
| index.html | 3 KB | Structure |
| styles.css | 6 KB | Styling |
| config.js | 4 KB | Configuration |
| app.js | 8 KB | Main logic |
| camera.js | 3 KB | Video control |
| detector.js | 3 KB | Face detection |
| scene.js | 7 KB | 3D rendering |
| models.js | 8 KB | Sunglasses models |
| ui.js | 5 KB | UI interactions |
| **Total** | **47 KB** | Initial load |
| TensorFlow.js (CDN) | 300 KB | Face detection lib |
| Three.js (CDN) | 600 KB | 3D rendering lib |
| **Total with libs** | **947 KB** | Full load |

---

## 🚨 Browser Support

| Browser | Desktop | Mobile |
|---------|---------|--------|
| Chrome | ✅ | ✅ |
| Firefox | ✅ | ✅ |
| Safari | ✅ | ✅ |
| Edge | ✅ | ✅ |
| Opera | ✅ | ✅ |

**Requirements:**
- Camera access permission
- Modern WebGL support
- WebRTC support
- TensorFlow.js compatible browser

---

## 📝 License & Credits

- TensorFlow.js: https://www.tensorflow.org/js
- BlazeFace: https://github.com/tensorflow/tfjs-models/tree/master/blazeface
- Three.js: https://threejs.org

---

## 📞 Support

For issues or custom development:
- Test in browser DevTools Console
- Check network tab for CDN issues
- Verify camera permissions
- Enable debug mode: `CONFIG.DEBUG = true` in config.js

---

**Version**: 1.0.0  
**Last Updated**: 2026
