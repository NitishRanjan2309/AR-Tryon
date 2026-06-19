// ========== 3D SUNGLASSES MODELS ==========

class SunglassesModelFactory {
    constructor() {
        this.cache = {};
    }

    /**
     * Get a sunglasses model by name
     * @param {string} modelName - Name of the model
     * @returns {THREE.Group} - The 3D model group
     */
    getModel(modelName) {
        if (this.cache[modelName]) {
            return this.cache[modelName].clone();
        }

        let model;
        switch (modelName) {
            case 'classic-black':
                model = this.createClassicBlack();
                break;
            case 'aviator-gold':
                model = this.createAviatorGold();
                break;
            case 'cat-eye':
                model = this.createCatEye();
                break;
            case 'round-tortoise':
                model = this.createRoundTortoise();
                break;
            default:
                model = this.createClassicBlack();
        }

        this.cache[modelName] = model;
        return model.clone();
    }

    /**
     * Create Classic Black sunglasses
     */
    createClassicBlack() {
        const group = new THREE.Group();
        const config = CONFIG.MODELS['classic-black'];

        const frameMaterial = new THREE.MeshStandardMaterial({
            color: config.frameColor,
            metalness: config.metalness,
            roughness: config.roughness,
            side: THREE.DoubleSide,
        });

        const lensMaterial = new THREE.MeshStandardMaterial({
            color: config.lensColor,
            metalness: 0.8,
            roughness: 0.2,
            transparent: true,
            opacity: 0.7,
            side: THREE.DoubleSide,
        });

        // Left lens
        const leftLensGeom = new THREE.BoxGeometry(0.08, 0.06, 0.01);
        const leftLens = new THREE.Mesh(leftLensGeom, lensMaterial);
        leftLens.position.x = -0.055;
        group.add(leftLens);

        // Right lens
        const rightLensGeom = new THREE.BoxGeometry(0.08, 0.06, 0.01);
        const rightLens = new THREE.Mesh(rightLensGeom, lensMaterial);
        rightLens.position.x = 0.055;
        group.add(rightLens);

        // Bridge
        const bridgeGeom = new THREE.BoxGeometry(0.02, 0.01, 0.01);
        const bridge = new THREE.Mesh(bridgeGeom, frameMaterial);
        group.add(bridge);

        // Left temple
        const leftTempleGeom = new THREE.BoxGeometry(0.01, 0.01, 0.12);
        const leftTemple = new THREE.Mesh(leftTempleGeom, frameMaterial);
        leftTemple.position.x = -0.05;
        leftTemple.position.z = -0.06;
        group.add(leftTemple);

        // Right temple
        const rightTempleGeom = new THREE.BoxGeometry(0.01, 0.01, 0.12);
        const rightTemple = new THREE.Mesh(rightTempleGeom, frameMaterial);
        rightTemple.position.x = 0.05;
        rightTemple.position.z = -0.06;
        group.add(rightTemple);

        return group;
    }

    /**
     * Create Aviator Gold sunglasses
     */
    createAviatorGold() {
        const group = new THREE.Group();
        const config = CONFIG.MODELS['aviator-gold'];

        const frameMaterial = new THREE.MeshStandardMaterial({
            color: config.frameColor,
            metalness: config.metalness,
            roughness: config.roughness,
            side: THREE.DoubleSide,
        });

        const lensMaterial = new THREE.MeshStandardMaterial({
            color: config.lensColor,
            metalness: 0.6,
            roughness: 0.3,
            transparent: true,
            opacity: 0.6,
            side: THREE.DoubleSide,
        });

        // Teardrop shaped lenses
        const geometry = new THREE.ConeGeometry(0.05, 0.08, 8);
        const leftLens = new THREE.Mesh(geometry, lensMaterial);
        leftLens.position.x = -0.06;
        leftLens.rotation.z = Math.PI / 4;
        group.add(leftLens);

        const rightLens = new THREE.Mesh(geometry.clone(), lensMaterial);
        rightLens.position.x = 0.06;
        rightLens.rotation.z = Math.PI / 4;
        group.add(rightLens);

        // Bridge
        const bridgeGeom = new THREE.BoxGeometry(0.02, 0.01, 0.01);
        const bridge = new THREE.Mesh(bridgeGeom, frameMaterial);
        group.add(bridge);

        // Nose pads
        const nosePad = new THREE.SphereGeometry(0.008, 8, 8);
        const leftPad = new THREE.Mesh(nosePad, frameMaterial);
        leftPad.position.set(-0.008, -0.005, 0);
        group.add(leftPad);

        const rightPad = new THREE.Mesh(nosePad, frameMaterial);
        rightPad.position.set(0.008, -0.005, 0);
        group.add(rightPad);

        return group;
    }

