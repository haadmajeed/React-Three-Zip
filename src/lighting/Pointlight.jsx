import { useEffect, useRef } from "react";
import * as THREE from "three";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls";

function Pointlight() {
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

    // Ambient Light
    const ambientLight = new THREE.AmbientLight(0xffffff, 1);
    scene.add(ambientLight);

    // Point Light 1 - revolving green light
    const pointLight = new THREE.PointLight("green", 5);
    pointLight.position.set(-1, 0, 0);
    pointLight.power = 1700;
    scene.add(pointLight);

    // Helper for Point Light 1
    const pointLightHelper = new THREE.PointLightHelper(pointLight, 0.2);
    scene.add(pointLightHelper);

    // Point Light 2 - static white light
    const pointLight1 = new THREE.PointLight("white", 5);
    pointLight1.position.set(1, 0, 0);
    pointLight1.power = 170;
    scene.add(pointLight1);

    // Helper for Point Light 2
    const pointLightHelper1 = new THREE.PointLightHelper(pointLight1, 0.2);
    scene.add(pointLightHelper1);

    // Animation variables
    // let angle = 0;
    // const radius = 3;

    const animate = () => {
      requestAnimationFrame(animate);

      // Rotate cube1 for some motion
      cube1.rotation.x += 0.01;
      cube1.rotation.y += 0.01;

      // Animate pointLight around Y axis in a circle
    //   angle += 0.02; // speed
    //   pointLight.position.x = radius * Math.cos(angle);
    //   pointLight.position.z = radius * Math.sin(angle);
    //   pointLight.position.y = 1; // slightly above ground for visibility

      // Update helpers so they follow the lights
      pointLightHelper.update();
      pointLightHelper1.update();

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

export default Pointlight;
