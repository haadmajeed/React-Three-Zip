import { useEffect, useRef } from "react";
import * as THREE from "three";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls";
import "./App.css";
import "./index.css";

function App() {
    const canvasRef = useRef(null);

    useEffect(() => {
        const canvas = canvasRef.current;

        const renderer = new THREE.WebGLRenderer({ canvas, antialias: true });
        renderer.setSize(window.innerWidth, window.innerHeight);

        const scene = new THREE.Scene();
        scene.background = new THREE.Color("black");

        const camera = new THREE.PerspectiveCamera(
            75,
            window.innerWidth / window.innerHeight,
            0.1,
            1000
        );
        camera.position.set(0, 5, 5);
        camera.lookAt(0, 0, 0);

        const ambientLight = new THREE.AmbientLight(0xffffff, 0.5);
        scene.add(ambientLight);

        const directionalLight = new THREE.DirectionalLight(0xffffff, 1);
        directionalLight.position.set(5, 5, 5);
        scene.add(directionalLight);

        // Cube1 - cyan wireframe box positioned to the right
        const geometry1 = new THREE.BoxGeometry(1, 2);
        const material1 = new THREE.MeshStandardMaterial({
            color: "cyan",
            wireframe: true,
        });
        // const cube1 = new THREE.Mesh(geometry1, material1);
        // cube1.scale.set(0.5, 0.5, 0.5);
        // cube1.position.set(2, 0, 0);
        // cube1.rotation.set(Math.PI / 4, Math.PI / 2, Math.PI);
        // scene.add(cube1);

        // Cube2 - Sun at the center, warm yellow/orange color
        const geometry2 = new THREE.CircleGeometry();
        const material2 = new THREE.MeshStandardMaterial({ color: "orange" });
        const cube2 = new THREE.Mesh(geometry2, material2);
        cube2.scale.set(0.5, 0.5, 0.5);
        cube2.position.set(0, 0, 0);
        scene.add(cube2);

        // Earth sphere with texture
        const earthGeometry = new THREE.CircleGeometry();
        const textureLoader = new THREE.TextureLoader();
        const earthTexture = textureLoader.load("earth.png"); // your Earth texture image
        const earthMaterial = new THREE.MeshBasicMaterial({ map: earthTexture });
        const earth = new THREE.Mesh(earthGeometry, earthMaterial);
        earth.scale.set(0.3, 0.3, 0.3);
        scene.add(earth);


        const marsGeometry = new THREE.CircleGeometry(1, 64);
        const textureLoader1 = new THREE.TextureLoader();
        const marsTexture = textureLoader1.load("mars.png");

        // Make sure texture settings prevent weird wrapping/stretching
        marsTexture.wrapS = THREE.ClampToEdgeWrapping;
        marsTexture.wrapT = THREE.ClampToEdgeWrapping;
        marsTexture.minFilter = THREE.LinearFilter;

        const marsMaterial1 = new THREE.MeshBasicMaterial({ map: marsTexture, transparent: false });
        const mars = new THREE.Mesh(marsGeometry, marsMaterial1);
        mars.scale.set(0.3, 0.3, 0.3);
        scene.add(mars);

        // OrbitControls
        const controls = new OrbitControls(camera, renderer.domElement);
        controls.enablePan = false;
        controls.minPolarAngle = Math.PI / 2; // lock vertical rotation at 90 degrees
        controls.maxPolarAngle = Math.PI / 2;

        let angle = 0;
        const radius = 3;
        const speed = 0.01;

        const animate = () => {
            requestAnimationFrame(animate);

            angle += speed;

            earth.position.x = Math.cos(angle) * radius;
            earth.position.y = Math.sin(angle) * radius;

            mars.position.x = Math.cos(angle) * radius / 2;
            mars.position.y = Math.sin(angle) * radius / 2;

            cube2.lookAt(0, 0, 0);

            controls.update();
            renderer.render(scene, camera);
        };

        animate();

        return () => {
            renderer.dispose();
        };
    }, []);

    return (
        <canvas
            className="w-[90vw] h-[70vh] rounded-lg border-8 border-white shadow-xl transform hover:scale-105 transition-transform duration-300"
            ref={canvasRef}
        />
    );
}

export default App;
