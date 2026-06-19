// ========== UI CONTROLLER MODULE ==========

class UIController {
    constructor() {
        this.elements = {
            startBtn: document.getElementById('startBtn'),
            stopBtn: document.getElementById('stopBtn'),
            flipBtn: document.getElementById('flipBtn'),
            captureBtn: document.getElementById('captureBtn'),
            errorDiv: document.getElementById('error'),
            spinner: document.getElementById('spinner'),
            glassesSelector: document.getElementById('glassesSelector'),
        };

        this.setupEventListeners();
    }

    /**
     * Setup all event listeners
     */
    setupEventListeners() {
        // Buttons
        this.elements.startBtn.addEventListener('click', () => {
            this.emit('startCamera');
        });

        this.elements.stopBtn.addEventListener('click', () => {
            this.emit('stopCamera');
        });

        this.elements.flipBtn.addEventListener('click', () => {
            this.emit('flipCamera');
        });

        this.elements.captureBtn.addEventListener('click', () => {
            this.emit('capturePhoto');
        });

        // Glasses selector
        const glassesOptions = this.elements.glassesSelector.querySelectorAll('.glasses-option');
        glassesOptions.forEach((btn) => {
            btn.addEventListener('click', () => {
                glassesOptions.forEach((b) => b.classList.remove('active'));
                btn.classList.add('active');
                this.emit('changeModel', btn.dataset.model);
            });
        });
    }

    /**
     * Emit UI events
     */
    emit(eventName, data) {
        const event = new CustomEvent(`ui:${eventName}`, { detail: data });
        document.dispatchEvent(event);
    }

    /**
     * Update button states
     */
    updateButtonStates(isRunning) {
        this.elements.startBtn.disabled = isRunning;
        this.elements.stopBtn.disabled = !isRunning;
        this.elements.flipBtn.disabled = !isRunning;
        this.elements.captureBtn.disabled = !isRunning;
    }

    /**
     * Show loading spinner
     */
    showSpinner() {
        this.elements.spinner.style.display = 'block';
    }

    /**
     * Hide loading spinner
     */
    hideSpinner() {
        this.elements.spinner.style.display = 'none';
    }

    /**
     * Show error message
     */
    showError(message) {
        this.elements.errorDiv.textContent = message;
        this.elements.errorDiv.classList.add('show');

        setTimeout(() => {
            this.elements.errorDiv.classList.remove('show');
        }, 5000);
    }

    /**
     * Clear error message
     */
    clearError() {
        this.elements.errorDiv.classList.remove('show');
    }

    /**
     * Set active model button
     */
    setActiveModel(modelName) {
        const glassesOptions = this.elements.glassesSelector.querySelectorAll('.glasses-option');
        glassesOptions.forEach((btn) => {
            if (btn.dataset.model === modelName) {
                btn.classList.add('active');
            } else {
                btn.classList.remove('active');
            }
        });
    }

    /**
     * Disable all controls
     */
    disableControls() {
        this.elements.startBtn.disabled = true;
        this.elements.stopBtn.disabled = true;
        this.elements.flipBtn.disabled = true;
        this.elements.captureBtn.disabled = true;
        this.elements.glassesSelector.style.pointerEvents = 'none';
    }

    /**
     * Enable all controls
     */
    enableControls() {
        this.elements.glassesSelector.style.pointerEvents = 'auto';
        this.updateButtonStates(STATE.isRunning);
    }
}

log('UI controller loaded');
