// import { useEffect, useRef } from "react";
// import * as THREE from "three";
// import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";

// function Delta() {
//   const canvasRef = useRef(null);

//   useEffect(() => {
//     const canvas = canvasRef.current;

//     // Renderer
//     const renderer = new THREE.WebGLRenderer({ canvas, antialias: true });
//     renderer.setSize(window.innerWidth, window.innerHeight);
//     renderer.shadowMap.enabled = true;
//     renderer.shadowMap.type = THREE.PCFSoftShadowMap;

//     // Scene
//     const scene = new THREE.Scene();
//     scene.background = new THREE.Color(0x202020);

//     // Camera
//     const camera = new THREE.PerspectiveCamera(
//       60,
//       window.innerWidth / window.innerHeight,
//       0.1,
//       1000
//     );
//     camera.position.set(5, 5, 10);

//     // Controls
//     const controls = new OrbitControls(camera, renderer.domElement);
//     controls.enableDamping = true;

//     // Light
//     const spotLight = new THREE.SpotLight(0xffffff, 1.5);
//     spotLight.position.set(10, 20, 10);
//     spotLight.castShadow = true;
//     spotLight.angle = Math.PI / 6;
//     spotLight.penumbra = 0.3;
//     spotLight.shadow.mapSize.width = 1024;
//     spotLight.shadow.mapSize.height = 1024;
//     scene.add(spotLight);
//     scene.add(spotLight.target);

//     // Plane
//     const planeGeometry = new THREE.PlaneGeometry(100, 100);
//     const planeMaterial = new THREE.ShadowMaterial({ opacity: 0.3 });
//     const plane = new THREE.Mesh(planeGeometry, planeMaterial);
//     plane.rotation.x = -Math.PI / 2;
//     plane.receiveShadow = true;
//     scene.add(plane);

//     // Cube
//     const cubeGeometry = new THREE.BoxGeometry(2, 2, 2);
//     const cubeMaterial = new THREE.MeshStandardMaterial({ color: 0x00aaff });
//     const cube = new THREE.Mesh(cubeGeometry, cubeMaterial);
//     cube.castShadow = true;
//     cube.receiveShadow = true;
//     cube.position.y = 1;
//     scene.add(cube);

//     // Clock for delta time
//     const clock = new THREE.Clock();

//     // Animation loop
//     const animate = () => {
//       requestAnimationFrame(animate);

//       const deltaTime = clock.getDelta(); // seconds since last frame

//       // Rotate cube using deltaTime
//       cube.rotation.y += 0.5 * deltaTime;

//       controls.update();
//       renderer.render(scene, camera);
//     };

//     animate();

//     // Handle resize
//     const onResize = () => {
//       renderer.setSize(window.innerWidth, window.innerHeight);
//       camera.aspect = window.innerWidth / window.innerHeight;
//       camera.updateProjectionMatrix();
//     };
//     window.addEventListener("resize", onResize);

//     return () => {
//       window.removeEventListener("resize", onResize);
//       controls.dispose();
//       renderer.dispose();
//     };
//   }, []);

//   return (
//     <canvas
//       ref={canvasRef}
//       style={{ width: "100vw", height: "100vh", display: "block" }}
//     />
//   );
// }

// export default Delta;
