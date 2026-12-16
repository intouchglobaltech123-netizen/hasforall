import * as THREE from "three";
import data from "./data/stairs.json";

/**
 * The 2026 programme as a spiral staircase of 52 books, drawn live. The models,
 * cloth and soft daylight (with the shade the books cast on each other) were
 * made in Blender; every book sits in the same surroundings, so one baked light
 * map serves them all. The sun and its shadows are drawn live.
 */
const BOOKS = 52;
const TURN = Math.PI / 6;
const RADIUS = 1.25;
const RISE = 0.27;
const THICK = 0.25;
const SKY = new THREE.Color("#e4ecfa");
const SKY_POWER = 0.85;

export type StairBook = { title: string; colour: string };
export type YearStairs = {
  /** Draws the stairs with the cap at this book; 0 is the first week. */
  draw(week: number): void;
  resize(side: number): void;
  dispose(): void;
};

type Packed = { scale: number; width: number; vertices: string; index: string };

const bytes = (text: string) => Uint8Array.from(atob(text), (letter) => letter.charCodeAt(0)).buffer;

/** Columns: position 3, normal 3, then `extra` named columns. */
function unpack(packed: Packed, extra: [name: string, size: number][] = []) {
  const buffer = new THREE.InterleavedBuffer(new Int16Array(bytes(packed.vertices)), packed.width);
  const geometry = new THREE.BufferGeometry();
  let offset = 0;
  for (const [name, size] of [["position", 3], ["normal", 3], ...extra] as [string, number][]) {
    geometry.setAttribute(name, new THREE.InterleavedBufferAttribute(buffer, size, offset, true));
    offset += size;
  }
  geometry.setIndex(new THREE.BufferAttribute(new Uint16Array(bytes(packed.index)), 1));
  return geometry;
}

async function picture(source: string, colour = false) {
  const image = new Image();
  image.src = source;
  await image.decode();
  const texture = new THREE.Texture(image);
  texture.flipY = false;
  texture.anisotropy = 8;
  if (colour) texture.colorSpace = THREE.SRGBColorSpace;
  texture.needsUpdate = true;
  return texture;
}

const COLUMNS = 2;
const ROWS = BOOKS / COLUMNS;
const LABEL = { width: 1024, height: 150 };

/** Every title on one sheet, in white on black; the shader turns white into foil. */
async function titleSheet(books: StairBook[]) {
  const family = '"Mona Sans Variable", system-ui, sans-serif';
  await document.fonts.load(`700 60px ${family}`).catch(() => []);
  const sheet = document.createElement("canvas");
  sheet.width = LABEL.width * COLUMNS;
  sheet.height = LABEL.height * ROWS;
  const pen = sheet.getContext("2d")!;
  pen.fillStyle = "#000";
  pen.fillRect(0, 0, sheet.width, sheet.height);
  pen.fillStyle = "#fff";
  pen.textBaseline = "middle";
  books.forEach(({ title }, index) => {
    const left = (index % COLUMNS) * LABEL.width;
    const top = Math.floor(index / COLUMNS) * LABEL.height;
    for (const x of [55, 64, 960, 969]) pen.fillRect(left + x, top + 9, 3.5, LABEL.height - 18);
    pen.textAlign = "right";
    pen.font = `700 34px ${family}`;
    pen.fillText("HAS", left + 948, top + 77);
    pen.textAlign = "center";
    const room = 760;
    const fit = (text: string) => {
      pen.font = `700 64px ${family}`;
      return Math.min(64, (64 * room) / pen.measureText(text).width);
    };
    const words = title.split(" ");
    let lines = [title];
    if (fit(title) < 46 && words.length > 1) {
      const splits = words.slice(1).map((_, at) => [words.slice(0, at + 1).join(" "), words.slice(at + 1).join(" ")]);
      const widest = (pair: string[]) => Math.max(...pair.map((line) => line.length));
      lines = splits.reduce((best, pair) => (widest(pair) < widest(best) ? pair : best));
    }
    const size = Math.min(lines.length > 1 ? 42 : 64, ...lines.map(fit));
    pen.font = `700 ${size}px ${family}`;
    lines.forEach((line, at) => pen.fillText(line, left + 470, top + 78 + (at - (lines.length - 1) / 2) * size * 1.08));
  });
  const texture = new THREE.CanvasTexture(sheet);
  texture.format = THREE.RedFormat;
  texture.anisotropy = 8;
  return texture;
}

