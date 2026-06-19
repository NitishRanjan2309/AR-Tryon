// ========== APP CONFIGURATION ==========

const CONFIG = {
    // CDN URLs for external libraries (use fast CDNs)
    CDN: {
        THREE: 'https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js',
        TENSORFLOW: 'https://cdn.jsdelivr.net/npm/@tensorflow/tfjs@4.7.0',
        BLAZEFACE: 'https://cdn.jsdelivr.net/npm/@tensorflow-models/blazeface@0.0.7',
    },

    // Video settings
    VIDEO: {
        width: { ideal: 480 },
        height: { ideal: 640 },
        facingMode: 'user', // 'user' or 'environment'
    },

    // Face detection settings
    DETECTION: {
        interval: 100, // milliseconds between detections
        maxFaces: 1,
        scoreThreshold: 0.5,
    },

    // 3D Scene settings
    SCENE: {
        fov: 75,
        near: 0.1,
        far: 1000,
        cameraZ: 0.3,
    },

    // Performance settings
    PERFORMANCE: {
        enableRenderer: true,
        antialias: true,
        alpha: true,
        pixelRatio: Math.min(window.devicePixelRatio, 2), // Limit to 2 for performance
    },

    // Color palette for sunglasses
    COLORS: {
        black: 0x1a1a1a,
        gold: 0xd4af37,
        darkRed: 0x8b0000,
        tortoise: 0x8b6f47,
        tealLens: 0x00aa88,
        blueLens: 0x1a1a2e,
        orangeLens: 0xffaa00,
    },

    // Sunglasses models configuration
    MODELS: {
        'classic-black': {
            name: 'Classic Black',
            frameColor: 0x1a1a1a,
            lensColor: 0x1a1a2e,
            metalness: 0.3,
            roughness: 0.4,
        },
        'aviator-gold': {
            name: 'Aviator Gold',
            frameColor: 0xd4af37,
            lensColor: 0xffaa00,
            metalness: 0.9,
            roughness: 0.2,
        },
        'cat-eye': {
            name: 'Cat Eye',
            frameColor: 0x8b0000,
            lensColor: 0x2a2a2a,
            metalness: 0.4,
            roughness: 0.5,
        },
        'round-tortoise': {
            name: 'Round Tortoise',
            frameColor: 0x8b6f47,
            lensColor: 0x00aa88,
            metalness: 0.2,
            roughness: 0.6,
        },
    },

    // Debug mode
    DEBUG: false,
};

// ========== GLOBAL STATE ==========

const STATE = {
    isRunning: false,
    isLoading: false,
    detector: null,
    stream: null,
    currentModel: 'classic-black',
    facingMode: CONFIG.VIDEO.facingMode,
    lastDetectionTime: 0,
    threejsLoaded: false,
    tensorflowLoaded: false,
};

// ========== UTILITY FUNCTIONS ==========

function log(message, data = null) {
    if (CONFIG.DEBUG) {
        console.log(`[AR] ${message}`, data || '');
    }
}

function warn(message, data = null) {
    console.warn(`[AR] ${message}`, data || '');
}

function error(message, data = null) {
    console.error(`[AR] ${message}`, data || '');
}

// ========== LIBRARY LOADING ==========

let libsLoaded = {
    three: false,
    tensorflow: false,
    blazeface: false,
};

// Check if libraries already loaded
if (typeof THREE !== 'undefined') {
    libsLoaded.three = true;
}
if (typeof tf !== 'undefined') {
    libsLoaded.tensorflow = true;
}
if (typeof blazeface !== 'undefined') {
    libsLoaded.blazeface = true;
}

function loadScript(src, callback) {
    const script = document.createElement('script');
    script.src = src;
    script.async = true;
    script.onload = callback;
    script.onerror = () => {
        error(`Failed to load: ${src}`);
    };
    document.body.appendChild(script);
}

log('Config loaded');
