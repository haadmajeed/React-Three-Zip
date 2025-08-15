import { useEffect, useRef } from "react";
import * as THREE from "three";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls";

export default function App() {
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
    camera.position.set(0, 5, 15);
    camera.lookAt(0, 0, 0);

    // Lights
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.4);
    scene.add(ambientLight);
    const directionalLight = new THREE.DirectionalLight(0xffffff, 1);
    directionalLight.position.set(5, 5, 5);
    scene.add(directionalLight);

    // Sun - big yellow sphere
    const sunGeometry = new THREE.SphereGeometry(1.2, 32, 32);
    const sunMaterial = new THREE.MeshBasicMaterial({ color: "yellow" });
    const sun = new THREE.Mesh(sunGeometry, sunMaterial);
    sun.position.set(0, 0, 0);
    scene.add(sun);

    // Planet helper function
    function createPlanet(size, color) {
      const geometry = new THREE.SphereGeometry(size, 32, 32);
      const material = new THREE.MeshStandardMaterial({ color });
      return new THREE.Mesh(geometry, material);
    }

    // Create planets with sizes and colors
    const mercury = createPlanet(0.15, "gray");
    const venus = createPlanet(0.25, "orange");
    const earth = createPlanet(0.3, "blue");
    const mars = createPlanet(0.2, "red");
    const jupiter = createPlanet(0.7, "brown");
    const saturn = createPlanet(0.6, "khaki");
    const uranus = createPlanet(0.5, "lightblue");
    const neptune = createPlanet(0.45, "darkblue");

    scene.add(mercury, venus, earth, mars, jupiter, saturn, uranus, neptune);

    // OrbitControls
    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enablePan = false;
    controls.minPolarAngle = 0;
    controls.maxPolarAngle = Math.PI;

    // Animation vars
    let angle = 0;
    const speed = 0.01;

    function animate() {
      requestAnimationFrame(animate);

      angle += speed;

      mercury.position.x = Math.cos(angle * 2) * 2;
      mercury.position.z = Math.sin(angle * 2) * 2;

      venus.position.x = Math.cos(angle * 1.5) * 2.8;
      venus.position.z = Math.sin(angle * 1.5) * 2.8;

      earth.position.x = Math.cos(angle) * 3.5;
      earth.position.z = Math.sin(angle) * 3.5;

      mars.position.x = Math.cos(angle * 0.8) * 4.2;
      mars.position.z = Math.sin(angle * 0.8) * 4.2;

      jupiter.position.x = Math.cos(angle * 0.5) * 6;
      jupiter.position.z = Math.sin(angle * 0.5) * 6;

      saturn.position.x = Math.cos(angle * 0.4) * 7;
      saturn.position.z = Math.sin(angle * 0.4) * 7;

      uranus.position.x = Math.cos(angle * 0.3) * 8;
      uranus.position.z = Math.sin(angle * 0.3) * 8;

      neptune.position.x = Math.cos(angle * 0.25) * 9;
      neptune.position.z = Math.sin(angle * 0.25) * 9;
   
      controls.update();
      renderer.render(scene, camera);
    }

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