/** The film look of the rendered pictures: AgX with raised contrast. */
const FILM = /* glsl */ `
vec3 CustomToneMapping( vec3 color ) {
  const mat3 inset = mat3( 0.856627153315983, 0.137318972929847, 0.11189821299995, 0.0951212405381588, 0.761241990602591, 0.0767994186031903, 0.0482516061458583, 0.101439036467562, 0.811302368396859 );
  const mat3 outset = mat3( 1.1271005818144368, -0.1413297634984383, -0.14132976349843826, -0.11060664309660323, 1.157823702216272, -0.11060664309660294, -0.016493938717834573, -0.016493938717834257, 1.2519364065950405 );
  color = LINEAR_SRGB_TO_LINEAR_REC2020 * color * toneMappingExposure;
  color = inset * color;
  color = clamp( ( log2( max( color, 1e-10 ) ) + 12.47393 ) / 16.5, 0.0, 1.0 );
  color = agxDefaultContrastApprox( color );
  color = pow( max( color, 0.0 ), vec3( FILM_POWER ) );
  float grey = dot( color, vec3( 0.2126, 0.7152, 0.0722 ) );
  color = grey + ( color - grey ) * FILM_COLOUR;
  color = outset * color;
  color = pow( max( color, 0.0 ), vec3( 2.2 ) );
  return clamp( LINEAR_REC2020_TO_LINEAR_SRGB * color, 0.0, 1.0 );
}`;
const PLAIN = "vec3 CustomToneMapping( vec3 color ) { return color; }";

type Patch = { vertexHead?: string; vertexBody?: string; fragmentHead: string; surface?: string; light: string };

/** A matt material lit by the baked sky light instead of a made-up ambient light. */
function material(uniforms: Record<string, THREE.IUniform>, patch: Patch) {
  const made = new THREE.MeshStandardMaterial({ roughness: 0.82 });
  made.onBeforeCompile = (shader) => {
    Object.assign(shader.uniforms, uniforms, { sky: { value: SKY.clone().multiplyScalar(SKY_POWER * Math.PI) } });
    shader.vertexShader = shader.vertexShader
      .replace("#include <common>", `#include <common>\n${patch.vertexHead ?? ""}`)
      .replace("#include <begin_vertex>", `#include <begin_vertex>\n${patch.vertexBody ?? ""}`);
    shader.fragmentShader = shader.fragmentShader
      .replace("#include <common>", `#include <common>\nuniform vec3 sky;\n${patch.fragmentHead}`)
      .replace("#include <map_fragment>", patch.surface ?? "")
      // Open sky, plus the coloured light that neighbouring books pass on in the shade.
      .replace("#include <lights_fragment_maps>", `#include <lights_fragment_maps>\nfloat open = ${patch.light};\nirradiance += sky * open + 0.9 * diffuseColor.rgb * ( 1.0 - open );`);
  };
  // Each material has its own shader text.
  made.customProgramCacheKey = () => patch.light + (patch.surface ?? "");
  return made;
}

const easeInOut = (value: number) => {
  const x = Math.min(1, Math.max(0, value));
  return x * x * (3 - 2 * x);
};

