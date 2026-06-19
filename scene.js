// ========== 3D SCENE MODULE ==========

class ThreeScene {
    constructor(canvasElement) {
        this.canvas = canvasElement;
        this.scene = null;
        this.camera = null;
        this.renderer = null;
        this.glassesGroup = null;
        this.modelFactory = null;
        this.isInitialized = false;
        this.animationId = null;
    }

    /**
     * Initialize Three.js scene
     */
    async init() {
        return new Promise((resolve) => {
            // Load Three.js library
            if (typeof THREE === 'undefined') {
                loadScript(CONFIG.CDN.THREE, () => {
                    this.setupScene();
                    resolve();
                });
            } else {
                this.setupScene();
                resolve();
            }
        });
    }

    /**
     * Setup the Three.js scene
     */
    setupScene() {
        const container = this.canvas.parentElement;
        const width = container.clientWidth;
        const height = container.clientHeight;

        // Scene
        this.scene = new THREE.Scene();

        // Camera
        this.camera = new THREE.PerspectiveCamera(
            CONFIG.SCENE.fov,
            width / height,
            CONFIG.SCENE.near,
            CONFIG.SCENE.far
        );
        this.camera.position.z = CONFIG.SCENE.cameraZ;

        // Renderer
        this.renderer = new THREE.WebGLRenderer({
            canvas: this.canvas,
            alpha: true,
            antialias: CONFIG.PERFORMANCE.antialias,
            precision: 'lowp',
        });

        this.renderer.setSize(width, height);
        this.renderer.setPixelRatio(CONFIG.PERFORMANCE.pixelRatio);
        this.renderer.setClearColor(0x000000, 0);
        this.renderer.outputColorSpace = THREE.SRGBColorSpace;

        // Lighting
        this.setupLighting();

        // Glasses group
        this.glassesGroup = new THREE.Group();
        this.scene.add(this.glassesGroup);

        // Model factory
        this.modelFactory = new SunglassesModelFactory();

        // Initial model
        this.setModel('classic-black');

        this.isInitialized = true;
        log('Three.js scene initialized');
    }

    /**
     * Setup lighting
     */
    setupLighting() {
        // Directional light
        const directionalLight = new THREE.DirectionalLight(0xffffff, 0.8);
        directionalLight.position.set(0, 0.5, 1);
        this.scene.add(directionalLight);

        // Ambient light
        const ambientLight = new THREE.AmbientLight(0xffffff, 0.6);
        this.scene.add(ambientLight);

        // Side light
        const sideLight = new THREE.DirectionalLight(0xffffff, 0.4);
        sideLight.position.set(-1, 0, 0.5);
        this.scene.add(sideLight);
    }

    /**
     * Set the sunglasses model
     */
    setModel(modelName) {
        if (!this.modelFactory) return;

        // Remove old model
        while (this.glassesGroup.children.length > 0) {
            this.glassesGroup.remove(this.glassesGroup.children[0]);
        }

        // Add new model
        const model = this.modelFactory.getModel(modelName);
        this.glassesGroup.add(model);

        log(`Model changed to: ${modelName}`);
    }

    /**
     * Update glasses position and rotation based on face
     */
    updateGlassesPosition(faceData) {
        if (!faceData) return;

        const { position, angle, scale } = faceData;

        // Position
        this.glassesGroup.position.x = position.x;
        this.glassesGroup.position.y = position.y;

        // Rotation (Z-axis tilt)
        this.glassesGroup.rotation.z = angle;

        // Scale based on face size
        const scaleFactor = Math.max(0.5, Math.min(2, scale));
        this.glassesGroup.scale.set(scaleFactor, scaleFactor, scaleFactor);
    }

    /**
     * Render the scene
     */
    render() {
        if (!this.renderer || !this.scene || !this.camera) return;

        this.renderer.render(this.scene, this.camera);
    }

    /**
     * Animate the scene
     */
    animate(callback) {
        const animate = () => {
            this.animationId = requestAnimationFrame(animate);
            if (callback) callback();
            this.render();
        };
        animate();
    }

    /**
     * Stop animation
     */
    stopAnimation() {
        if (this.animationId) {
            cancelAnimationFrame(this.animationId);
            this.animationId = null;
        }
    }

    /**
     * Handle window resize
     */
    onWindowResize() {
        if (!this.renderer || !this.camera) return;

        const container = this.canvas.parentElement;
        const width = container.clientWidth;
        const height = container.clientHeight;

        this.camera.aspect = width / height;
        this.camera.updateProjectionMatrix();

        this.renderer.setSize(width, height);
        this.renderer.setPixelRatio(CONFIG.PERFORMANCE.pixelRatio);
    }

    /**
     * Take a screenshot of the scene
     */
    takeScreenshot() {
        if (!this.renderer) return null;

        return this.renderer.domElement.toDataURL('image/png');
    }

    /**
     * Dispose of resources
     */
    dispose() {
        this.stopAnimation();

        if (this.renderer) {
            this.renderer.dispose();
            this.renderer = null;
        }

        if (this.glassesGroup) {
            this.glassesGroup.clear();
        }

        this.isInitialized = false;
    }
}

log('Three.js scene module loaded');
