import { useEffect, useRef } from "react";
import * as THREE from "three";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls";
import { RectAreaLightUniformsLib } from "three/examples/jsm/lights/RectAreaLightUniformsLib";
import { RectAreaLightHelper } from "three/examples/jsm/helpers/RectAreaLightHelper";

function Hemispherelight() {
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
    const planeGeometry = new THREE.PlaneGeometry(40, 40);
    const planeMaterial = new THREE.MeshStandardMaterial({ color: "#999" });
    const plane = new THREE.Mesh(planeGeometry, planeMaterial);
    plane.rotation.x = -Math.PI / 2;
    plane.position.y = -1;
    scene.add(plane);

    // Left Cube
    const cube1 = new THREE.Mesh(
      new THREE.BoxGeometry(),
      new THREE.MeshStandardMaterial({ color: "white" })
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
      new THREE.SphereGeometry(),
      new THREE.MeshStandardMaterial({ color: 0xff00ff })
    );
    torusKnot.position.set(0, 0, 0);
    scene.add(torusKnot);

    // Ambient Light
    // const ambientLight = new THREE.AmbientLight(0xffffff, 0.3);
    // scene.add(ambientLight);

    const Hemispherelight = new THREE.HemisphereLight(0x00d5ff,0xff00ea,2)
    scene.add(Hemispherelight)
    const ambient = new THREE.AmbientLight(0xffffff,0.2);
    scene.add(ambient)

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

export default Hemispherelight;