export async function createYearStairs(canvas: HTMLCanvasElement, books: StairBook[]): Promise<YearStairs> {
  const [colour, light, topLight, baseLight, titles] = await Promise.all([
    picture(data.colour, true),
    picture(data.light),
    picture(data.topLight),
    picture(data.baseLight),
    titleSheet(books),
  ]);

  THREE.ShaderChunk.tonemapping_pars_fragment = THREE.ShaderChunk.tonemapping_pars_fragment.replace(
    PLAIN,
    FILM.replace("FILM_POWER", "1.70").replace("FILM_COLOUR", "1.07"),
  );
  const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true, powerPreference: "high-performance" });
  renderer.toneMapping = THREE.CustomToneMapping;
  renderer.toneMappingExposure = 3.2;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFShadowMap;

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(32, 1, 1, 40);
  const distance = 10.2;
  const height = 0.36;
  camera.position.set(0, distance * Math.sin(height), distance * Math.cos(height));
  camera.lookAt(0, 0, 0);

  const sun = new THREE.DirectionalLight(new THREE.Color().setRGB(1, 0.95, 0.88), 3.6);
  sun.position.set(-0.5, 0.75, 0.55).multiplyScalar(12);
  sun.castShadow = true;
  sun.shadow.mapSize.set(2048, 2048);
  sun.shadow.radius = 5;
  sun.shadow.bias = -0.0004;
  sun.shadow.normalBias = 0.02;
  Object.assign(sun.shadow.camera, { left: -4.6, right: 4.6, top: 5.2, bottom: -5.2, near: 1, far: 26 });
  scene.add(sun);

  // Blender's axes: z is up.
  const world = new THREE.Group();
  world.rotation.x = -Math.PI / 2;
  const tower = new THREE.Group();
  world.add(tower);
  scene.add(world);

  const bookShape = unpack(data.book, [["bakeUv", 2], ["spineUv", 2], ["tint", 1]]);
  const paint = new Float32Array(BOOKS * 3);
  const foil = new Float32Array(BOOKS * 4);
  const place = new Float32Array(BOOKS * 3);
  const dark = new THREE.Color("#231a12");
  const gold = new THREE.Color("#ffdf8e");
  books.forEach((book, index) => {
    const cover = new THREE.Color(book.colour);
    const bright = cover.r + cover.g + cover.b > 0.82;
    if (index % 2) cover.setStyle(book.colour).convertLinearToSRGB().multiplyScalar(0.9).convertSRGBToLinear();
    cover.toArray(paint, index * 3);
    (bright ? dark : gold).toArray(foil, index * 4);
    foil[index * 4 + 3] = bright ? 0 : 0.35;
    place.set([(index % COLUMNS) / COLUMNS, 1 - (Math.floor(index / COLUMNS) + 1) / ROWS, index === BOOKS - 1 ? 1 : 0], index * 3);
  });
  bookShape.setAttribute("paint", new THREE.InstancedBufferAttribute(paint, 3));
  bookShape.setAttribute("foil", new THREE.InstancedBufferAttribute(foil, 4));
  bookShape.setAttribute("place", new THREE.InstancedBufferAttribute(place, 3));
  const bookMaterial = material(
    { colourMap: { value: colour }, midLight: { value: light }, topLight: { value: topLight }, titles: { value: titles } },
    {
      vertexHead: `attribute vec2 bakeUv; attribute vec2 spineUv; attribute float tint; attribute vec3 paint; attribute vec4 foil; attribute vec3 place;
        varying vec2 vBake; varying vec2 vSpine; varying float vTint; varying vec3 vPaint; varying vec4 vFoil; varying vec3 vPlace;`,
      vertexBody: "vBake = vec2( bakeUv.x, 1.0 - bakeUv.y ); vSpine = spineUv; vTint = tint; vPaint = paint; vFoil = foil; vPlace = place;",
      fragmentHead: `uniform sampler2D colourMap; uniform sampler2D midLight; uniform sampler2D topLight; uniform sampler2D titles;
        varying vec2 vBake; varying vec2 vSpine; varying float vTint; varying vec3 vPaint; varying vec4 vFoil; varying vec3 vPlace;`,
      surface: `
        vec3 surface = texture2D( colourMap, vBake ).rgb;
        diffuseColor.rgb = mix( surface, surface / 0.8 * vPaint, vTint );
        vec2 label = vPlace.xy + vSpine * vec2( ${(1 / COLUMNS).toFixed(4)}, ${(1 / ROWS).toFixed(6)} );
        float ink = texture2D( titles, label ).r * step( 0.0, vSpine.x ) * step( 0.0, vSpine.y ) * step( vSpine.x, 1.0 ) * step( vSpine.y, 1.0 );
        diffuseColor.rgb = mix( diffuseColor.rgb, vFoil.rgb, ink );`,
      light: "pow( mix( texture2D( midLight, vBake ).r, texture2D( topLight, vBake ).r, vPlace.z ), 2.0 )",
    },
  );
  const stairs = new THREE.InstancedMesh(bookShape, bookMaterial, BOOKS);
  const matrix = new THREE.Matrix4();
  const size = new THREE.Vector3().setScalar(data.book.scale);
  for (let index = 0; index < BOOKS; index++) {
    const angle = index * TURN;
    matrix.makeRotationZ(angle).scale(size);
    matrix.setPosition(Math.sin(angle) * RADIUS, -Math.cos(angle) * RADIUS, index * RISE);
    stairs.setMatrixAt(index, matrix);
  }
  stairs.castShadow = stairs.receiveShadow = true;
  stairs.frustumCulled = false;
  tower.add(stairs);

  const cap = new THREE.Group();
  const capMesh = new THREE.Mesh(
    unpack(data.cap, [["part", 1], ["shade", 1]]),
    material(
      {},
      {
        vertexHead: "attribute float part; attribute float shade; varying float vPart; varying float vShade;",
        vertexBody: "vPart = part * 2.0; vShade = shade;",
        fragmentHead: "varying float vPart; varying float vShade;",
        surface:
          "diffuseColor.rgb = vPart < 0.5 ? vec3( 0.0075, 0.0092, 0.0165 ) : vPart < 1.5 ? vec3( 0.694, 0.352, 0.0144 ) : vec3( 0.392, 0.0319, 0.0137 );",
        light: "vShade",
      },
    ),
  );
  capMesh.scale.setScalar(data.cap.scale);
  capMesh.castShadow = capMesh.receiveShadow = true;
  capMesh.frustumCulled = false;
  cap.scale.setScalar(0.46);
  cap.add(capMesh);
  tower.add(cap);

  const base = new THREE.Mesh(
    unpack(data.base),
    material(
      { baseLight: { value: baseLight } },
      {
        vertexHead: "varying vec3 vSpot;",
        vertexBody: `vSpot = position * ${data.base.scale.toFixed(5)};`,
        fragmentHead: "uniform sampler2D baseLight; varying vec3 vSpot;",
        light: "vSpot.z > -0.06 ? pow( texture2D( baseLight, vec2( vSpot.x, -vSpot.y ) / 6.0 + 0.5 ).r, 2.0 ) : 0.75",
      },
    ),
  );
  base.scale.setScalar(data.base.scale);
  base.castShadow = base.receiveShadow = true;
  tower.add(base);

  return {
    draw(week) {
      const step = Math.floor(week);
      const part = week - step;
      const angle = week * TURN;
      // The cap hops to the next book, and the tower sinks and turns to keep it in view.
      const lift = (step + easeInOut(part * 1.6)) * RISE + THICK + 0.05 + Math.sin(Math.PI * part) * 0.3;
      cap.position.set(Math.sin(angle) * 1.42, -Math.cos(angle) * 1.42, lift);
      cap.rotation.z = angle - 0.75;
      tower.rotation.z = -angle - 0.2;
      tower.position.z = -(week * RISE + 0.35);
      base.visible = week < 12;
      renderer.render(scene, camera);
    },
    resize(side) {
      renderer.setSize(side, side, false);
    },
    dispose() {
      for (const mesh of [stairs, capMesh, base]) {
        mesh.geometry.dispose();
        mesh.material.dispose();
      }
      for (const texture of [colour, light, topLight, baseLight, titles]) texture.dispose();
      sun.shadow.dispose();
      renderer.dispose();
    },
  };
}
