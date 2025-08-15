import gsap from "gsap";
import { useEffect, useRef } from "react";
import * as THREE from "three";
import ScrollTrigger from "gsap/ScrollTrigger";

function Dollyzoom() {
  const canvasRef = useRef(null);
  gsap.registerPlugin(ScrollTrigger);

  useEffect(() => {
    const canvas = canvasRef.current;

    // Set up renderer
    const renderer = new THREE.WebGLRenderer({ canvas, antialias: true });
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.shadowMap.enabled = true;  // Enable shadows
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;

    // Create scene
    const scene = new THREE.Scene();
    scene.background = new THREE.Color("black");

    // Camera
    const camera = new THREE.PerspectiveCamera(
      75,
      window.innerWidth / window.innerHeight,
      0.1,
      1000
    );
    camera.position.z = 3;
    

    // Ambient light
    const ambientLight = new THREE.AmbientLight("white", 5);
    scene.add(ambientLight);

    // Cube
    const geometry = new THREE.BoxGeometry();
    const material = new THREE.MeshStandardMaterial({ color: 0x00ff00 });
    const cube = new THREE.Mesh(geometry, material);
    cube.castShadow = true; // Cube casts shadow
    scene.add(cube);

    // Plane (like your Spotlight example)
    const planeGeo = new THREE.PlaneGeometry(10, 10);
    const planeMat = new THREE.MeshStandardMaterial({ color: 0x444444 });
    const plane = new THREE.Mesh(planeGeo, planeMat);
    plane.rotation.x = -Math.PI / 2;
    plane.position.y = -1.5;
    plane.receiveShadow = true; // Plane receives shadows
    scene.add(plane);

    // Spotlight (following your example style)
    const spotLight = new THREE.SpotLight(0x00ff00, 50, 10, Math.PI / 4, 0.2, 2);
    spotLight.position.set(0, 5, 3);
    spotLight.castShadow = true;
    spotLight.power = 50 * 34;
    scene.add(spotLight);
    scene.add(spotLight.target);
    spotLight.target.position.set(0, 0, 0);

    // Scroll-triggered animation for camera
    gsap.to(camera.position, {
      z: 1,
      duration: 2,
      ease: "power2.inOut",
      scrollTrigger: {
        trigger: ".scroll-area",
        start: "top top",
        end: "bottom 50%",
        markers: true,
        scrub: true,
        onUpdate: () => {
          camera.fov = 75 - (camera.position.z - 4) * 0.3;
          camera.updateProjectionMatrix();
          camera.lookAt(cube.position);
        },
      },
    });

    // Scroll-triggered rotation for cube
    gsap.to(cube.rotation, {
      x: 2,
      duration: 2,
      ease: "power2.inOut",
      scrollTrigger: {
        trigger: ".scroll-area",
        start: "top top",
        end: "bottom 50%",
        markers: true,
        scrub: true,
      },
    });

    // Animation loop
    const animate = () => {
      requestAnimationFrame(animate);
      renderer.render(scene, camera);
    };
    animate();

    // Clean up
    return () => {
      renderer.dispose();
    };
  }, []);

  return <canvas ref={canvasRef} className="w-full h-screen" />;
}

export default Dollyzoom;
