// ========== CAMERA MODULE ==========

class CameraController {
    constructor(videoElement, canvasElement) {
        this.video = videoElement;
        this.canvas = canvasElement;
        this.stream = null;
        this.isRunning = false;
        this.facingMode = CONFIG.VIDEO.facingMode;
    }

    /**
     * Request camera access and start stream
     */
    async start(onStreamReady) {
        try {
            const constraints = {
                video: {
                    facingMode: this.facingMode,
                    width: CONFIG.VIDEO.width,
                    height: CONFIG.VIDEO.height,
                },
                audio: false,
            };

            this.stream = await navigator.mediaDevices.getUserMedia(constraints);
            this.video.srcObject = this.stream;

            // Wait for video to load metadata
            return new Promise((resolve, reject) => {
                this.video.onloadedmetadata = () => {
                    this.video.play().catch(reject);
                    this.isRunning = true;

                    // Setup canvas
                    this.canvas.width = this.video.videoWidth;
                    this.canvas.height = this.video.videoHeight;

                    log('Camera started');

                    if (onStreamReady) {
                        onStreamReady();
                    }
                    resolve();
                };

                this.video.onerror = reject;

                // Timeout after 5 seconds
                setTimeout(() => reject(new Error('Camera timeout')), 5000);
            });
        } catch (err) {
            error('Camera access error', err);
            throw err;
        }
    }

    /**
     * Stop camera stream
     */
    stop() {
        if (this.stream) {
            this.stream.getTracks().forEach((track) => {
                track.stop();
            });
            this.stream = null;
        }
        this.isRunning = false;
        log('Camera stopped');
    }

    /**
     * Flip between front and back camera
     */
    async flip(onFlipped) {
        this.stop();
        this.facingMode = this.facingMode === 'user' ? 'environment' : 'user';

        try {
            await this.start(onFlipped);
        } catch (err) {
            error('Camera flip error', err);
            throw err;
        }
    }

    /**
     * Check if camera is supported
     */
    static async isSupported() {
        try {
            const devices = await navigator.mediaDevices.enumerateDevices();
            return devices.some((device) => device.kind === 'videoinput');
        } catch (err) {
            error('Device enumeration error', err);
            return false;
        }
    }

    /**
     * Get current video dimensions
     */
    getVideoDimensions() {
        return {
            width: this.video.videoWidth,
            height: this.video.videoHeight,
        };
    }
}

log('Camera module loaded');
