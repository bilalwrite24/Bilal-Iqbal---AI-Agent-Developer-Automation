import React, { useState } from 'react';
import * as THREE from 'three';
import { ThreeCanvas } from '../three/ThreeCanvas';
import { generateSwissRoll3D } from '../../ml/mlMath';

export const ThreeVisualizations: React.FC = () => {
  const [activeScene, setActiveScene] = useState<0 | 1 | 2 | 3 | 4>(0);
  const [slopeX, setSlopeX] = useState(0.65);
  const [slopeZ, setSlopeZ] = useState(-0.45);
  const [svmMarginWidth, setSvmMarginWidth] = useState(0.9);
  const [pcaVarianceRatio, setPcaVarianceRatio] = useState(1.8);
  const [swissNoise, setSwissNoise] = useState(0.12);
  const [kmClusters3D, setKmClusters3D] = useState(3);

  const scenes = [
    { id: 0 as const, label: '1. 3D Regression Plane' },
    { id: 1 as const, label: '2. 3D SVM Hyperplane' },
    { id: 2 as const, label: '3. 3D PCA Ellipsoid' },
    { id: 3 as const, label: '4. 3D Swiss Roll Manifold' },
    { id: 4 as const, label: '5. 3D k-Means Centroids' },
  ];

  return (
    <div className="rounded-2xl bg-[#171717] text-[#F3F0E8] border-2 border-[#171717] editorial-shadow p-5 sm:p-6 space-y-5">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-4 border-b border-white/15">
        <div>
          <p className="text-xs font-mono font-semibold uppercase tracking-wider text-[#B8C8B0]">
            Interactive Three.js Spatial Laboratories (5 Scenes)
          </p>
          <h3 className="font-display text-2xl sm:text-3xl font-extrabold uppercase text-white mt-0.5">
            Orbit, Zoom &amp; Manipulate 3D ML Geometry
          </h3>
        </div>
        <div className="flex flex-wrap gap-1.5">
          {scenes.map((sc) => (
            <button
              key={sc.id}
              type="button"
              onClick={() => setActiveScene(sc.id)}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold border transition-colors cursor-pointer ${
                activeScene === sc.id
                  ? 'bg-[#315CFF] text-white border-[#315CFF]'
                  : 'bg-[#242321] text-[#D8D3C8] border-white/15 hover:text-white'
              }`}
            >
              {sc.label}
            </button>
          ))}
        </div>
      </div>

      {/* Scene 1: 3D Linear Regression Plane */}
      {activeScene === 0 && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
          <div className="lg:col-span-8">
            <ThreeCanvas
              heightClass="h-[360px]"
              cameraPosition={[5.2, 4.0, 5.8]}
              testId="three-viz-regression"
              fallbackLabel="3D Multiple Linear Regression Hyperplane"
              deps={[slopeX, slopeZ]}
              onInitScene={({ scene }) => {
                scene.add(new THREE.GridHelper(6, 12, 0x334155, 0x1e293b));
                const axes = new THREE.AxesHelper(3.2);
                scene.add(axes);

                // Fitted Plane Mesh
                const planeGeo = new THREE.PlaneGeometry(5, 5, 16, 16);
                const pos = planeGeo.attributes.position;
                for (let i = 0; i < pos.count; i++) {
                  const gx = pos.getX(i);
                  const gz = pos.getY(i);
                  const gy = slopeX * gx + slopeZ * gz;
                  pos.setXYZ(i, gx, gy, -gz);
                }
                planeGeo.computeVertexNormals();
                const planeMat = new THREE.MeshPhysicalMaterial({
                  color: 0x3b82f6,
                  transparent: true,
                  opacity: 0.48,
                  side: THREE.DoubleSide,
                  roughness: 0.3,
                  metalness: 0.2,
                });
                scene.add(new THREE.Mesh(planeGeo, planeMat));

                // Sample points + residual vertical lines
                const sphGeo = new THREE.SphereGeometry(0.11, 16, 16);
                const sphMat = new THREE.MeshStandardMaterial({ color: 0xfbbf24, roughness: 0.25 });
                for (let i = 0; i < 18; i++) {
                  const px = ((i % 6) - 2.5) * 0.85;
                  const pz = (Math.floor(i / 6) - 1) * 1.4;
                  const pyTrue = slopeX * px + slopeZ * (-pz) + Math.sin(i * 1.7) * 0.75;
                  const pyHat = slopeX * px + slopeZ * (-pz);
                  const sphere = new THREE.Mesh(sphGeo, sphMat);
                  sphere.position.set(px, pyTrue, pz);
                  scene.add(sphere);

                  const lineGeo = new THREE.BufferGeometry().setFromPoints([
                    new THREE.Vector3(px, pyTrue, pz),
                    new THREE.Vector3(px, pyHat, pz),
                  ]);
                  scene.add(
                    new THREE.Line(lineGeo, new THREE.LineBasicMaterial({ color: 0xf43f5e }))
                  );
                }
              }}
            />
          </div>
          <div className="lg:col-span-4 space-y-4 text-xs">
            <h4 className="font-bold text-white text-sm">Multiple Regression Plane ŷ = w₁x₁ + w₂x₂</h4>
            <p className="text-[#9BA6B2]">
              Red vertical drop lines visualize Euclidean residuals (y − ŷ) minimized across the fitted hyperplane.
            </p>
            <div>
              <label className="flex justify-between text-[#D7E2EA] mb-1">
                <span>Slope w₁</span>
                <span className="font-mono">{slopeX.toFixed(2)}</span>
              </label>
              <input type="range" min={-1} max={1} step={0.05} value={slopeX} onChange={(e) => setSlopeX(Number(e.target.value))} className="w-full accent-blue-400" />
            </div>
            <div>
              <label className="flex justify-between text-[#D7E2EA] mb-1">
                <span>Slope w₂</span>
                <span className="font-mono">{slopeZ.toFixed(2)}</span>
              </label>
              <input type="range" min={-1} max={1} step={0.05} value={slopeZ} onChange={(e) => setSlopeZ(Number(e.target.value))} className="w-full accent-blue-400" />
            </div>
          </div>
        </div>
      )}

      {/* Scene 2: 3D SVM Decision Hyperplane & Margin Slabs */}
      {activeScene === 1 && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
          <div className="lg:col-span-8">
            <ThreeCanvas
              heightClass="h-[360px]"
              cameraPosition={[5.0, 3.4, 5.6]}
              testId="three-viz-svm"
              fallbackLabel="3D SVM Hyperplane and Margin Slabs"
              deps={[svmMarginWidth]}
              onInitScene={({ scene }) => {
                scene.add(new THREE.GridHelper(6, 12, 0x334155, 0x1e293b));
                const hpGeo = new THREE.PlaneGeometry(4.8, 4.8);
                const hp = new THREE.Mesh(
                  hpGeo,
                  new THREE.MeshPhysicalMaterial({ color: 0x10b981, transparent: true, opacity: 0.5, side: THREE.DoubleSide })
                );
                hp.rotation.x = Math.PI / 2 - 0.35;
                scene.add(hp);

                [-svmMarginWidth, svmMarginWidth].forEach((offset) => {
                  const slab = new THREE.Mesh(
                    hpGeo,
                    new THREE.MeshBasicMaterial({ color: 0xbbccd7, wireframe: true, transparent: true, opacity: 0.35 })
                  );
                  slab.rotation.x = Math.PI / 2 - 0.35;
                  slab.position.y = offset;
                  scene.add(slab);
                });

                const sphGeo = new THREE.SphereGeometry(0.13, 16, 16);
                for (let i = 0; i < 20; i++) {
                  const cls = i < 10 ? 1 : -1;
                  const x = ((i % 5) - 2) * 0.9;
                  const z = (Math.floor((i % 10) / 5) - 0.5) * 2.2;
                  const y = cls * (svmMarginWidth + 0.35 + (i % 3) * 0.35) + z * 0.36;
                  const pt = new THREE.Mesh(
                    sphGeo,
                    new THREE.MeshStandardMaterial({ color: cls === 1 ? 0x3b82f6 : 0xf59e0b, roughness: 0.3 })
                  );
                  pt.position.set(x, y, z);
                  scene.add(pt);
                }
              }}
            />
          </div>
          <div className="lg:col-span-4 space-y-4 text-xs">
            <h4 className="font-bold text-white text-sm">3D Separating Hyperplane & Margin Street</h4>
            <p className="text-[#9BA6B2]">
              The emerald plane sits equidistant between the +1 and -1 wireframe margin slabs separated by 2/||w||.
            </p>
            <div>
              <label className="flex justify-between text-[#D7E2EA] mb-1">
                <span>Half-Margin Width</span>
                <span className="font-mono">{svmMarginWidth.toFixed(2)}</span>
              </label>
              <input type="range" min={0.4} max={1.5} step={0.1} value={svmMarginWidth} onChange={(e) => setSvmMarginWidth(Number(e.target.value))} className="w-full accent-emerald-400" />
            </div>
          </div>
        </div>
      )}

      {/* Scene 3: 3D PCA Ellipsoid & Principal Axes */}
      {activeScene === 2 && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
          <div className="lg:col-span-8">
            <ThreeCanvas
              heightClass="h-[360px]"
              cameraPosition={[4.6, 3.2, 5.2]}
              testId="three-viz-pca"
              fallbackLabel="3D PCA Covariance Ellipsoid"
              deps={[pcaVarianceRatio]}
              onInitScene={({ scene }) => {
                scene.add(new THREE.GridHelper(6, 12, 0x334155, 0x1e293b));
                const ellGeo = new THREE.SphereGeometry(1, 24, 18);
                ellGeo.scale(pcaVarianceRatio * 1.4, 0.75, 0.45);
                const ell = new THREE.Mesh(
                  ellGeo,
                  new THREE.MeshStandardMaterial({ color: 0x60a5fa, wireframe: true, transparent: true, opacity: 0.38 })
                );
                ell.rotation.z = 0.45;
                scene.add(ell);

                // Orthogonal principal arrows
                const pc1 = new THREE.ArrowHelper(new THREE.Vector3(Math.cos(0.45), Math.sin(0.45), 0), new THREE.Vector3(0, 0, 0), pcaVarianceRatio * 1.6, 0x10b981);
                const pc2 = new THREE.ArrowHelper(new THREE.Vector3(-Math.sin(0.45), Math.cos(0.45), 0), new THREE.Vector3(0, 0, 0), 1.1, 0xf59e0b);
                const pc3 = new THREE.ArrowHelper(new THREE.Vector3(0, 0, 1), new THREE.Vector3(0, 0, 0), 0.75, 0xf43f5e);
                scene.add(pc1, pc2, pc3);
              }}
            />
          </div>
          <div className="lg:col-span-4 space-y-4 text-xs">
            <h4 className="font-bold text-white text-sm">3D PCA Covariance Ellipsoid</h4>
            <p className="text-[#9BA6B2]">
              Orthogonal eigenvectors PC1 (emerald), PC2 (amber), and PC3 (crimson) trace descending variance magnitudes.
            </p>
            <div>
              <label className="flex justify-between text-[#D7E2EA] mb-1">
                <span>PC1 Elongation Ratio</span>
                <span className="font-mono">{pcaVarianceRatio.toFixed(2)}</span>
              </label>
              <input type="range" min={1.0} max={2.4} step={0.1} value={pcaVarianceRatio} onChange={(e) => setPcaVarianceRatio(Number(e.target.value))} className="w-full accent-blue-400" />
            </div>
          </div>
        </div>
      )}

      {/* Scene 4: 3D Swiss Roll Manifold */}
      {activeScene === 3 && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
          <div className="lg:col-span-8">
            <ThreeCanvas
              heightClass="h-[360px]"
              cameraPosition={[5.2, 3.6, 5.5]}
              testId="three-viz-swissroll"
              fallbackLabel="3D Swiss Roll Manifold"
              deps={[swissNoise]}
              onInitScene={({ scene }) => {
                scene.add(new THREE.GridHelper(6, 12, 0x334155, 0x1e293b));
                const pts = generateSwissRoll3D(180, swissNoise, 7);
                const sphGeo = new THREE.SphereGeometry(0.085, 10, 10);
                const colors = [0xf59e0b, 0x10b981, 0x3b82f6, 0xa855f7];
                pts.forEach((p) => {
                  const m = new THREE.Mesh(
                    sphGeo,
                    new THREE.MeshStandardMaterial({ color: colors[(p.label ?? 0) % 4], roughness: 0.35 })
                  );
                  m.position.set(p.x, p.y * 0.4, p.z);
                  scene.add(m);
                });
              }}
            />
          </div>
          <div className="lg:col-span-4 space-y-4 text-xs">
            <h4 className="font-bold text-white text-sm">3D Swiss Roll Intrinsic Surface</h4>
            <p className="text-[#9BA6B2]">
              Points lie on a 2D sheet rolled inside ℝ³. Orbit around to see why straight 3D Euclidean distances cut across spiral bands.
            </p>
            <div>
              <label className="flex justify-between text-[#D7E2EA] mb-1">
                <span>Manifold Noise σ</span>
                <span className="font-mono">{swissNoise.toFixed(2)}</span>
              </label>
              <input type="range" min={0.02} max={0.45} step={0.03} value={swissNoise} onChange={(e) => setSwissNoise(Number(e.target.value))} className="w-full accent-purple-400" />
            </div>
          </div>
        </div>
      )}

      {/* Scene 5: 3D k-Means Clustering */}
      {activeScene === 4 && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
          <div className="lg:col-span-8">
            <ThreeCanvas
              heightClass="h-[360px]"
              cameraPosition={[5.2, 3.8, 5.4]}
              testId="three-viz-kmeans"
              fallbackLabel="3D k-Means Centroid Clustering"
              deps={[kmClusters3D]}
              onInitScene={({ scene }) => {
                scene.add(new THREE.GridHelper(6, 12, 0x334155, 0x1e293b));
                const centers = [
                  [1.4, 1.2, 1.0],
                  [-1.5, 0.8, -1.2],
                  [0.4, -1.1, 1.5],
                  [-1.2, -1.0, 1.1],
                ].slice(0, kmClusters3D);
                const colors = [0x3b82f6, 0x10b981, 0xf59e0b, 0xec4899];
                const ptGeo = new THREE.SphereGeometry(0.08, 12, 12);
                const centGeo = new THREE.SphereGeometry(0.22, 20, 20);

                centers.forEach((c, idx) => {
                  const centMesh = new THREE.Mesh(
                    centGeo,
                    new THREE.MeshPhysicalMaterial({ color: colors[idx], metalness: 0.7, roughness: 0.2, clearcoat: 1 })
                  );
                  centMesh.position.set(c[0], c[1], c[2]);
                  scene.add(centMesh);

                  for (let j = 0; j < 9; j++) {
                    const px = c[0] + Math.sin(j * 2.1 + idx) * 0.55;
                    const py = c[1] + Math.cos(j * 1.5 + idx) * 0.5;
                    const pz = c[2] + Math.sin(j * 3.1 - idx) * 0.55;
                    const pMesh = new THREE.Mesh(
                      ptGeo,
                      new THREE.MeshStandardMaterial({ color: colors[idx], roughness: 0.4 })
                    );
                    pMesh.position.set(px, py, pz);
                    scene.add(pMesh);

                    const lineGeo = new THREE.BufferGeometry().setFromPoints([
                      new THREE.Vector3(c[0], c[1], c[2]),
                      new THREE.Vector3(px, py, pz),
                    ]);
                    scene.add(new THREE.Line(lineGeo, new THREE.LineBasicMaterial({ color: colors[idx], transparent: true, opacity: 0.35 })));
                  }
                });
              }}
            />
          </div>
          <div className="lg:col-span-4 space-y-4 text-xs">
            <h4 className="font-bold text-white text-sm">3D k-Means Centroid Partition</h4>
            <p className="text-[#9BA6B2]">
              Metallic centroids anchor Voronoi neighborhoods across 3D feature coordinates, minimizing Euclidean inertia.
            </p>
            <div>
              <label className="flex justify-between text-[#D7E2EA] mb-1">
                <span>Cluster Count k</span>
                <span className="font-mono">k = {kmClusters3D}</span>
              </label>
              <input type="range" min={2} max={4} step={1} value={kmClusters3D} onChange={(e) => setKmClusters3D(Number(e.target.value))} className="w-full accent-blue-400" />
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
