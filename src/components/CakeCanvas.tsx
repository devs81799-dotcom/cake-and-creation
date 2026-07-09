import React, { useEffect, useRef, useState } from "react";
import * as THREE from "three";

export default function CakeCanvas() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [isAssembled, setIsAssembled] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  // Keep trigger references to trigger manual re-assembly
  const triggerReassembleRef = useRef<(() => void) | null>(null);

  // Check mobile screen
  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < 768);
    };
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  useEffect(() => {
    if (!containerRef.current) return;

    // --- Scene Setup ---
    const width = containerRef.current.clientWidth;
    const height = containerRef.current.clientHeight;

    const scene = new THREE.Scene();
    
    // Transparent background
    const camera = new THREE.PerspectiveCamera(40, width / height, 0.1, 1000);
    camera.position.set(0, 3, 10);
    camera.lookAt(0, 0, 0);

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    
    // Clear any previous canvas
    containerRef.current.innerHTML = "";
    containerRef.current.appendChild(renderer.domElement);

    // --- Lights ---
    const ambientLight = new THREE.AmbientLight(0xffefe5, 1.4);
    scene.add(ambientLight);

    const mainLight = new THREE.DirectionalLight(0xffffff, 2.5);
    mainLight.position.set(5, 10, 7);
    mainLight.castShadow = true;
    mainLight.shadow.mapSize.width = 1024;
    mainLight.shadow.mapSize.height = 1024;
    mainLight.shadow.bias = -0.001;
    scene.add(mainLight);

    const secondaryLight = new THREE.DirectionalLight(0xffd5a1, 1.2);
    secondaryLight.position.set(-5, 4, -5);
    scene.add(secondaryLight);

    const pointLight = new THREE.PointLight(0xd4af37, 1.5, 10);
    pointLight.position.set(0, 2, 3);
    scene.add(pointLight);

    // --- Cake Materials ---
    const goldMaterial = new THREE.MeshStandardMaterial({
      color: 0xd4af37,
      roughness: 0.15,
      metalness: 0.85,
    });

    const standBaseMaterial = new THREE.MeshStandardMaterial({
      color: 0xfdf6f0,
      roughness: 0.3,
      metalness: 0.1,
    });

    const chocolateCakeMat = new THREE.MeshStandardMaterial({
      color: 0x3d2b1f,
      roughness: 0.85,
    });

    const berryIcingMat = new THREE.MeshStandardMaterial({
      color: 0x880e4f,
      roughness: 0.12,
      metalness: 0.1,
    });

    const vanillaCakeMat = new THREE.MeshStandardMaterial({
      color: 0xfffcf0,
      roughness: 0.85,
    });

    const butterscotchIcingMat = new THREE.MeshStandardMaterial({
      color: 0xdeb887,
      roughness: 0.15,
      metalness: 0.1,
    });

    const strawberryCakeMat = new THREE.MeshStandardMaterial({
      color: 0xfdf0eb,
      roughness: 0.85,
    });

    const glazeIcingMat = new THREE.MeshStandardMaterial({
      color: 0x801d38,
      roughness: 0.08,
      metalness: 0.15,
    });

    const cherryMat = new THREE.MeshStandardMaterial({
      color: 0x700c22,
      roughness: 0.05,
      metalness: 0.2,
    });

    const stemMat = new THREE.MeshStandardMaterial({
      color: 0x2e1813,
      roughness: 0.6,
    });

    // Create main cake rotating group
    const cakeGroup = new THREE.Group();
    scene.add(cakeGroup);

    // --- Sub-Groups for assembly ---
    const standGroup = new THREE.Group();
    const bottomTierGroup = new THREE.Group();
    const middleTierGroup = new THREE.Group();
    const topTierGroup = new THREE.Group();
    const toppingsGroup = new THREE.Group();

    cakeGroup.add(standGroup);
    cakeGroup.add(bottomTierGroup);
    cakeGroup.add(middleTierGroup);
    cakeGroup.add(topTierGroup);
    cakeGroup.add(toppingsGroup);

    // --- Building Stand ---
    // Bottom Plate
    const baseGeo = new THREE.CylinderGeometry(2.5, 2.7, 0.15, 32);
    const baseMesh = new THREE.Mesh(baseGeo, standBaseMaterial);
    baseMesh.position.y = -2.2;
    baseMesh.receiveShadow = true;
    standGroup.add(baseMesh);

    // Pillar
    const pillarGeo = new THREE.CylinderGeometry(0.3, 0.45, 0.8, 16);
    const pillarMesh = new THREE.Mesh(pillarGeo, goldMaterial);
    pillarMesh.position.y = -1.8;
    standGroup.add(pillarMesh);

    // Top Plate
    const plateGeo = new THREE.CylinderGeometry(2.7, 2.7, 0.1, 32);
    const plateMesh = new THREE.Mesh(plateGeo, goldMaterial);
    plateMesh.position.y = -1.4;
    plateMesh.receiveShadow = true;
    standGroup.add(plateMesh);

    // Helper to generate frosting drips
    const generateDrips = (tierGroup: THREE.Group, radius: number, topY: number, icingMat: THREE.Material, numDrips = 16) => {
      // Top Cap/Icing Overflow
      const capGeo = new THREE.CylinderGeometry(radius * 1.015, radius * 1.015, 0.1, 32);
      const capMesh = new THREE.Mesh(capGeo, icingMat);
      capMesh.position.y = topY;
      capMesh.castShadow = true;
      tierGroup.add(capMesh);

      // Generate procedural drips
      for (let i = 0; i < numDrips; i++) {
        const angle = (i * Math.PI * 2) / numDrips;
        // Introduce some height variance for realistic drips
        const dripLength = 0.15 + Math.random() * 0.35;
        // Randomly skip a drip to make it asymmetrical
        if (Math.random() > 0.85) continue;

        const dripGroup = new THREE.Group();
        
        // Drip stem (cylinder)
        const dripStemGeo = new THREE.CylinderGeometry(0.04, 0.04, dripLength, 8);
        const dripStemMesh = new THREE.Mesh(dripStemGeo, icingMat);
        // Pivot from top
        dripStemMesh.position.y = -dripLength / 2;
        dripGroup.add(dripStemMesh);

        // Drip droplet at end (sphere)
        const dropletGeo = new THREE.SphereGeometry(0.055, 8, 8);
        const dropletMesh = new THREE.Mesh(dropletGeo, icingMat);
        dropletMesh.position.y = -dripLength;
        dripGroup.add(dropletMesh);

        // Position on edge
        const offsetRadius = radius * 1.01;
        dripGroup.position.set(
          Math.cos(angle) * offsetRadius,
          topY,
          Math.sin(angle) * offsetRadius
        );
        
        // Tilt slightly outwards for natural look
        dripGroup.rotation.y = -angle;
        dripGroup.rotation.z = 0.02 * (Math.random() - 0.5);

        tierGroup.add(dripGroup);
      }
    };

    // Helper to generate sprinkles on a tier top
    const generateSprinkles = (tierGroup: THREE.Group, minR: number, maxR: number, topY: number, count = 30) => {
      const colors = [0xd4af37, 0x8f2d56, 0xffffff, 0xffc0cb];
      for (let i = 0; i < count; i++) {
        const color = colors[Math.floor(Math.random() * colors.length)];
        const sprMat = new THREE.MeshStandardMaterial({
          color: color,
          roughness: 0.1,
          metalness: color === 0xd4af37 ? 0.8 : 0.1,
        });

        // Pill shape or simple sphere for sprinkles
        const sprGeo = new THREE.SphereGeometry(0.03, 6, 6);
        const sprinkle = new THREE.Mesh(sprGeo, sprMat);

        const r = minR + Math.random() * (maxR - minR);
        const theta = Math.random() * Math.PI * 2;

        sprinkle.position.set(
          Math.cos(theta) * r,
          topY + 0.06,
          Math.sin(theta) * r
        );

        // Random rotations
        sprinkle.rotation.set(
          Math.random() * Math.PI,
          Math.random() * Math.PI,
          Math.random() * Math.PI
        );

        tierGroup.add(sprinkle);
      }
    };

    // --- Building Bottom Tier (Chocolate base) ---
    const bottomBaseGeo = new THREE.CylinderGeometry(2.4, 2.4, 1.1, 32);
    const bottomBaseMesh = new THREE.Mesh(bottomBaseGeo, chocolateCakeMat);
    bottomBaseMesh.position.y = -0.85;
    bottomBaseMesh.castShadow = true;
    bottomBaseMesh.receiveShadow = true;
    bottomTierGroup.add(bottomBaseMesh);
    
    // Berry dripping icing on top of bottom tier
    generateDrips(bottomTierGroup, 2.4, -0.3, berryIcingMat, isMobile ? 12 : 18);
    // Add sprinkles on outer ring
    generateSprinkles(bottomTierGroup, 1.9, 2.3, -0.3, isMobile ? 15 : 30);


    // --- Building Middle Tier (Cream vanilla) ---
    const middleBaseGeo = new THREE.CylinderGeometry(1.8, 1.8, 1.0, 32);
    const middleBaseMesh = new THREE.Mesh(middleBaseGeo, vanillaCakeMat);
    middleBaseMesh.position.y = 0.2;
    middleBaseMesh.castShadow = true;
    middleBaseMesh.receiveShadow = true;
    middleTierGroup.add(middleBaseMesh);

    // Butterscotch dripping icing on middle tier
    generateDrips(middleTierGroup, 1.8, 0.7, butterscotchIcingMat, isMobile ? 10 : 16);
    generateSprinkles(middleTierGroup, 1.3, 1.7, 0.7, isMobile ? 12 : 24);


    // --- Building Top Tier (Blush Pink strawberry) ---
    const topBaseGeo = new THREE.CylinderGeometry(1.2, 1.2, 0.9, 32);
    const topBaseMesh = new THREE.Mesh(topBaseGeo, strawberryCakeMat);
    topBaseMesh.position.y = 1.15;
    topBaseMesh.castShadow = true;
    topBaseMesh.receiveShadow = true;
    topTierGroup.add(topBaseMesh);

    // Dark strawberry/raspberry drip glaze
    generateDrips(topTierGroup, 1.2, 1.6, glazeIcingMat, isMobile ? 8 : 14);
    generateSprinkles(topTierGroup, 0.5, 1.1, 1.6, isMobile ? 10 : 20);


    // --- Toppings (Cherries with stems & Chocolate curl) ---
    const addCherry = (x: number, z: number, y: number, scale = 1) => {
      const cherryGroup = new THREE.Group();

      // Cherry body
      const cherryGeo = new THREE.SphereGeometry(0.12 * scale, 12, 12);
      const cherryMesh = new THREE.Mesh(cherryGeo, cherryMat);
      cherryMesh.castShadow = true;
      cherryGroup.add(cherryMesh);

      // Cherry stem (curved tube or multiple segments)
      const stemGroup = new THREE.Group();
      const numSegments = 6;
      const stemLen = 0.4;
      for (let s = 0; s < numSegments; s++) {
        const segGeo = new THREE.CylinderGeometry(0.015, 0.015, stemLen / numSegments, 4);
        const segMesh = new THREE.Mesh(segGeo, stemMat);
        
        // Stack and curve
        segMesh.position.y = (s * stemLen) / numSegments;
        segMesh.position.x = Math.pow(s / numSegments, 2) * 0.15; // bend curve
        segMesh.rotation.z = -0.15;
        stemGroup.add(segMesh);
      }
      stemGroup.position.y = 0.05;
      cherryGroup.add(stemGroup);

      cherryGroup.position.set(x, y + 0.05, z);
      toppingsGroup.add(cherryGroup);
    };

    // Cherries arranged in circle on top tier
    const numCherries = isMobile ? 4 : 7;
    const topRadius = 0.7;
    for (let c = 0; c < numCherries; c++) {
      const angle = (c * Math.PI * 2) / numCherries;
      addCherry(
        Math.cos(angle) * topRadius,
        Math.sin(angle) * topRadius,
        1.65,
        0.95
      );
    }

    // Center big cherry topper
    addCherry(0, 0, 1.68, 1.35);


    // --- ANIMATION SYSTEM ---
    // Targets for Y-offset animation
    const targets = {
      standY: 0,
      bottomY: 0,
      middleY: 0,
      topY: 0,
      toppingsY: 0
    };

    // Active (current) offsets relative to final locations
    const currentOffsets = {
      standY: -6,
      bottomY: 15,
      middleY: 20,
      topY: 25,
      toppingsY: 30
    };

    // Animation speeds and spring physics coefficients
    const spring = 0.06;
    const friction = 0.82;
    const velocities = {
      standY: 0,
      bottomY: 0,
      middleY: 0,
      topY: 0,
      toppingsY: 0
    };

    let introTime = 0;
    let autoRotateSpeed = 0.005;
    
    // Interaction Variables
    let targetRotationY = 0;
    let targetRotationX = 0;
    let scrollRotationOffset = 0;

    const startAssembly = () => {
      setIsAssembled(false);
      introTime = 0;
      // Reset sky positions
      currentOffsets.standY = -6;
      currentOffsets.bottomY = 12;
      currentOffsets.middleY = 18;
      currentOffsets.topY = 24;
      currentOffsets.toppingsY = 30;
      
      velocities.standY = 0;
      velocities.bottomY = 0;
      velocities.middleY = 0;
      velocities.topY = 0;
      velocities.toppingsY = 0;
    };

    triggerReassembleRef.current = startAssembly;

    // --- Mouse & Scroll Events ---
    const handleMouseMove = (e: MouseEvent) => {
      // Calculate mouse position relative to center of viewport (-1 to 1)
      const mouseX = (e.clientX / window.innerWidth) * 2 - 1;
      const mouseY = -(e.clientY / window.innerHeight) * 2 + 1;
      
      targetRotationY = mouseX * 0.4;
      targetRotationX = mouseY * 0.3;
    };

    const handleScroll = () => {
      const scrollPercent = window.scrollY / (document.documentElement.scrollHeight - window.innerHeight);
      scrollRotationOffset = scrollPercent * Math.PI * 3; // Spin 1.5 times as you scroll all the way down
    };

    window.addEventListener("mousemove", handleMouseMove);
    window.addEventListener("scroll", handleScroll);

    // --- Render Loop ---
    let animationId: number;
    const clock = new THREE.Clock();

    const animate = () => {
      animationId = requestAnimationFrame(animate);
      
      const delta = clock.getDelta();
      introTime += delta;

      // 1. Sequenced Fall Intro Animation with Spring Physics
      // Slide up the stand first
      if (introTime > 0.1) {
        const force = (targets.standY - currentOffsets.standY) * spring;
        velocities.standY = (velocities.standY + force) * friction;
        currentOffsets.standY += velocities.standY;
      }
      
      // Drop bottom tier next
      if (introTime > 0.6) {
        const force = (targets.bottomY - currentOffsets.bottomY) * spring;
        velocities.bottomY = (velocities.bottomY + force) * friction;
        currentOffsets.bottomY += velocities.bottomY;
      }

      // Drop middle tier
      if (introTime > 1.1) {
        const force = (targets.middleY - currentOffsets.middleY) * spring;
        velocities.middleY = (velocities.middleY + force) * friction;
        currentOffsets.middleY += velocities.middleY;
      }

      // Drop top tier
      if (introTime > 1.6) {
        const force = (targets.topY - currentOffsets.topY) * spring;
        velocities.topY = (velocities.topY + force) * friction;
        currentOffsets.topY += velocities.topY;
      }

      // Drop cherries & toppings last
      if (introTime > 2.1) {
        const force = (targets.toppingsY - currentOffsets.toppingsY) * spring;
        velocities.toppingsY = (velocities.toppingsY + force) * friction;
        currentOffsets.toppingsY += velocities.toppingsY;
        
        if (Math.abs(currentOffsets.toppingsY - targets.toppingsY) < 0.02 && !isAssembled) {
          setIsAssembled(true);
        }
      }

      // Apply animated offsets to mesh positions
      standGroup.position.y = currentOffsets.standY;
      bottomTierGroup.position.y = currentOffsets.bottomY;
      middleTierGroup.position.y = currentOffsets.middleY;
      topTierGroup.position.y = currentOffsets.topY;
      toppingsGroup.position.y = currentOffsets.toppingsY;

      // 2. Slow base rotation + Mouse hover tilt + Scroll rot
      // Slow rotation on top of everything
      const rotationSpeedFactor = isAssembled ? autoRotateSpeed : 0.001;
      cakeGroup.rotation.y += rotationSpeedFactor;
      
      // Interpolate rotation towards mouse target + scroll offset
      cakeGroup.rotation.y = THREE.MathUtils.lerp(cakeGroup.rotation.y, targetRotationY + scrollRotationOffset + (introTime * autoRotateSpeed), 0.08);
      cakeGroup.rotation.x = THREE.MathUtils.lerp(cakeGroup.rotation.x, targetRotationX, 0.08);
      
      // Subtle float effect once assembled
      if (isAssembled) {
        cakeGroup.position.y = Math.sin(introTime * 1.5) * 0.08;
      }

      renderer.render(scene, camera);
    };

    // Trigger initial assembly
    startAssembly();
    animate();

    // --- Window Resize Handler ---
    const handleResizeAction = () => {
      if (!containerRef.current) return;
      const w = containerRef.current.clientWidth;
      const h = containerRef.current.clientHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener("resize", handleResizeAction);

    // --- Cleanup ---
    return () => {
      cancelAnimationFrame(animationId);
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleResizeAction);
      if (containerRef.current) {
        containerRef.current.innerHTML = "";
      }
      // Dispose materials/geometries
      scene.traverse((object) => {
        if (!(object instanceof THREE.Mesh)) return;
        object.geometry.dispose();
        if (object.material instanceof Array) {
          object.material.forEach((material) => material.dispose());
        } else {
          object.material.dispose();
        }
      });
    };
  }, [isMobile]);

  return (
    <div className="relative w-full h-full min-h-[400px] md:min-h-[550px] flex items-center justify-center">
      {/* 3D Container */}
      <div
        ref={containerRef}
        className="w-full h-full absolute inset-0 cursor-pointer"
        onClick={() => {
          if (triggerReassembleRef.current) {
            triggerReassembleRef.current();
          }
        }}
        title="Click the cake to re-assemble!"
      />

      {/* Assembly Status Overlay */}
      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 pointer-events-none select-none z-10 flex flex-col items-center gap-1">
        {!isAssembled ? (
          <div className="flex items-center gap-2 bg-chocolate/10 backdrop-blur-md px-3 py-1.5 rounded-full border border-berry/10 text-xs font-mono font-medium tracking-wide text-berry animate-pulse">
            <span className="w-2 h-2 rounded-full bg-berry block"></span>
            Assembling 3D Creation...
          </div>
        ) : (
          <button
            onClick={(e) => {
              e.stopPropagation();
              if (triggerReassembleRef.current) triggerReassembleRef.current();
            }}
            className="pointer-events-auto bg-white/70 hover:bg-white backdrop-blur-md shadow-sm border border-berry/10 px-4 py-1.5 rounded-full text-xs font-semibold text-chocolate transition-all duration-300 hover:shadow-md hover:scale-105 active:scale-95"
          >
            🎂 Tap cake to Re-assemble!
          </button>
        )}
      </div>
    </div>
  );
}
