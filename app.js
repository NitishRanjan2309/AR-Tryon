// ========== MAIN APPLICATION ==========

class ARApp {
    constructor() {
        this.camera = null;
        this.scene = null;
        this.ui = null;
        this.canvas = document.getElementById('canvas');
        this.video = document.getElementById('video');
        this.isDetecting = false;
    }

    /**
     * Initialize the application
     */
    async init() {
        try {
            log('Starting app initialization');

            // Initialize UI
            this.ui = new UIController();
            this.ui.showSpinner();
            this.ui.disableControls();

            // Check camera support
            const cameraSupported = await CameraController.isSupported();
            if (!cameraSupported) {
                throw new Error(
                    'Camera not supported on this device. Please enable camera permissions.'
                );
            }

            // Initialize modules in parallel where possible
            await Promise.all([
                faceDetector.init(),
                this.scene?.init?.(),
            ]);

            // Initialize camera controller
            this.camera = new CameraController(this.video, this.canvas);

            // Initialize scene
            this.scene = new ThreeScene(this.canvas);
            await this.scene.init();

            // Setup event listeners
            this.setupAppEvents();
            this.setupWindowEvents();

            this.ui.hideSpinner();
            this.ui.enableControls();

            log('App initialized successfully');
        } catch (err) {
            error('Initialization error', err);
            this.ui.showError('Failed to initialize: ' + err.message);
            this.ui.hideSpinner();
        }
    }

    /**
     * Setup application event listeners
     */
    setupAppEvents() {
        // Start camera
        document.addEventListener('ui:startCamera', () => {
            this.startCamera();
        });

        // Stop camera
        document.addEventListener('ui:stopCamera', () => {
            this.stopCamera();
        });

        // Flip camera
        document.addEventListener('ui:flipCamera', () => {
            this.flipCamera();
        });

        // Capture photo
        document.addEventListener('ui:capturePhoto', () => {
            this.capturePhoto();
        });

        // Change model
        document.addEventListener('ui:changeModel', (e) => {
            this.changeModel(e.detail);
        });
    }

    /**
     * Setup window event listeners
     */
    setupWindowEvents() {
        window.addEventListener('resize', () => {
            if (this.scene) {
                this.scene.onWindowResize();
            }
        });

        window.addEventListener('beforeunload', () => {
            this.stopCamera();
        });

        // Pause detection on visibility change
        document.addEventListener('visibilitychange', () => {
            if (document.hidden) {
                this.stopDetection();
            } else if (STATE.isRunning) {
                this.startDetection();
            }
        });
    }

    /**
     * Start camera and detection
     */
    async startCamera() {
        try {
            this.ui.showSpinner();
            this.ui.disableControls();

            await this.camera.start(() => {
                STATE.isRunning = true;
                this.startDetection();
                this.ui.hideSpinner();
                this.ui.enableControls();
                this.ui.updateButtonStates(true);
            });
        } catch (err) {
            error('Camera start error', err);
            this.ui.showError('Failed to start camera: ' + err.message);
            this.ui.hideSpinner();
            this.ui.enableControls();
        }
    }

    /**
     * Stop camera and detection
     */
    stopCamera() {
        STATE.isRunning = false;
        this.stopDetection();
        this.camera.stop();
        this.ui.updateButtonStates(false);

        // Clear canvas
        const ctx = this.canvas.getContext('2d');
        ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
    }

    /**
     * Flip camera
     */
    async flipCamera() {
        try {
            this.ui.showSpinner();
            await this.camera.flip(() => {
                this.ui.hideSpinner();
            });
        } catch (err) {
            error('Camera flip error', err);
            this.ui.showError('Failed to flip camera: ' + err.message);
            this.ui.hideSpinner();
        }
    }

    /**
     * Start face detection loop
     */
    startDetection() {
        if (this.isDetecting) return;

        this.isDetecting = true;

        const detect = async () => {
            if (!this.isDetecting || !STATE.isRunning) return;

            try {
                // Detect faces
                const predictions = await faceDetector.detect(this.video);

                if (predictions.length > 0) {
                    const face = predictions[0];
                    const landmarks = faceDetector.getLandmarks(face);
                    const angle = faceDetector.calculateFaceAngle(landmarks);
                    const faceWidth = faceDetector.calculateFaceWidth(face);
                    const position = faceDetector.getFacePosition(
                        face,
                        this.canvas.width,
                        this.canvas.height
                    );

                    // Update glasses position
                    const faceData = {
                        position,
                        angle: -angle,
                        scale: faceWidth / 200,
                    };

                    this.scene.updateGlassesPosition(faceData);
                }
            } catch (err) {
                error('Detection loop error', err);
            }

            requestAnimationFrame(detect);
        };

        // Start render loop
        this.scene.animate(detect);
    }

    /**
     * Stop face detection loop
     */
    stopDetection() {
        this.isDetecting = false;
        this.scene.stopAnimation();
    }

    /**
     * Change sunglasses model
     */
    changeModel(modelName) {
        STATE.currentModel = modelName;
        this.scene.setModel(modelName);
        this.ui.setActiveModel(modelName);
        log(`Model changed: ${modelName}`);
    }

    /**
     * Capture screenshot
     */
    capturePhoto() {
        try {
            const imageData = this.scene.takeScreenshot();
            if (!imageData) {
                throw new Error('Failed to capture photo');
            }

            // Create download link
            const link = document.createElement('a');
            link.href = imageData;
            link.download = `AR-Sunglasses-${STATE.currentModel}-${Date.now()}.png`;
            link.click();

            log('Photo captured');
        } catch (err) {
            error('Capture error', err);
            this.ui.showError('Failed to capture photo: ' + err.message);
        }
    }

    /**
     * Cleanup and dispose
     */
    dispose() {
        this.stopCamera();
        this.scene?.dispose?.();
    }
}

// ========== APP INITIALIZATION ==========

let app = null;

// Initialize when DOM is ready
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initApp);
} else {
    initApp();
}

function initApp() {
    app = new ARApp();
    app.init();
}

// Cleanup on page unload
window.addEventListener('unload', () => {
    if (app) {
        app.dispose();
    }
});

log('App module loaded');
