// ========== FACE DETECTION MODULE ==========

class FaceDetector {
    constructor() {
        this.detector = null;
        this.isReady = false;
        this.lastDetectionTime = 0;
    }

    /**
     * Initialize the face detector
     */
    async init() {
        return new Promise((resolve, reject) => {
            // Load TensorFlow.js
            if (!libsLoaded.tensorflow) {
                loadScript(CONFIG.CDN.TENSORFLOW, () => {
                    // Load BlazeFace
                    if (!libsLoaded.blazeface) {
                        loadScript(CONFIG.CDN.BLAZEFACE, async () => {
                            await this.setupDetector();
                            resolve();
                        });
                    } else {
                        await this.setupDetector();
                        resolve();
                    }
                });
            } else {
                this.setupDetector().then(resolve).catch(reject);
            }
        });
    }

    /**
     * Setup the blazeface detector
     */
    async setupDetector() {
        try {
            this.detector = await blazeface.load();
            this.isReady = true;
            log('Face detector initialized');
        } catch (err) {
            error('Failed to load face detector', err);
            throw err;
        }
    }

    /**
     * Detect faces in a video element
     */
    async detect(videoElement) {
        if (!this.isReady || !this.detector) {
            return [];
        }

        const now = Date.now();
        if (now - this.lastDetectionTime < CONFIG.DETECTION.interval) {
            return [];
        }

        this.lastDetectionTime = now;

        try {
            const predictions = await this.detector.estimateFaces(videoElement, false);
            return predictions || [];
        } catch (err) {
            error('Detection error', err);
            return [];
        }
    }

    /**
     * Get face landmarks (eyes, nose, etc.)
     */
    getLandmarks(prediction) {
        if (!prediction || !prediction.landmarks) {
            return null;
        }

        return {
            leftEye: prediction.landmarks[0],
            rightEye: prediction.landmarks[1],
            noseTip: prediction.landmarks[2],
            mouth: prediction.landmarks[3],
            leftEar: prediction.landmarks[4],
            rightEar: prediction.landmarks[5],
        };
    }

    /**
     * Calculate face angle/rotation
     */
    calculateFaceAngle(landmarks) {
        if (!landmarks || !landmarks.leftEye || !landmarks.rightEye) {
            return 0;
        }

        const leftEye = landmarks.leftEye;
        const rightEye = landmarks.rightEye;

        return Math.atan2(rightEye[1] - leftEye[1], rightEye[0] - leftEye[0]);
    }

    /**
     * Calculate face width
     */
    calculateFaceWidth(prediction) {
        if (!prediction || !prediction.start || !prediction.end) {
            return 0;
        }

        const [x1, y1] = prediction.start;
        const [x2, y2] = prediction.end;

        return Math.sqrt(Math.pow(x2 - x1, 2) + Math.pow(y2 - y1, 2));
    }

    /**
     * Get face position normalized to canvas
     */
    getFacePosition(prediction, canvasWidth, canvasHeight) {
        if (!prediction || !prediction.start || !prediction.end) {
            return { x: 0, y: 0 };
        }

        const [x1, y1] = prediction.start;
        const [x2, y2] = prediction.end;

        const centerX = (x1 + x2) / 2;
        const centerY = (y1 + y2) / 2;

        return {
            x: (centerX / canvasWidth - 0.5) * 0.6,
            y: -(centerY / canvasHeight - 0.3) * 0.6,
        };
    }
}

// Create global detector instance
const faceDetector = new FaceDetector();

log('Face detector module loaded');
