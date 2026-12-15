import React from 'react';
import * as THREE from 'three';
import { ThreeCanvas } from './ThreeCanvas';

export const AboutGeometry3D: React.FC = () => {
  return (
    <div className="relative rounded-2xl overflow-hidden border border-white/10 bg-[#111318]">
      <ThreeCanvas
        heightClass="h-[340px]"
        cameraPosition={[0, 1.4, 5.2]}
        backgroundHex={0x0c0c0c}
        enableZoom={false}
        fallbackLabel="Interactive 3D Eigenvalue & Neural Lattice"
        testId="about-3d-canvas"
        onInitScene={({ scene, controls, requestRender, isSoftwareGl }) => {
          controls.autoRotate = !isSoftwareGl;
          controls.autoRotateSpeed = 0.7;

          // Composite multi-part 3D mathematical lattice subject (3-12 parts)
          const coreGroup = new THREE.Group();

          // 1. Inner metallic icosahedron (precision math core)
          const icoGeo = new THREE.IcosahedronGeometry(1.15, 0);
          const icoMat = new THREE.MeshPhysicalMaterial({
            color: 0x3b82f6,
            metalness: 0.85,
            roughness: 0.2,
            clearcoat: 1.0,
            flatShading: true,
          });
          const icoMesh = new THREE.Mesh(icoGeo, icoMat);
          coreGroup.add(icoMesh);

          // 2. Outer geometric wireframe cage
          const cageGeo = new THREE.IcosahedronGeometry(1.65, 1);
          const cageMat = new THREE.MeshStandardMaterial({
            color: 0xbbccd7,
            wireframe: true,
            roughness: 0.45,
            metalness: 0.6,
          });
          const cageMesh = new THREE.Mesh(cageGeo, cageMat);
          coreGroup.add(cageMesh);

          // 3. Orthogonal eigenvector rings (3 axes)
          const ringGeo = new THREE.TorusGeometry(2.05, 0.025, 16, 80);
          const ringMat1 = new THREE.MeshStandardMaterial({
            color: 0x60a5fa,
            metalness: 0.9,
            roughness: 0.18,
          });
          const ring1 = new THREE.Mesh(ringGeo, ringMat1);
          ring1.rotation.x = Math.PI / 3;
          coreGroup.add(ring1);

          const ring2 = new THREE.Mesh(
            ringGeo,
            new THREE.MeshStandardMaterial({ color: 0xbbccd7, metalness: 0.7, roughness: 0.3 })
          );
          ring2.rotation.y = Math.PI / 2.4;
          ring2.rotation.x = -Math.PI / 5;
          coreGroup.add(ring2);

          // 4. Instanced basis nodes on vertices
          const nodeGeo = new THREE.SphereGeometry(0.075, 12, 12);
          const nodeMat = new THREE.MeshStandardMaterial({
            color: 0xd7e2ea,
            metalness: 0.4,
            roughness: 0.25,
          });
          const posAttr = cageGeo.getAttribute('position');
          const uniqueCount = Math.min(24, posAttr.count);
          const instancedNodes = new THREE.InstancedMesh(nodeGeo, nodeMat, uniqueCount);
          const dummy = new THREE.Object3D();
          for (let i = 0; i < uniqueCount; i++) {
            dummy.position.set(posAttr.getX(i), posAttr.getY(i), posAttr.getZ(i));
            dummy.updateMatrix();
            instancedNodes.setMatrixAt(i, dummy.matrix);
          }
          instancedNodes.computeBoundingSphere();
          coreGroup.add(instancedNodes);

          // Grounded dark pedestal shadow disc
          const discGeo = new THREE.CircleGeometry(2.4, 48);
          const discMat = new THREE.MeshStandardMaterial({
            color: 0x161920,
            roughness: 0.9,
            metalness: 0.1,
          });
          const disc = new THREE.Mesh(discGeo, discMat);
          disc.rotation.x = -Math.PI / 2;
          disc.position.y = -2.0;
          scene.add(disc);

          coreGroup.position.y = 0.1;
          scene.add(coreGroup);

          let animId = 0;
          if (!isSoftwareGl) {
            const clock = new THREE.Clock();
            const tick = () => {
              const dt = clock.getDelta();
              icoMesh.rotation.y += dt * 0.25;
              cageMesh.rotation.y -= dt * 0.14;
              requestRender();
              animId = requestAnimationFrame(tick);
            };
            animId = requestAnimationFrame(tick);
          }

          return () => {
            cancelAnimationFrame(animId);
          };
        }}
      />
      <div className="px-4 py-2.5 border-t border-white/15 bg-[#171717] flex items-center justify-between text-xs text-[#F3F0E8]/75">
        <span>Drag to orbit eigenvector manifold</span>
        <span className="font-mono text-[#B8C8B0]">R³ Basis</span>
      </div>
    </div>
  );
};
