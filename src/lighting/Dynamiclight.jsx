import { useEffect, useRef } from "react";
import * as THREE from "three";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls";
import GUI from "lil-gui";

function Dynamiclight() {
    const canvasRef = useRef(null);

    useEffect(() => {
        const canvas = canvasRef.current;

        const renderer = new THREE.WebGLRenderer({ canvas, antialias: true });
        renderer.setSize(window.innerWidth, window.innerHeight);

        const scene = new THREE.Scene();
        scene.background = new THREE.Color(0x000000);

        const camera = new THREE.PerspectiveCamera(
            75,
            window.innerWidth / window.innerHeight,
            0.1,
            1000
        );
        camera.position.set(0, 3, 8);

        const controls = new OrbitControls(camera, renderer.domElement);

        // Ground Plane
        const planeGeometry = new THREE.PlaneGeometry(10, 10);
        const planeMaterial = new THREE.MeshStandardMaterial({ color: 0x444444 });
        const plane = new THREE.Mesh(planeGeometry, planeMaterial);
        plane.rotation.x = -Math.PI / 2;
        plane.position.y = -1;
        scene.add(plane);

        // Cube 1
        const cube1 = new THREE.Mesh(
            new THREE.BoxGeometry(),
            new THREE.MeshStandardMaterial({ color: 0x00ff00 })
        );
        cube1.position.set(-1, 0, 0);
        scene.add(cube1);

        // Cube 2
        const cube2 = new THREE.Mesh(
            new THREE.BoxGeometry(),
            new THREE.MeshStandardMaterial({ color: "white" })
        );
        cube2.position.set(1, 0, 0);
        scene.add(cube2);

        // Directional Light
        const directionalLight = new THREE.DirectionalLight(0xffffff, 5);
        directionalLight.position.set(5, 5, 5);
        scene.add(directionalLight);

        // Light Helper
        const helper = new THREE.DirectionalLightHelper(directionalLight, 1);
        scene.add(helper);

        // GUI Controls
        const settings = {
            directionalLightIntensity: directionalLight.intensity,
            posY: directionalLight.position.y,
        };

        const gui = new GUI();
        gui.add(settings, "directionalLightIntensity", 0, 10, 0.01)
            .name("Light Intensity")
            .onChange((v) => {
                directionalLight.intensity = v;
            });

        gui.add(settings, "posY", 0, 10, 0.1)
            .name("Light Height")
            .onChange((v) => {
                directionalLight.position.y = v;
                helper.update();
            });

        // Animate
        let angle = 0;
        const radius = 5;

        const animate = () => {
            requestAnimationFrame(animate);

            cube1.rotation.x += 0.01;
            cube1.rotation.y += 0.01;

            angle += 0.01;
            directionalLight.position.x = radius * Math.cos(angle);
            directionalLight.position.z = radius * Math.sin(angle);
            directionalLight.lookAt(0, 0, 0); // Always face center

            helper.update();
            controls.update();
            renderer.render(scene, camera);
        };

        animate();

        return () => {
            renderer.dispose();
            controls.dispose();
            gui.destroy();
        };
    }, []);

    return (
        <canvas
            className="w-[90vw] h-[70vh] rounded-lg border-8 border-white shadow-xl transform hover:scale-105 transition-transform duration-300"
            ref={canvasRef}
        />
    );
}

export default Dynamiclight;
