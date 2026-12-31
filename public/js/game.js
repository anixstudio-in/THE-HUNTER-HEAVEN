import * as THREE from 'three';

// ==================================
// THE HAUNTED HAVEN
// 3D GAME WORLD - VERSION 0.1
// ==================================

const container = document.getElementById('game-canvas');

const scene = new THREE.Scene();

scene.background = new THREE.Color(0x08090d);
scene.fog = new THREE.FogExp2(0x08090d, 0.035);

// CAMERA

const camera = new THREE.PerspectiveCamera(
    75,
    window.innerWidth / window.innerHeight,
    0.1,
    100
);

camera.position.set(0, 2, 7);

// RENDERER

const renderer = new THREE.WebGLRenderer({
    antialias: true
});

renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));

renderer.setSize(
    window.innerWidth,
    window.innerHeight
);

container.appendChild(renderer.domElement);

// LIGHTING

const ambient = new THREE.AmbientLight(0x536078, 0.5);
scene.add(ambient);

const moonLight = new THREE.DirectionalLight(0x899ac0, 1.2);
moonLight.position.set(5, 10, 5);
scene.add(moonLight);

// RED HORROR LIGHT

const redLight = new THREE.PointLight(0x990011, 4, 15);
redLight.position.set(0, 3, -4);
scene.add(redLight);

// FLOOR

const floorGeometry = new THREE.PlaneGeometry(30, 30);

const floorMaterial = new THREE.MeshStandardMaterial({
    color: 0x24201d,
    roughness: 0.95
});

const floor = new THREE.Mesh(
    floorGeometry,
    floorMaterial
);

floor.rotation.x = -Math.PI / 2;
floor.position.y = 0;

scene.add(floor);

// WALL MATERIAL

const wallMaterial = new THREE.MeshStandardMaterial({
    color: 0x292326,
    roughness: 0.9
});

// CREATE WALL FUNCTION

function createWall(x, y, z, width, height, depth) {

    const geometry = new THREE.BoxGeometry(
        width,
        height,
        depth
    );

    const wall = new THREE.Mesh(
        geometry,
        wallMaterial
    );

    wall.position.set(x, y, z);

    scene.add(wall);
}

// HAUNTED ROOM

createWall(0, 2, -10, 20, 4, 0.5);
createWall(-10, 2, 0, 0.5, 4, 20);
createWall(10, 2, 0, 0.5, 4, 20);
createWall(0, 2, 10, 20, 4, 0.5);

// PILLARS

for (let i = 0; i < 4; i++) {

    const pillarGeometry = new THREE.BoxGeometry(
        0.8, 4, 0.8
    );

    const pillar = new THREE.Mesh(
        pillarGeometry,
        wallMaterial
    );

    pillar.position.set(
        i % 2 === 0 ? -5 : 5,
        2,
        i < 2 ? -5 : 5
    );

    scene.add(pillar);
}

// HAUNTED ORB

const orbGeometry = new THREE.SphereGeometry(0.5, 24, 24);

const orbMaterial = new THREE.MeshStandardMaterial({
    color: 0x00ccff,
    emissive: 0x0066ff,
    emissiveIntensity: 2
});

const orb = new THREE.Mesh(
    orbGeometry,
    orbMaterial
);

orb.position.set(0, 1.2, -5);

scene.add(orb);

// ORB LIGHT

const orbLight = new THREE.PointLight(
    0x00aaff,
    3,
    8
);

orbLight.position.copy(orb.position);

scene.add(orbLight);

// ANIMATION

let time = 0;

function animate() {

    requestAnimationFrame(animate);

    time += 0.02;

    orb.position.y = 1.2 + Math.sin(time) * 0.2;

    orb.rotation.y += 0.02;

    orbLight.position.copy(orb.position);

    redLight.intensity = 3 + Math.sin(time * 2);

    renderer.render(scene, camera);
}

animate();

// RESPONSIVE SCREEN

window.addEventListener('resize', () => {

    camera.aspect =
        window.innerWidth / window.innerHeight;

    camera.updateProjectionMatrix();

    renderer.setSize(
        window.innerWidth,
        window.innerHeight
    );

});
