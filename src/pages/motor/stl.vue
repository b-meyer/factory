<template>
  <div class="flex min-h-full w-full flex-col gap-20 p-20">
    <div class="card relative flex flex-auto gap-20">
      <div class="flex max-w-300 flex-auto flex-col gap-30 p-40">
        <div class="flex flex-col gap-10">
          <div class="flex items-center justify-between">
            <h2 class="text-xl font-bold text-gray-900 sm:truncate sm:text-2xl">Shared</h2>
            <i class="bi-caret-down-fill" />
          </div>
          <div class="flex flex-col gap-10">
            <div class="flex items-center justify-between gap-10">
              <label>Gear:</label>
              <div class="w-75">
                <select
                  v-model="Shared.Gear"
                  class="border-input h-32 w-full rounded px-10"
                  @change="GearChange"
                >
                  <option v-for="gear in Shared.Gears" :key="gear" :value="gear" v-text="gear" />
                </select>
              </div>
            </div>
            <div class="flex items-center justify-between gap-10">
              <label>PA:</label>
              <div class="w-75">
                <input
                  v-model="Shared.PA_Deg"
                  type="number"
                  min="0"
                  max="45"
                  class="border-input h-32 w-full rounded px-10"
                  @input="Init"
                />
              </div>
            </div>
            <div class="flex items-center justify-between gap-10">
              <label>Depth:</label>
              <div class="w-75">
                <input
                  v-model="Shared.Depth"
                  type="number"
                  min="0"
                  class="border-input h-32 w-full rounded px-10"
                  @input="Init"
                />
              </div>
            </div>
          </div>
          <div class="flex items-center justify-between">
            <h2 class="text-xl font-bold text-gray-900 sm:truncate sm:text-2xl">Gear M</h2>
            <i class="bi-caret-down-fill" />
          </div>
          <div class="flex flex-col gap-10">
            <div class="flex items-center justify-between gap-10">
              <label>N:</label>
              <div class="w-75" v-text="GearM.Ratio * Gear1.N" />
            </div>
            <div class="flex items-center justify-between gap-10">
              <label>R:</label>
              <div class="w-75" v-text="GearM.Ratio * Gear1.R" />
            </div>
            <div class="flex items-center justify-between gap-10">
              <label>Ratio:</label>
              <div class="w-75">
                <input
                  v-model="GearM.Ratio"
                  type="number"
                  min="1"
                  class="border-input h-32 w-full rounded px-10"
                  @input="Init"
                />
              </div>
            </div>
          </div>
          <div class="flex items-center justify-between">
            <h2 class="text-xl font-bold text-gray-900 sm:truncate sm:text-2xl">Gear 1</h2>
            <i class="bi-caret-down-fill" />
          </div>
          <div class="flex flex-col gap-10">
            <div class="flex items-center justify-between gap-10">
              <label>N:</label>
              <div class="w-75">
                <input
                  v-model="Gear1.N"
                  type="number"
                  min="0"
                  class="border-input h-32 w-full rounded px-10"
                  @input="Init"
                />
              </div>
            </div>
            <div class="flex items-center justify-between gap-10">
              <label>R:</label>
              <div class="w-75">
                <input
                  v-model="Gear1.R"
                  type="number"
                  min="0"
                  class="border-input h-32 w-full rounded px-10"
                  @input="Init"
                />
              </div>
            </div>
          </div>
          <div class="flex items-center justify-between">
            <h2 class="text-xl font-bold text-gray-900 sm:truncate sm:text-2xl">Gear 2</h2>
            <i class="bi-caret-down-fill" />
          </div>
          <div class="flex flex-col gap-10">
            <div class="flex items-center justify-between gap-10">
              <label>RBN:</label>
              <div class="w-75">
                <input
                  v-model="Gear2.RBN"
                  type="number"
                  min="6"
                  step="2"
                  class="border-input h-32 w-full rounded px-10"
                  @input="Init"
                />
              </div>
            </div>
            <div class="flex items-center justify-between gap-10">
              <label>RSB:</label>
              <div class="w-75">
                <input
                  v-model="Gear2.RSN"
                  type="number"
                  min="4"
                  step="2"
                  class="border-input h-32 w-full rounded px-10"
                  @input="Init"
                />
              </div>
            </div>
            <div class="flex items-center justify-between gap-10">
              <label>Dist:</label>
              <div class="w-75">
                <input
                  v-model="Gear2.Dist"
                  type="number"
                  class="border-input h-32 w-full rounded px-10"
                  @input="Init"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
      <div id="viewport" class="flex flex-auto" />
      <button
        class="btn-green absolute top-15 right-15 flex h-30 items-center gap-5 px-10"
        @click="Export"
      >
        Export
      </button>
      <!-- Pitch diameter info panel: D+ = outer (addendum) diameter, D = pitch diameter, D- = root (dedendum) diameter -->
      <div class="absolute right-15 bottom-15">
        <div v-if="Shared.Gear == '0'" class="flex flex-col gap-5">
          <div class="flex gap-5">
            <div class="w-100">0 Pitch D+</div>
            <div v-text="((Gear1.R / 2 + GearA) * 2).toFixed(2)" />
          </div>
          <div class="flex gap-5">
            <div class="w-100">0 Pitch D</div>
            <div v-text="((Gear1.R / 2) * 2).toFixed(2)" />
          </div>
          <div class="flex gap-5">
            <div class="w-100">0 Pitch D-</div>
            <div v-text="((Gear1.R / 2 - GearA) * 2).toFixed(2)" />
          </div>
        </div>
        <div v-else-if="Shared.Gear == '1'" class="flex flex-col gap-5">
          <div class="flex gap-5">
            <div class="w-100">1 Pitch D+</div>
            <div v-text="((Gear1.R + GearA) * 2).toFixed(2)" />
          </div>
          <div class="flex gap-5">
            <div class="w-100">1 Pitch D</div>
            <div v-text="(Gear1.R * 2).toFixed(2)" />
          </div>
          <div class="flex gap-5">
            <div class="w-100">1 Pitch D-</div>
            <div v-text="((Gear1.R - GearA) * 2).toFixed(2)" />
          </div>
        </div>
        <div v-else-if="Shared.Gear == 'M'" class="flex flex-col gap-5">
          <div class="flex gap-5">
            <div class="w-100">M Pitch D+</div>
            <div v-text="((Gear1.R * GearM.Ratio + GearA) * 2).toFixed(2)" />
          </div>
          <div class="flex gap-5">
            <div class="w-100">M Pitch D</div>
            <div v-text="(Gear1.R * GearM.Ratio * 2).toFixed(2)" />
          </div>
          <div class="flex gap-5">
            <div class="w-100">M Pitch D-</div>
            <div v-text="((Gear1.R * GearM.Ratio - GearA) * 2).toFixed(2)" />
          </div>
        </div>
        <div v-else-if="Shared.Gear == '2D'" class="flex flex-col gap-5">
          <div class="flex gap-5">
            <div class="w-100">DBR Pitch D+</div>
            <div v-text="((TGearInfo.DBR + TGearInfo.A) * 2).toFixed(2)" />
          </div>
          <div class="flex gap-5">
            <div class="w-100">DBR Pitch D</div>
            <div v-text="(TGearInfo.DBR * 2).toFixed(2)" />
          </div>
          <div class="flex gap-5">
            <div class="w-100">DBR Pitch D-</div>
            <div v-text="((TGearInfo.DBR - TGearInfo.A) * 2).toFixed(2)" />
          </div>
          <div class="flex gap-5">
            <div class="w-100">DSR Pitch D+</div>
            <div v-text="((TGearInfo.DSR + TGearInfo.A) * 2).toFixed(2)" />
          </div>
          <div class="flex gap-5">
            <div class="w-100">DSR Pitch D</div>
            <div v-text="(TGearInfo.DSR * 2).toFixed(2)" />
          </div>
          <div class="flex gap-5">
            <div class="w-100">DSR Pitch D-</div>
            <div v-text="((TGearInfo.DSR - TGearInfo.A) * 2).toFixed(2)" />
          </div>
        </div>
        <div v-else-if="Shared.Gear == '2R'" class="flex flex-col gap-5">
          <div class="flex gap-5">
            <div class="w-100">RBR Pitch D+</div>
            <div v-text="((TGearInfo.RBR + TGearInfo.A) * 2).toFixed(2)" />
          </div>
          <div class="flex gap-5">
            <div class="w-100">RBR Pitch D</div>
            <div v-text="(TGearInfo.RBR * 2).toFixed(2)" />
          </div>
          <div class="flex gap-5">
            <div class="w-100">RBR Pitch D-</div>
            <div v-text="((TGearInfo.RBR - TGearInfo.A) * 2).toFixed(2)" />
          </div>
          <div class="flex gap-5">
            <div class="w-100">RSR Pitch D+</div>
            <div v-text="((TGearInfo.RSR + TGearInfo.A) * 2).toFixed(2)" />
          </div>
          <div class="flex gap-5">
            <div class="w-100">RSR Pitch D</div>
            <div v-text="(TGearInfo.RSR * 2).toFixed(2)" />
          </div>
          <div class="flex gap-5">
            <div class="w-100">RSR Pitch D-</div>
            <div v-text="((TGearInfo.RSR - TGearInfo.A) * 2).toFixed(2)" />
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useHead } from '@unhead/vue';
import {
  ExtrudeGeometry,
  LineBasicMaterial,
  LineSegments,
  Mesh,
  MeshStandardMaterial,
  PerspectiveCamera,
  Scene,
  Shape,
  Vector2,
  WebGLRenderer,
  WireframeGeometry,
} from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { STLExporter } from 'three/addons/exporters/STLExporter.js';
/// 3D Gear Viewer and STL Exporter
/// Converts 2D gear profiles (from GetGear/GetGearT) into extruded 3D geometry using Three.js.
/// Supports viewing all gear types from the motor assembly (M, 0, 1, 2D, 2R) and exporting as binary STL files.
/// Uses OrbitControls for interactive 3D rotation/zoom/pan.
import { computed, onMounted, onUnmounted, reactive } from 'vue';
import { GetGear, GetGearT, GetTranInfo } from '@/scripts/functions';
import { SITE } from '@/site';
/// Setup
useHead({
  title: `STL | ${SITE.name}`,
  meta: [{ name: 'description', content: '3D gear viewer and STL exporter.' }],
});
/// Data
let scene: Scene, camera: PerspectiveCamera, renderer: WebGLRenderer, orbit: OrbitControls;
// Shared parameters across all gear types
const Shared = reactive({
  PA_Deg: 25, // Pressure angle in degrees
  Depth: 15, // Extrusion depth (gear thickness)
  Gear: '1', // Currently selected gear type
  Gears: ['M', '0', '1', '2R', '2D'], // Available gear types for dropdown
});
// Main gear: multiplied version of Gear1
const GearM = reactive({
  Ratio: 8, // Tooth/radius multiplier (GearM has Ratio × Gear1 teeth)
});
// Base gear: direct parameters for the standard spur gear
const Gear1 = reactive({
  N: 18, // Tooth count
  R: 20, // Pitch radius (in model units, determines physical size for STL export)
});
// Compound gear parameters
const Gear2 = reactive({
  RBN: 16, // Receiver big tooth count
  RSN: 10, // Receiver small tooth count
  Dist: 0.75, // Distance multiplier (fraction of 2 × Gear1.R)
});

