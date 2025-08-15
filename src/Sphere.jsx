import { useEffect, useRef } from "react";
import * as THREE from "three";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls";
import "./App.css";
import "./index.css";

function Laptop() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;

    const renderer = new THREE.WebGLRenderer({ canvas, antialias: true });
    renderer.setSize(window.innerWidth, window.innerHeight);

    const scene = new THREE.Scene();
    scene.background = new THREE.Color("black"); // dark slate color

    const camera = new THREE.PerspectiveCamera(
      60,
      window.innerWidth / window.innerHeight,
      0.1,
      1000
    );
    camera.position.set(0, 2, 5);

    const ambientLight = new THREE.AmbientLight(0xffffff, 0.6);
    scene.add(ambientLight);

    const directionalLight = new THREE.DirectionalLight(0xffffff, 1);
    directionalLight.position.set(2, 5, 5);
    scene.add(directionalLight);

    // Create laptop group
    const laptop = new THREE.Group();

    // Screen
    const screenGeometry = new THREE.BoxGeometry(2, 1.2, 0.05);
    const screenMaterial = new THREE.MeshStandardMaterial({ color: 0x1e3a8a }); // blue
    const screen = new THREE.Mesh(screenGeometry, screenMaterial);
    screen.position.set(0, 0.6, -0.5); // Raised above base
    laptop.add(screen);

    // Base / keyboard
    const baseGeometry = new THREE.BoxGeometry(2.2, 0.1, 1.4);
    const baseMaterial = new THREE.MeshStandardMaterial({ color: 0x1e293b }); // dark gray
    const base = new THREE.Mesh(baseGeometry, baseMaterial);
    base.position.set(0, 0, 0);
    laptop.add(base);

    scene.add(laptop);

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;

    const animate = () => {
      requestAnimationFrame(animate);
      laptop.rotation.y += 0.005;
      controls.update();
      renderer.render(scene, camera);
    };

    animate();

    // Clean up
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

export default Laptop;
