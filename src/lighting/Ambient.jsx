import { useEffect, useRef } from "react";
import * as THREE from "three";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls";
import GUI from "lil-gui";

function Ambient() {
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
    camera.position.z = 5;

    // Cubes
    const geometry = new THREE.BoxGeometry();
    const material = new THREE.MeshStandardMaterial({ color: 0x00ff00, roughness: 0 });
    const cube = new THREE.Mesh(geometry, material);
    cube.position.set(-1, 0, 0);
    scene.add(cube);

    const geometry1 = new THREE.BoxGeometry();
    const material1 = new THREE.MeshStandardMaterial({ color: "white", roughness: 0 });
    const cube1 = new THREE.Mesh(geometry1, material1);
    cube1.position.set(1, 0, 0);
    scene.add(cube1);

    const controls = new OrbitControls(camera, renderer.domElement);

    // Directional light with initial intensity and position
    const directionalLight = new THREE.DirectionalLight(0xffffff, 5);
    directionalLight.position.set(5, 5, 5);
    scene.add(directionalLight);

    // Settings object for GUI
    const settings = {
      directionalLightIntensity: directionalLight.intensity,
    };

    // Create GUI
    const gui = new GUI();
    gui
      .add(settings, "directionalLightIntensity", 0, 10, 0.01)
      .name("Directional Light Intensity")
      .onChange((value) => {
        directionalLight.intensity = value;
      });

    const animate = () => {
      requestAnimationFrame(animate);

      cube.rotation.x += 0.01;
      cube.rotation.y += 0.01;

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

export default Ambient;