    /**
     * Create Cat Eye sunglasses
     */
    createCatEye() {
        const group = new THREE.Group();
        const config = CONFIG.MODELS['cat-eye'];

        const frameMaterial = new THREE.MeshStandardMaterial({
            color: config.frameColor,
            metalness: config.metalness,
            roughness: config.roughness,
            side: THREE.DoubleSide,
        });

        const lensMaterial = new THREE.MeshStandardMaterial({
            color: config.lensColor,
            metalness: 0.7,
            roughness: 0.3,
            transparent: true,
            opacity: 0.75,
            side: THREE.DoubleSide,
        });

        // Cat-eye shaped lenses (angled box geometry)
        const leftLensGeom = new THREE.BoxGeometry(0.075, 0.07, 0.01);
        const leftLens = new THREE.Mesh(leftLensGeom, lensMaterial);
        leftLens.position.x = -0.055;
        leftLens.rotation.z = 0.2;
        group.add(leftLens);

        const rightLensGeom = new THREE.BoxGeometry(0.075, 0.07, 0.01);
        const rightLens = new THREE.Mesh(rightLensGeom, lensMaterial);
        rightLens.position.x = 0.055;
        rightLens.rotation.z = -0.2;
        group.add(rightLens);

        // Bridge
        const bridgeGeom = new THREE.BoxGeometry(0.025, 0.015, 0.01);
        const bridge = new THREE.Mesh(bridgeGeom, frameMaterial);
        group.add(bridge);

        // Frame details (top accent)
        const topAccentGeom = new THREE.BoxGeometry(0.085, 0.008, 0.01);
        const leftAccent = new THREE.Mesh(topAccentGeom, frameMaterial);
        leftAccent.position.set(-0.055, 0.04, 0);
        group.add(leftAccent);

        const rightAccent = new THREE.Mesh(topAccentGeom, frameMaterial);
        rightAccent.position.set(0.055, 0.04, 0);
        group.add(rightAccent);

        return group;
    }

    /**
     * Create Round Tortoise sunglasses
     */
    createRoundTortoise() {
        const group = new THREE.Group();
        const config = CONFIG.MODELS['round-tortoise'];

        const frameMaterial = new THREE.MeshStandardMaterial({
            color: config.frameColor,
            metalness: config.metalness,
            roughness: config.roughness,
            map: this.createTortoiseTexture(),
            side: THREE.DoubleSide,
        });

        const lensMaterial = new THREE.MeshStandardMaterial({
            color: config.lensColor,
            metalness: 0.5,
            roughness: 0.4,
            transparent: true,
            opacity: 0.65,
            side: THREE.DoubleSide,
        });

        // Round lenses using cylinder
        const lensGeom = new THREE.CylinderGeometry(0.045, 0.045, 0.01, 32);
        
        const leftLens = new THREE.Mesh(lensGeom, lensMaterial);
        leftLens.position.x = -0.06;
        leftLens.rotation.z = Math.PI / 2;
        group.add(leftLens);

        const rightLens = new THREE.Mesh(lensGeom.clone(), lensMaterial);
        rightLens.position.x = 0.06;
        rightLens.rotation.z = Math.PI / 2;
        group.add(rightLens);

        // Bridge
        const bridgeGeom = new THREE.BoxGeometry(0.02, 0.01, 0.01);
        const bridge = new THREE.Mesh(bridgeGeom, frameMaterial);
        group.add(bridge);

        // Frame rings
        const ringGeom = new THREE.TorusGeometry(0.048, 0.008, 8, 32);
        const leftRing = new THREE.Mesh(ringGeom, frameMaterial);
        leftRing.position.x = -0.06;
        leftRing.rotation.y = Math.PI / 2;
        group.add(leftRing);

        const rightRing = new THREE.Mesh(ringGeom.clone(), frameMaterial);
        rightRing.position.x = 0.06;
        rightRing.rotation.y = Math.PI / 2;
        group.add(rightRing);

        return group;
    }

    /**
     * Create tortoise shell texture
     */
    createTortoiseTexture() {
        const canvas = document.createElement('canvas');
        canvas.width = 64;
        canvas.height = 64;
        const ctx = canvas.getContext('2d');

        // Base color
        ctx.fillStyle = '#8b6f47';
        ctx.fillRect(0, 0, 64, 64);

        // Random pattern
        for (let i = 0; i < 30; i++) {
            ctx.fillStyle = `rgba(0,0,0,${Math.random() * 0.4})`;
            ctx.fillRect(
                Math.random() * 64,
                Math.random() * 64,
                Math.random() * 25,
                Math.random() * 25
            );
        }

        const texture = new THREE.CanvasTexture(canvas);
        texture.magFilter = THREE.NearestFilter;
        return texture;
    }
}

log('Models loaded');
