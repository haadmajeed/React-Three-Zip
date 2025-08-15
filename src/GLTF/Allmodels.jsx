// import { useEffect, useRef } from "react";
// import * as THREE from "three";
// import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";
// import { GLTFLoader } from "three/addons/loaders/GLTFLoader.js";

// function Allmodel() {
//   const canvasRef = useRef(null);

//   // Model URLs to load all at once
//   const models = [
// // KhronosGroup hypercar


//   // CesiumMilkTruck from KhronosGroup (truck)
//   "https://raw.githubusercontent.com/KhronosGroup/glTF-Sample-Models/master/2.0/CesiumMilkTruck/glTF/CesiumMilkTruck.gltf",

//  ];

//   useEffect(() => {
//     const canvas = canvasRef.current;
//     const renderer = new THREE.WebGLRenderer({ canvas, antialias: true });
//     renderer.setSize(window.innerWidth, window.innerHeight);
//     renderer.shadowMap.enabled = true;
//     renderer.shadowMap.type = THREE.PCFSoftShadowMap;

//     const scene = new THREE.Scene();
//     scene.background = new THREE.Color(0x202020);

//     const camera = new THREE.PerspectiveCamera(
//       60,
//       window.innerWidth / window.innerHeight,
//       0.1,
//       1000
//     );
//     camera.position.set(0, 2, 10);

//     const controls = new OrbitControls(camera, renderer.domElement);
//     controls.enableDamping = true;
//     controls.dampingFactor = 0.05;

//     const ambientLight = new THREE.AmbientLight(0xffffff, 0.4);
//     scene.add(ambientLight);

//     const directionalLight = new THREE.DirectionalLight(0xffffff, 1);
//     directionalLight.position.set(5, 10, 7);
//     directionalLight.castShadow = true;
//     scene.add(directionalLight);

//     // Floor
//     const planeGeometry = new THREE.PlaneGeometry(100, 100);
//     const planeMaterial = new THREE.MeshStandardMaterial({ color: 0x444444 });
//     const plane = new THREE.Mesh(planeGeometry, planeMaterial);
//     plane.rotation.x = -Math.PI / 2;
//     plane.position.y = 0;
//     plane.receiveShadow = true;
//     scene.add(plane);

//     const loader = new GLTFLoader();

//     const loadedModels = [];

//     // Load all models, space them out along X-axis
//     models.forEach((url, index) => {
//       loader.load(
//         url,
//         (gltf) => {
//           const model = gltf.scene;
//           model.traverse((node) => {
//             if (node.isMesh) {
//               node.castShadow = true;
//               node.receiveShadow = true;
//             }
//           });

//           // Position models spaced by 4 units along X
//           model.position.set(index * 4 - (models.length - 1) * 2, 0, 0);

//           scene.add(model);
//           loadedModels.push(model);
//         },
//         undefined,
//         (error) => {
//           console.error("Error loading model:", error);
//         }
//       );
//     });

//     // Animate all models to slowly rotate
//     const animate = () => {
//       requestAnimationFrame(animate);

//       loadedModels.forEach((model) => {
//         model.rotation.y += 0.005;
//       });

//       controls.update();
//       renderer.render(scene, camera);
//     };
//     animate();

//     const onResize = () => {
//       renderer.setSize(window.innerWidth, window.innerHeight);
//       camera.aspect = window.innerWidth / window.innerHeight;
//       camera.updateProjectionMatrix();
//     };
//     window.addEventListener("resize", onResize);

//     // Cleanup
//     return () => {
//       window.removeEventListener("resize", onResize);
//       controls.dispose();
//       renderer.dispose();
//       loadedModels.forEach((model) => scene.remove(model));
//     };
//   }, []);

//   return (
//     <canvas
//       ref={canvasRef}
//       className="w-[90vw] h-[70vh] rounded-lg border-4 border-gray-300 shadow-lg"
//     />
//   );
// }

// export default Allmodel;
