import * as THREE from 'three';

export class PlayerController {

    constructor(camera, domElement) {
        this.camera = camera;
        this.domElement = domElement;

        this.keys = {};
        this.speed = 4;
        this.sprintSpeed = 7;

        this.forward = new THREE.Vector3();
        this.right = new THREE.Vector3();

        this.setupControls();
    }

    setupControls() {

        window.addEventListener('keydown', (event) => {
            this.keys[event.code] = true;
        });

        window.addEventListener('keyup', (event) => {
            this.keys[event.code] = false;
        });

    }

    update(delta) {

        this.camera.getWorldDirection(this.forward);
        this.forward.y = 0;
        this.forward.normalize();

        this.right.crossVectors(
            this.forward,
            this.camera.up
        ).normalize();

        const direction = new THREE.Vector3();

        if (this.keys['KeyW']) direction.add(this.forward);
        if (this.keys['KeyS']) direction.sub(this.forward);
        if (this.keys['KeyA']) direction.sub(this.right);
        if (this.keys['KeyD']) direction.add(this.right);

        if (direction.lengthSq() > 0) {

            direction.normalize();

            const running =
                this.keys['ShiftLeft'] ||
                this.keys['ShiftRight'];

            const speed = running
                ? this.sprintSpeed
                : this.speed;

            this.camera.position.addScaledVector(
                direction,
                speed * delta
            );
        }

        this.camera.position.y = 2;
    }
}
