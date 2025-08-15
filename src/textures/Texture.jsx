import { useEffect, useRef } from "react";
import * as THREE from "three";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls";
import GUI from "lil-gui";

function Texture() {
    const canvasRef = useRef(null);

    useEffect(() => {
        const canvas = canvasRef.current;

        const renderer = new THREE.WebGLRenderer({ canvas, antialias: true });
        renderer.setSize(window.innerWidth, window.innerHeight * 0.7);
        renderer.shadowMap.enabled = true;
        renderer.shadowMap.type = THREE.PCFSoftShadowMap;

        const scene = new THREE.Scene();
        scene.background = new THREE.Color(0x111111);

        const camera = new THREE.PerspectiveCamera(
            75,
            window.innerWidth / (window.innerHeight * 0.7),
            0.1,
            1000
        );
        camera.position.set(0, 2, 5);

        const controls = new OrbitControls(camera, renderer.domElement);
        controls.enablePan = true;

        // Existing ambient light
        const ambientLight = new THREE.AmbientLight(0xffffff, 0.3);
        scene.add(ambientLight);

        // Main white spotlight (already present)
        const spotLight = new THREE.SpotLight(0xffffff, 1);
        spotLight.position.set(5, 10, 7);
        spotLight.angle = Math.PI / 6;
        spotLight.penumbra = 0.2;
        spotLight.castShadow = true;
        spotLight.shadow.mapSize.width = 1024;
        spotLight.shadow.mapSize.height = 1024;
        spotLight.target.position.set(0, 0, 0);
        scene.add(spotLight);
        scene.add(spotLight.target);

        // Extra orange spotlight (already present)
        const orangeSpotLight = new THREE.SpotLight("white", 4);
        orangeSpotLight.position.set(0, 3, -5);
        orangeSpotLight.angle = Math.PI / 6;
        orangeSpotLight.distance = 20;
        orangeSpotLight.power = 3000;
        orangeSpotLight.castShadow = true;
        orangeSpotLight.target.position.set(0, 0, 0);
        scene.add(orangeSpotLight);
        scene.add(orangeSpotLight.target);

        // *** New additional lights ***

        // Rim/back light (point light) behind cube
        const rimLight = new THREE.PointLight(0xffffff, 0.5);
        rimLight.position.set(-3, 3, -3);
        scene.add(rimLight);

        // Fill directional light from left side
        const fillLight = new THREE.DirectionalLight(0xffffff, 0.3);
        fillLight.position.set(-5, 5, 5);
        scene.add(fillLight);




        // Ground plane
        const planeGeometry = new THREE.PlaneGeometry(100, 100);
        const planeMaterial = new THREE.MeshStandardMaterial({ color: 0x222222 });
        const plane = new THREE.Mesh(planeGeometry, planeMaterial);
        plane.rotation.x = -Math.PI / 2;
        plane.position.y = -1;
        plane.receiveShadow = true;
        scene.add(plane);

        const textureLoader = new THREE.TextureLoader();

        const textureOptions = {
            colorMaps: {
                Brick: "https://threejs.org/examples/textures/brick_diffuse.jpg",
                Wood: "https://threejs.org/examples/textures/hardwood2_diffuse.jpg",
                Grass: "https://threejs.org/examples/textures/grasslight-big.jpg",
                None: null,
            },
            normalMaps: {
                Water: "https://threejs.org/examples/textures/water/Water_1_M_Normal.jpg",
                Wood: "https://threejs.org/examples/textures/hardwood2_normal.jpg",
                None: null,
            },
            roughnessMaps: {
                Concrete: "https://threejs.org/examples/textures/concrete2/roughness.jpg",
                Wood: "https://threejs.org/examples/textures/hardwood2_roughness.jpg",
                None: null,
            },
            displacementMaps: {
                Concrete: "https://threejs.org/examples/textures/concrete2/height.png",
                Wood: "https://threejs.org/examples/textures/hardwood2_disp.jpg",
                None: null,
            },
            metalnessMaps: {
                Metal: "https://threejs.org/examples/textures/metal/metalness.jpg",
                Wood: "https://threejs.org/examples/textures/hardwood2_metalness.jpg",
                None: null,
            },
        };

        const cubeGeometry = new THREE.BoxGeometry(1, 1, 1);
        const cubeMaterial = new THREE.MeshStandardMaterial({ color: "white", displacementScale: 0.1 });
        const cube = new THREE.Mesh(cubeGeometry, cubeMaterial);
        cube.position.y = 0.5;
        cube.castShadow = true;
        cube.receiveShadow = true;
        scene.add(cube);

        const gui = new GUI();

        const params = {
            colorMap: "Brick",
            normalMap: "Water",
            roughnessMap: "Concrete",
            displacementMap: "Concrete",
            metalnessMap: "Metal",
            visible: true,
            wireframe: false,
        };

        function updateColorMap(value) {
            if (textureOptions.colorMaps[value]) {
                cubeMaterial.map = textureLoader.load(textureOptions.colorMaps[value]);
            } else {
                cubeMaterial.map = null;
            }
            cubeMaterial.needsUpdate = true;
        }

        function updateNormalMap(value) {
            if (textureOptions.normalMaps[value]) {
                cubeMaterial.normalMap = textureLoader.load(textureOptions.normalMaps[value]);
            } else {
                cubeMaterial.normalMap = null;
            }
            cubeMaterial.needsUpdate = true;
        }

        function updateRoughnessMap(value) {
            if (textureOptions.roughnessMaps[value]) {
                cubeMaterial.roughnessMap = textureLoader.load(textureOptions.roughnessMaps[value]);
            } else {
                cubeMaterial.roughnessMap = null;
            }
            cubeMaterial.needsUpdate = true;
        }

        function updateDisplacementMap(value) {
            if (textureOptions.displacementMaps[value]) {
                cubeMaterial.displacementMap = textureLoader.load(textureOptions.displacementMaps[value]);
                cubeMaterial.displacementScale = 0.1; // Adjust as needed for effect strength
            } else {
                cubeMaterial.displacementMap = null;
                cubeMaterial.displacementScale = 0;
            }
            cubeMaterial.needsUpdate = true;
        }

        function updateMetalnessMap(value) {
            if (textureOptions.metalnessMaps[value]) {
                cubeMaterial.metalnessMap = textureLoader.load(textureOptions.metalnessMaps[value]);
                cubeMaterial.metalness = 1;
            } else {
                cubeMaterial.metalnessMap = null;
                cubeMaterial.metalness = 0;
            }
            cubeMaterial.needsUpdate = true;
        }

        gui.add(params, "colorMap", Object.keys(textureOptions.colorMaps))
            .name("Color Map")
            .onChange(updateColorMap);

        gui.add(params, "normalMap", Object.keys(textureOptions.normalMaps))
            .name("Normal Map")
            .onChange(updateNormalMap);

        gui.add(params, "roughnessMap", Object.keys(textureOptions.roughnessMaps))
            .name("Roughness Map")
            .onChange(updateRoughnessMap);

        gui.add(params, "displacementMap", Object.keys(textureOptions.displacementMaps))
            .name("Displacement Map")
            .onChange(updateDisplacementMap);

        gui.add(params, "metalnessMap", Object.keys(textureOptions.metalnessMaps))
            .name("Metalness Map")
            .onChange(updateMetalnessMap);

        gui.add(params, "visible").name("Visible").onChange((v) => {
            cube.visible = v;
        });

        gui.add(params, "wireframe").name("Wireframe").onChange((v) => {
            cubeMaterial.wireframe = v;
        });

        // Initialize textures
        updateColorMap(params.colorMap);
        updateNormalMap(params.normalMap);
        updateRoughnessMap(params.roughnessMap);
        updateDisplacementMap(params.displacementMap);
        updateMetalnessMap(params.metalnessMap);

        const animate = () => {
            requestAnimationFrame(animate);
            cube.rotation.x += 0.01;
            cube.rotation.y += 0.01;
            controls.update();
            renderer.render(scene, camera);
        };
        animate();

        const onResize = () => {
            const width = window.innerWidth;
            const height = window.innerHeight * 0.7;
            renderer.setSize(width, height);
            camera.aspect = width / height;
            camera.updateProjectionMatrix();
        };
        window.addEventListener("resize", onResize);

        return () => {
            window.removeEventListener("resize", onResize);
            controls.dispose();
            renderer.dispose();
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

export default Texture;
