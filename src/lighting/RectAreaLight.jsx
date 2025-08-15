import { useEffect, useRef } from "react";
import * as THREE from "three";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls";
import { RectAreaLightUniformsLib } from "three/examples/jsm/lights/RectAreaLightUniformsLib";
import { RectAreaLightHelper } from "three/examples/jsm/helpers/RectAreaLightHelper";

function Recarea() {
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

    const controls = new OrbitControls(camera, renderer.domElement);

    // Init RectAreaLight shader lib
    RectAreaLightUniformsLib.init();

    // Ground Plane
    const planeGeometry = new THREE.PlaneGeometry(10, 10);
    const planeMaterial = new THREE.MeshStandardMaterial({ color: 0x444444 });
    const plane = new THREE.Mesh(planeGeometry, planeMaterial);
    plane.rotation.x = -Math.PI / 2;
    plane.position.y = -1;
    scene.add(plane);

    // Left Cube
    const cube1 = new THREE.Mesh(
      new THREE.BoxGeometry(),
      new THREE.MeshStandardMaterial({ color: 0x00ff00 })
    );
    cube1.position.set(-2, 0, 0);
    scene.add(cube1);

    // Right Cube
    const cube2 = new THREE.Mesh(
      new THREE.BoxGeometry(),
      new THREE.MeshStandardMaterial({ color: "white" })
    );
    cube2.position.set(2, 0, 0);
    scene.add(cube2);

    // Center Torus Knot
    const torusKnot = new THREE.Mesh(
      new THREE.TorusKnotGeometry(0.6, 0.2, 100, 16),
      new THREE.MeshStandardMaterial({ color: 0xff00ff })
    );
    torusKnot.position.set(0, 0, 0);
    scene.add(torusKnot);

    // Ambient Light
    // const ambientLight = new THREE.AmbientLight(0xffffff, 0.3);
    // scene.add(ambientLight);

    // === RectAreaLight 1 ===
    const rectLight1 = new THREE.RectAreaLight("purple", 20, 4, 10);
    rectLight1.position.set(-5, 2, -5);
    rectLight1.lookAt(0, 0, 0); // point toward scene center
    scene.add(rectLight1);
    scene.add(new RectAreaLightHelper(rectLight1));

    // === RectAreaLight 2 ===
    const rectLight2 = new THREE.RectAreaLight("blue", 15, 4, 4);
    rectLight2.position.set(5, 2, -5);
    
    rectLight2.lookAt(0, 0, 0);
    scene.add(rectLight2);

    // === RectAreaLight 3 ===
    const rectLight3 = new THREE.RectAreaLight("red", 10, 6, 2);
    rectLight3.position.set(0, 4, 4);
    rectLight3.lookAt(0, 0, 0);
    scene.add(rectLight3);
    scene.add(new RectAreaLightHelper(rectLight3));

   

    // Animation Loop
    const animate = () => {
      requestAnimationFrame(animate);
      controls.update();
      renderer.render(scene, camera);
    };

    animate();

    return () => {
      renderer.dispose();
      controls.dispose();
    };
  }, []);

  return (
    <canvas
      className="w-[90vw] h-[70vh] rounded-lg border-8 border-white shadow-xl transform hover:scale-105 transition-transform duration-300"
      ref={canvasRef}
    />
  );
}

export default Recarea;