/// Computed
const GearA = computed(() => (2 * Gear1.R) / Gear1.N); // Addendum height
const TGearInfo = computed(() => GetTranInfo(Gear2.RBN, Gear2.RSN, 2 * Gear1.R * Gear2.Dist)); // Full compound gear parameters
// Generate 2D gear profile points based on selected gear type
const Points = computed(() => {
  switch (Shared.Gear) {
    case 'M':
      return GetGear(GearM.Ratio * Gear1.N, GearM.Ratio * Gear1.R, Shared.PA_Deg, 7); // Main gear (scaled up)
    case '0':
      return GetGear(Gear1.N / 2, Gear1.R / 2, Shared.PA_Deg, 12); // Half gear (driven gear 0)
    case '1':
      return GetGear(Gear1.N, Gear1.R, Shared.PA_Deg, 12); // Standard Gear1
    case '2D':
      return GetGearT(Gear2.RBN, Gear2.RSN, 2 * Gear1.R * Gear2.Dist, Shared.PA_Deg, true, 12); // Driver compound
    case '2R':
      return GetGearT(Gear2.RBN, Gear2.RSN, 2 * Gear1.R * Gear2.Dist, Shared.PA_Deg, false, 12); // Receiver compound
    default:
      return [];
  }
});
const Max = computed(() => Math.max(...Points.value.flat())); // Maximum extent (for camera positioning)
// Convert 2D profile to 3D extruded geometry
const geometry = computed(() => {
  const shape = new Shape(Points.value.map((x) => new Vector2(x[0], x[1])));
  const extruded = new ExtrudeGeometry(shape, {
    depth: Shared.Depth,
    bevelEnabled: false,
    steps: 1,
  });
  extruded.translate(0, 0, -Shared.Depth / 2); // Center extrusion on Z=0
  // Commented out: helical gear modification (rotates tooth profile along Z-axis for helical teeth)
  // const pos = geometry.getAttribute( 'position' );
  // const npos = geometry.getAttribute( 'normal' );
  // for( let i=0; i<pos.count; i++ ) {
  //     const x = pos.getX(i), y = pos.getY(i), z = pos.getZ(i); // get the position
  //     const nx = npos.getX(i), ny = npos.getY(i), nz = npos.getZ(i);	// get the normal vector
  //     const theta = 2 * Math.abs(z) / Shared.Depth * (Math.PI / 12) * (Shared.Depth / Max.value);
  //     const cos = Math.cos(theta), sin = Math.sin(theta);
  //     pos.setXYZ(i, x*cos-y*sin, x*sin+y*cos, z);
  //     npos.setXYZ(i, nx*cos-ny*sin, nx*sin+ny*cos, nz);
  // }
  // pos.needsUpdate = true;
  // npos.needsUpdate = true;
  return extruded;
});
/// Methods
// Reset camera and orbit when switching gear types
const GearChange = () => {
  orbit.reset();
  camera.position.z = Math.max(...Points.value.flat()) * 3; // Distance based on gear size
  Init();
};
// Rebuild the 3D scene with current gear geometry
const Init = () => {
  scene.clear();
  // Wireframe overlay: black edges for visibility
  const wireFrame = new WireframeGeometry(geometry.value);
  const lineMaterial = new LineBasicMaterial({ color: 0x000000 });
  const meshMaterial = new MeshStandardMaterial({ emissive: 0x999999 }); // Self-lit gray surface
  scene.add(new LineSegments(wireFrame, lineMaterial));
  scene.add(new Mesh(geometry.value, meshMaterial));
};
// Export current gear as a binary STL file for 3D printing
const Export = () => {
  const exporter = new STLExporter();
  const result = exporter.parse(new Mesh(geometry.value), { binary: true });
  const blob = new Blob([result], { type: 'text/plain' });
  // Create a temporary download link and trigger the download
  const link = document.createElement('a');
  link.style.display = 'none';
  document.body.appendChild(link);
  link.href = URL.createObjectURL(blob);
  link.download = `Gear${Shared.Gear}.stl`;
  link.click();
  link.remove();
};
/// Lifecycle
onMounted(async () => {
  const viewport = document.getElementById('viewport')!;
  // Initialize Three.js scene, camera, and renderer
  scene = new Scene();
  camera = new PerspectiveCamera(50, viewport.clientWidth / viewport.clientHeight, 0.1, 2000);
  renderer = new WebGLRenderer({ alpha: true, antialias: true }); // Transparent background
  renderer.setSize(viewport.clientWidth, viewport.clientHeight);
  renderer.setAnimationLoop(() => renderer.render(scene, camera)); // Continuous render for orbit controls
  orbit = new OrbitControls(camera, renderer.domElement); // Interactive rotation/zoom/pan
  viewport.appendChild(renderer.domElement);
  camera.position.z = Max.value * 3; // Initial camera distance based on gear size
  Init();
});
// Clean up Three.js resources to prevent memory leaks
onUnmounted(() => {
  orbit.dispose();
  renderer.dispose();
});
</script>
