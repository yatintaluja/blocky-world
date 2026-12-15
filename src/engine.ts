// Blocky World: a tiny voxel building game with no dependencies.
// Mine blocks, place blocks, craft, day and night, gentle kid-safe survival.

export type GameMode = 'creative' | 'survival';
export type WorldType = 'meadow' | 'snow' | 'desert' | 'island' | 'town';
export const WORLD_TYPES: { id: WorldType; name: string; emoji: string }[] = [
    { id: 'meadow', name: 'Meadow', emoji: '🌳' },
    { id: 'snow', name: 'Snow', emoji: '❄️' },
    { id: 'desert', name: 'Desert', emoji: '🏜️' },
    { id: 'island', name: 'Island', emoji: '🏝️' },
    { id: 'town', name: 'Town', emoji: '🏘️' },
];
export type GameHooks = {
    onInventory: (counts: number[], selected: number, tools: Tools, tool: ToolId) => void;
    onMode: (mode: GameMode) => void;
    onHint: (msg: string) => void;
    onHearts: (hearts: number) => void;
    onCraftToggle: () => void;
    onSaveCode: (code: string) => void;
    onDay: (dayFactor: number) => void;
    onBedNear: (near: boolean) => void;
};
export type GameHandle = {
    setMove: (x: number, z: number) => void;
    look: (dx: number, dy: number) => void;
    setJump: (down: boolean) => void;
    setDown: (down: boolean) => void;
    toggleFly: () => void;
    setMode: (mode: GameMode) => void;
    getMode: () => GameMode;
    setSensitivity: (v: number) => void;
    setInvertY: (on: boolean) => void;
    setAutoJump: (on: boolean) => void;
    setQuality: (q: 'sharp' | 'smooth') => void;
    setSound: (on: boolean) => void;
    setMine: (down: boolean) => void;
    mineOnce: () => void;
    placeOnce: () => void;
    select: (i: number) => void;
    craft: (recipe: number) => void;
    setTool: (t: ToolId) => void;
    cycleTool: () => void;
    getTool: () => ToolId;
    getTools: () => Tools;
    setTiltEnabled: (on: boolean) => void;
    setTilt: (yawOffset: number, pitchOffset: number) => void;
    sleep: () => void;
    isBedNear: () => boolean;
    saveCode: () => string;
    loadCode: (code: string) => boolean;
    setCharacter: (id: string) => void;
    getCharacter: () => string;
    newWorld: (type?: WorldType) => void;
    unlockAudio: () => void;
    isFlying: () => boolean;
    stop: () => void;
};

// Block ids
const AIR = 0, GRASS = 1, DIRT = 2, STONE = 3, LOG = 4, LEAVES = 5,
    PLANKS = 6, BRICK = 7, GLASS = 8, SAND = 9, LAMP = 10, WATER = 11, SNOW = 12,
    COAL = 14, IRON = 15, GOLD = 16, DIAMOND = 17, BED = 18;
// save codes written before the ores existed carry 11 inventory slots
const BW4_SLOTS = 11;

export const HOTBAR_META = [
    { id: GRASS, name: 'Grass', emoji: '🟩' },
    { id: DIRT, name: 'Dirt', emoji: '🟫' },
    { id: STONE, name: 'Stone', emoji: '⬜' },
    { id: LOG, name: 'Wood', emoji: '🪵' },
    { id: LEAVES, name: 'Leaves', emoji: '🌿' },
    { id: PLANKS, name: 'Planks', emoji: '🟧' },
    { id: BRICK, name: 'Brick', emoji: '🧱' },
    { id: GLASS, name: 'Glass', emoji: '🔲' },
    { id: SAND, name: 'Sand', emoji: '🟨' },
    { id: SNOW, name: 'Snow', emoji: '❄️' },
    { id: LAMP, name: 'Lamp', emoji: '💡' },
    { id: COAL, name: 'Coal', emoji: '⚫' },
    { id: IRON, name: 'Iron', emoji: '🔩' },
    { id: GOLD, name: 'Gold', emoji: '🟡' },
    { id: DIAMOND, name: 'Diamond', emoji: '💎' },
    { id: BED, name: 'Bed', emoji: '🛏️' },
];
export const ORE_NAMES: Record<number, string> = { [COAL]: 'Coal', [IRON]: 'Iron', [GOLD]: 'Gold', [DIAMOND]: 'Diamond' };
export const isOre = (b: number) => ORE_NAMES[b] !== undefined;

export type ToolId = 'hand' | 'axe' | 'pick';
export type Tools = { axe: boolean; pick: boolean };
export const TOOLS: { id: ToolId; name: string; emoji: string }[] = [
    { id: 'hand', name: 'Hand', emoji: '✋' },
    { id: 'axe', name: 'Axe', emoji: '🪓' },
    { id: 'pick', name: 'Pickaxe', emoji: '⛏️' },
];
export const blockName = (id: number) => {
    const m = HOTBAR_META.find(x => x.id === id);
    return m ? m.name : 'blocks';
};

export type Recipe = {
    key: string;
    inputs: { id: number; n: number }[];
    outName: string;
    outEmoji: string;
    outId?: number;
    outTool?: ToolId;
    n: number;
};
export const RECIPES: Recipe[] = [
    { key: 'planks', inputs: [{ id: LOG, n: 1 }], outName: '4 Planks', outEmoji: '🟧', outId: PLANKS, n: 4 },
    { key: 'glass', inputs: [{ id: SAND, n: 1 }], outName: 'Glass', outEmoji: '🔲', outId: GLASS, n: 1 },
    { key: 'brick', inputs: [{ id: STONE, n: 1 }], outName: 'Brick', outEmoji: '🧱', outId: BRICK, n: 1 },
    { key: 'lamp', inputs: [{ id: GLASS, n: 1 }], outName: 'Lamp', outEmoji: '💡', outId: LAMP, n: 1 },
    { key: 'axe', inputs: [{ id: STONE, n: 2 }], outName: 'Axe', outEmoji: '🪓', outTool: 'axe', n: 1 },
    { key: 'pick', inputs: [{ id: LOG, n: 2 }, { id: STONE, n: 1 }], outName: 'Ore pickaxe', outEmoji: '⛏️', outTool: 'pick', n: 1 },
    { key: 'bed', inputs: [{ id: LOG, n: 3 }], outName: 'Bed', outEmoji: '🛏️', outId: BED, n: 1 },
];
// friendly people: the player's pick, and the neighbours who live in Town
export type CharacterDef = {
    id: string; name: string;
    skin: [number, number, number]; shirt: [number, number, number];
    pants: [number, number, number]; hair: [number, number, number];
};
export const CHARACTERS: CharacterDef[] = [
    { id: 'ash', name: 'Ash', skin: [0.72, 0.52, 0.36], shirt: [0.25, 0.62, 0.35], pants: [0.25, 0.35, 0.65], hair: [0.25, 0.16, 0.10] },
    { id: 'ruby', name: 'Ruby', skin: [0.60, 0.42, 0.28], shirt: [0.85, 0.30, 0.32], pants: [0.32, 0.30, 0.38], hair: [0.12, 0.08, 0.06] },
    { id: 'sunny', name: 'Sunny', skin: [0.92, 0.76, 0.60], shirt: [0.98, 0.80, 0.20], pants: [0.35, 0.55, 0.80], hair: [0.90, 0.70, 0.22] },
    { id: 'violet', name: 'Violet', skin: [0.80, 0.62, 0.46], shirt: [0.58, 0.38, 0.78], pants: [0.30, 0.34, 0.42], hair: [0.40, 0.22, 0.12] },
    { id: 'bot', name: 'Bot', skin: [0.75, 0.78, 0.82], shirt: [0.30, 0.65, 0.90], pants: [0.45, 0.48, 0.55], hair: [0.55, 0.58, 0.64] },
];

// a friendly villager who lives on the town street
const VILLAGER: CharacterDef = {
    id: 'villager', name: 'Villager',
    skin: [0.78, 0.62, 0.46], shirt: [0.44, 0.31, 0.20], pants: [0.31, 0.37, 0.45], hair: [0.22, 0.15, 0.10],
};

const SIZE = 64, HEIGHT = 32, WATER_Y = 8;
const idx = (x: number, y: number, z: number) => x + SIZE * (z + SIZE * y);

// tiles: [top, side, bottom]
const BLOCK: Record<number, { tiles: [number, number, number]; opaque: boolean; glow: number }> = {
    [GRASS]: { tiles: [0, 1, 2], opaque: true, glow: 0 },
    [DIRT]: { tiles: [2, 2, 2], opaque: true, glow: 0 },
    [STONE]: { tiles: [3, 3, 3], opaque: true, glow: 0 },
    [LOG]: { tiles: [5, 4, 5], opaque: true, glow: 0 },
    [LEAVES]: { tiles: [6, 6, 6], opaque: true, glow: 0 },
    [PLANKS]: { tiles: [9, 9, 9], opaque: true, glow: 0 },
    [BRICK]: { tiles: [10, 10, 10], opaque: true, glow: 0 },
    [GLASS]: { tiles: [11, 11, 11], opaque: false, glow: 0 },
    [SAND]: { tiles: [7, 7, 7], opaque: true, glow: 0 },
    [LAMP]: { tiles: [12, 12, 12], opaque: true, glow: 0.55 },
    [WATER]: { tiles: [8, 8, 8], opaque: false, glow: 0 },
    [SNOW]: { tiles: [13, 13, 13], opaque: true, glow: 0 },
    [COAL]: { tiles: [14, 14, 14], opaque: true, glow: 0 },
    [IRON]: { tiles: [15, 15, 15], opaque: true, glow: 0 },
    [GOLD]: { tiles: [16, 16, 16], opaque: true, glow: 0 },
    [DIAMOND]: { tiles: [17, 17, 17], opaque: true, glow: 0.12 },
    [BED]: { tiles: [18, 18, 18], opaque: true, glow: 0 },
};
const seeThrough = (b: number) => b === AIR || b === WATER || b === GLASS;

// --- tiny math ------------------------------------------------------------
function mat4Perspective(fov: number, aspect: number, near: number, far: number): Float32Array {
    const f = 1 / Math.tan(fov / 2), nf = 1 / (near - far);
    return new Float32Array([f / aspect, 0, 0, 0, 0, f, 0, 0, 0, 0, (far + near) * nf, -1, 0, 0, 2 * far * near * nf, 0]);
}
function mat4LookAt(eye: number[], c: number[], up: number[]): Float32Array {
    let zx = eye[0] - c[0], zy = eye[1] - c[1], zz = eye[2] - c[2];
    let l = Math.hypot(zx, zy, zz) || 1; zx /= l; zy /= l; zz /= l;
    let xx = up[1] * zz - up[2] * zy, xy = up[2] * zx - up[0] * zz, xz = up[0] * zy - up[1] * zx;
    l = Math.hypot(xx, xy, xz) || 1; xx /= l; xy /= l; xz /= l;
    const yx = zy * xz - zz * xy, yy = zz * xx - zx * xz, yz = zx * xy - zy * xx;
    return new Float32Array([
        xx, yx, zx, 0, xy, yy, zy, 0, xz, yz, zz, 0,
        -(xx * eye[0] + xy * eye[1] + xz * eye[2]),
        -(yx * eye[0] + yy * eye[1] + yz * eye[2]),
        -(zx * eye[0] + zy * eye[1] + zz * eye[2]), 1]);
}
function mat4Mul(a: Float32Array, b: Float32Array): Float32Array {
    const o = new Float32Array(16);
    for (let c = 0; c < 4; c++) for (let r = 0; r < 4; r++) {
        o[c * 4 + r] = a[r] * b[c * 4] + a[4 + r] * b[c * 4 + 1] + a[8 + r] * b[c * 4 + 2] + a[12 + r] * b[c * 4 + 3];
    }
    return o;
}

// --- procedural texture atlas --------------------------------------------
function buildAtlas(): HTMLCanvasElement {
    const T = 16, COLS = 8, ROWS = 4;
    const cv = document.createElement('canvas');
    cv.width = COLS * T; cv.height = ROWS * T;
    const g = cv.getContext('2d')!;
    let seed = 12345;
    const rnd = () => { seed = (seed * 1103515245 + 12345) & 0x7fffffff; return seed / 0x7fffffff; };
    const at = (t: number) => [(t % COLS) * T, Math.floor(t / COLS) * T];
    const fill = (t: number, base: [number, number, number], vary: number) => {
        const [ox, oy] = at(t);
        for (let y = 0; y < T; y++) for (let x = 0; x < T; x++) {
            const v = (rnd() - 0.5) * vary;
            g.fillStyle = `rgb(${base[0] + v | 0},${base[1] + v | 0},${base[2] + v | 0})`;
            g.fillRect(ox + x, oy + y, 1, 1);
        }
    };
    fill(0, [102, 166, 62], 26);            // grass top
    fill(1, [134, 96, 67], 24);             // grass side
    { const [ox, oy] = at(1); g.fillStyle = 'rgb(102,166,62)';
      for (let x = 0; x < T; x++) g.fillRect(ox + x, oy, 1, 3 + (rnd() * 3 | 0)); }
    fill(2, [134, 96, 67], 24);             // dirt
    fill(3, [128, 128, 128], 18);           // stone
    fill(4, [104, 82, 50], 10);             // log side
    { const [ox, oy] = at(4); g.fillStyle = 'rgba(70,52,30,0.8)';
      for (let x = 0; x < T; x += 4) g.fillRect(ox + x, oy, 2, T); }
    fill(5, [178, 146, 92], 12);            // log top
    { const [ox, oy] = at(5); g.strokeStyle = 'rgb(120,90,50)'; g.lineWidth = 1;
      for (let r = 2; r < 8; r += 2) { g.beginPath(); g.arc(ox + 8, oy + 8, r, 0, 7); g.stroke(); } }
    fill(6, [56, 122, 44], 30);             // leaves with holes
    { const [ox, oy] = at(6); for (let i = 0; i < 30; i++) g.clearRect(ox + (rnd() * T | 0), oy + (rnd() * T | 0), 1, 1); }
    fill(7, [222, 208, 160], 14);           // sand
    fill(8, [66, 130, 220], 18);            // water
    fill(13, [238, 244, 250], 10);          // snow
    fill(9, [186, 148, 92], 12);            // planks
    { const [ox, oy] = at(9); g.fillStyle = 'rgba(120,88,50,0.9)';
      for (let y = 3; y < T; y += 4) g.fillRect(ox, oy + y, T, 1); }
    fill(10, [152, 76, 62], 14);            // brick
    { const [ox, oy] = at(10); g.fillStyle = 'rgb(196,188,178)';
      for (let y = 0; y < T; y += 4) g.fillRect(ox, oy + y, T, 1);
      for (let y = 0; y < T; y += 4) for (let x = (y % 8 === 0 ? 0 : 8); x < T; x += 16) g.fillRect(ox + x + 6, oy + y, 1, 4); }
    { const [ox, oy] = at(11);              // glass
      g.clearRect(ox, oy, T, T);
      g.fillStyle = 'rgba(210,230,240,0.35)'; g.fillRect(ox, oy, T, T);
      g.fillStyle = 'rgba(255,255,255,0.85)';
      g.fillRect(ox, oy, T, 1); g.fillRect(ox, oy + T - 1, T, 1);
      g.fillRect(ox, oy, 1, T); g.fillRect(ox + T - 1, oy, 1, T);
      g.fillRect(ox + 4, oy + 4, 2, 2); g.fillRect(ox + 9, oy + 8, 2, 2); }
    fill(12, [255, 214, 90], 20);           // lamp
    { const [ox, oy] = at(12); g.fillStyle = 'rgb(150,110,40)';
      g.fillRect(ox, oy, T, 2); g.fillRect(ox, oy + T - 2, T, 2);
      g.fillRect(ox, oy, 2, T); g.fillRect(ox + T - 2, oy, 2, T); }
    // ores: stone with coloured nuggets
    const ore = (t: number, speck: [number, number, number], shine: number) => {
        fill(t, [124, 124, 126], 18);
        const [ox, oy] = at(t);
        for (let i = 0; i < 8; i++) {
            const px = 2 + (rnd() * 11 | 0), py = 2 + (rnd() * 11 | 0);
            const w = 2 + (rnd() * 2 | 0), h = 2 + (rnd() * 2 | 0);
            g.fillStyle = `rgb(${speck[0]},${speck[1]},${speck[2]})`;
            g.fillRect(ox + px, oy + py, w, h);
            g.fillStyle = `rgba(255,255,255,${shine})`;
            g.fillRect(ox + px, oy + py, 1, 1);
        }
    };
    ore(14, [46, 46, 52], 0.55);            // coal
    ore(15, [208, 156, 122], 0.5);          // iron
    ore(16, [246, 206, 66], 0.6);           // gold
    ore(17, [110, 226, 236], 0.85);         // diamond
    // bed: red blanket, white pillow
    fill(18, [188, 74, 74], 12);
    { const [ox, oy] = at(18);
      g.fillStyle = 'rgb(246,244,238)'; g.fillRect(ox + 1, oy + 1, T - 2, 5);
      g.fillStyle = 'rgba(255,255,255,0.3)'; g.fillRect(ox + 2, oy + 9, 5, 5);
      g.fillStyle = 'rgba(110,34,34,0.7)'; g.fillRect(ox, oy + 6, T, 1); }
    return cv;
}

// --- sound ------------------------------------------------------------------
function makeAudio() {
    let ctx: AudioContext | null = null;
    const unlock = () => {
        try {
            if (!ctx) {
                const AC = window.AudioContext || (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
                if (AC) ctx = new AC();
            }
            if (ctx && ctx.state === 'suspended') void ctx.resume();
        } catch { /* no audio */ }
    };
    let muted = false;
    const tone = (f: number, d: number, type: OscillatorType, vol: number, when = 0) => {
        if (!ctx || muted) return;
        try {
            const o = ctx.createOscillator(), gn = ctx.createGain();
            o.type = type; o.frequency.value = f;
            gn.gain.setValueAtTime(vol, ctx.currentTime + when);
            gn.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + when + d);
            o.connect(gn); gn.connect(ctx.destination);
            o.start(ctx.currentTime + when); o.stop(ctx.currentTime + when + d + 0.03);
        } catch { /* ignore */ }
    };
    return {
        unlock,
        setMuted: (m: boolean) => { muted = m; },
        mine: () => tone(150, 0.09, 'square', 0.05),
        place: () => tone(330, 0.07, 'triangle', 0.06),
        craft: () => { tone(520, 0.09, 'sine', 0.06); tone(790, 0.14, 'sine', 0.05, 0.09); },
        err: () => tone(110, 0.16, 'sawtooth', 0.04),
        tick: () => tone(660, 0.04, 'square', 0.025),
        ouch: () => { tone(220, 0.12, 'sine', 0.05); tone(160, 0.16, 'sine', 0.05, 0.1); },
    };
}

// --- world generation ---------------------------------------------------------
function hash2(x: number, z: number, seed: number): number {
    let h = (seed + x * 374761393 + z * 668265263) | 0;
    h = Math.imul(h ^ (h >>> 13), 1274126177);
    return ((h ^ (h >>> 16)) >>> 0) / 4294967295;
}
function valueNoise(x: number, z: number, seed: number, cell: number): number {
    const gx = Math.floor(x / cell), gz = Math.floor(z / cell);
    const fx = x / cell - gx, fz = z / cell - gz;
    const sx = fx * fx * (3 - 2 * fx), sz = fz * fz * (3 - 2 * fz);
    const a = hash2(gx, gz, seed), b = hash2(gx + 1, gz, seed), c = hash2(gx, gz + 1, seed), d = hash2(gx + 1, gz + 1, seed);
    return a + (b - a) * sx + (c - a) * sz + (a - b - c + d) * sx * sz;
}
// ores sit in the stone in small veins; they never replace grass, sand or water
function scatterOres(w: Uint8Array, seed: number) {
    const veins: { b: number; n: number; minY: number; maxY: number; size: number }[] = [
        { b: COAL, n: 34, minY: 1, maxY: 22, size: 6 },
        { b: IRON, n: 24, minY: 1, maxY: 18, size: 5 },
        { b: GOLD, n: 13, minY: 1, maxY: 12, size: 4 },
        { b: DIAMOND, n: 7, minY: 1, maxY: 7, size: 3 },
    ];
    let k = 0;
    for (const v of veins) for (let i = 0; i < v.n; i++, k++) {
        let x = Math.floor(hash2(k, 21, seed + 404) * SIZE);
        let z = Math.floor(hash2(k, 22, seed + 404) * SIZE);
        let y = v.minY + Math.floor(hash2(k, 23, seed + 404) * Math.max(1, v.maxY - v.minY));
        const count = 2 + Math.floor(hash2(k, 24, seed + 404) * v.size);
        for (let step = 0; step < count; step++) {
            if (x >= 0 && x < SIZE && z >= 0 && z < SIZE && y >= 1 && y < HEIGHT && w[idx(x, y, z)] === STONE) w[idx(x, y, z)] = v.b;
            const d = Math.floor(hash2(k * 37 + step, 25, seed + 404) * 6);
            if (d === 0) x++; else if (d === 1) x--; else if (d === 2) z++; else if (d === 3) z--; else if (d === 4) y++; else y--;
        }
    }
}
function genWorld(seed: number, type: WorldType = 'meadow'): Uint8Array {
    const w = new Uint8Array(SIZE * SIZE * HEIGHT);
    for (let x = 0; x < SIZE; x++) for (let z = 0; z < SIZE; z++) {
        const n = valueNoise(x, z, seed, 14) * 0.65 + valueNoise(x, z, seed + 7, 5) * 0.35;
        let h: number;
        if (type === 'island') h = Math.max(3, Math.min(16, Math.round(4 + n * 12)));
        else if (type === 'desert') h = Math.max(8, Math.min(19, Math.round(10 + n * 10)));
        else if (type === 'town') h = 9;
        else h = Math.max(5, Math.min(17, Math.round(7 + n * 12)));
        for (let y = 0; y < HEIGHT; y++) {
            let b = AIR;
            if (y < h - 3) b = STONE;
            else if (y < h - 1) b = type === 'desert' ? SAND : DIRT;
            else if (y === h - 1) b = type === 'desert' ? SAND : type === 'snow' ? SNOW : type === 'town' ? GRASS : h <= WATER_Y + 1 ? SAND : GRASS;
            else if (y <= WATER_Y) b = WATER;
            w[idx(x, y, z)] = b;
        }
    }
    scatterOres(w, seed);
    if (type === 'desert') return w;
    if (type === 'town') { buildTown(w, seed); return w; }
    for (let i = 0; i < 26; i++) {
        const x = 3 + Math.floor(hash2(i, 1, seed + 31) * (SIZE - 6));
        const z = 3 + Math.floor(hash2(i, 2, seed + 31) * (SIZE - 6));
        let gy = -1;
        for (let y = HEIGHT - 1; y >= 0; y--) { const b = w[idx(x, y, z)]; if (b !== AIR && b !== WATER) { gy = y; break; } }
        const top = w[idx(x, gy, z)];
        if (gy < WATER_Y + 1 || gy + 6 >= HEIGHT || (top !== GRASS && top !== SNOW)) continue;
        const trunk = 3 + Math.floor(hash2(i, 3, seed + 31) * 2);
        for (let y = 1; y <= trunk; y++) w[idx(x, gy + y, z)] = LOG;
        for (let dy = -1; dy <= 2; dy++) for (let dx = -2; dx <= 2; dx++) for (let dz = -2; dz <= 2; dz++) {
            if (Math.abs(dx) + Math.abs(dz) + Math.abs(dy) > 3) continue;
            if (dy < 1 && Math.abs(dx) === 2 && Math.abs(dz) === 2) continue;
            const lx = x + dx, ly = gy + trunk + dy, lz = z + dz;
            if (lx < 0 || lz < 0 || lx >= SIZE || lz >= SIZE || ly >= HEIGHT) continue;
            if (w[idx(lx, ly, lz)] === AIR) w[idx(lx, ly, lz)] = LEAVES;
        }
    }
    return w;
}

function buildTown(w: Uint8Array, seed: number) {
    const G = 8; // flat ground top
    // stone streets crossing at the middle
    for (let x = 0; x < SIZE; x++) for (let z = 0; z < SIZE; z++) {
        if ((x >= 29 && x <= 32) || (z >= 29 && z <= 32)) w[idx(x, G, z)] = STONE;
    }
    // lamp posts along the streets
    const posts = [[27, 10], [27, 20], [27, 42], [27, 52], [35, 22], [35, 40], [10, 27], [20, 35], [42, 27], [52, 35]];
    for (const [px, pz] of posts) {
        w[idx(px, G + 1, pz)] = LOG; w[idx(px, G + 2, pz)] = LOG; w[idx(px, G + 3, pz)] = LAMP;
    }
    // houses on lots around the streets
    const lots = [[10, 10], [20, 12], [44, 10], [54, 20], [54, 46], [20, 54], [10, 46], [44, 54]];
    let placed = 0;
    for (let i = 0; i < lots.length && placed < 6; i++) {
        if (hash2(i, 5, seed + 91) < 0.2) continue;
        const [cx, cz] = lots[i];
        const wall = placed % 2 === 0 ? BRICK : PLANKS;
        for (let dx = -3; dx <= 3; dx++) for (let dz = -3; dz <= 3; dz++) {
            const edge = Math.abs(dx) === 3 || Math.abs(dz) === 3;
            for (let dy = 1; dy <= 3; dy++) {
                if (!edge) { w[idx(cx + dx, G + dy, cz + dz)] = AIR; continue; }
                let b = wall;
                if (Math.abs(dx) === 3 && Math.abs(dz) === 3) b = LOG;
                else if (dy === 2 && (dx === 0 || dz === 0)) b = GLASS;
                w[idx(cx + dx, G + dy, cz + dz)] = b;
            }
            w[idx(cx + dx, G, cz + dz)] = PLANKS; // wooden floor
        }
        // door on the side facing the town centre
        let ddx = 0, ddz = 0;
        if (Math.abs(32 - cx) > Math.abs(32 - cz)) ddx = cx < 32 ? 3 : -3;
        else ddz = cz < 32 ? 3 : -3;
        w[idx(cx + ddx, G + 1, cz + ddz)] = AIR; w[idx(cx + ddx, G + 2, cz + ddz)] = AIR;
        // pyramid roof and a lamp inside
        for (let dy = 0; dy <= 2; dy++) for (let dx = -3 + dy; dx <= 3 - dy; dx++) for (let dz = -3 + dy; dz <= 3 - dy; dz++)
            w[idx(cx + dx, G + 4 + dy, cz + dz)] = PLANKS;
        w[idx(cx, G + 3, cz)] = LAMP;
        placed++;
    }
}

// --- save codes ---------------------------------------------------------------
function b64encode(bytes: Uint8Array): string {
    let s = '';
    for (let i = 0; i < bytes.length; i += 3000) s += String.fromCharCode(...bytes.subarray(i, i + 3000));
    return btoa(s).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}
function b64decode(s: string): Uint8Array | null {
    try {
        const b = atob(s.replace(/-/g, '+').replace(/_/g, '/'));
        const out = new Uint8Array(b.length);
        for (let i = 0; i < b.length; i++) out[i] = b.charCodeAt(i);
        return out;
    } catch { return null; }
}

// --- meshing -------------------------------------------------------------------
const FACES = [
    { d: [-1, 0, 0], sh: 0.8, c: [[0, 1, 0], [0, 0, 0], [0, 1, 1], [0, 0, 1]], t: 1 },
    { d: [1, 0, 0], sh: 0.8, c: [[1, 1, 1], [1, 0, 1], [1, 1, 0], [1, 0, 0]], t: 1 },
    { d: [0, -1, 0], sh: 0.55, c: [[1, 0, 1], [0, 0, 1], [1, 0, 0], [0, 0, 0]], t: 2 },
    { d: [0, 1, 0], sh: 1.0, c: [[0, 1, 1], [1, 1, 1], [0, 1, 0], [1, 1, 0]], t: 0 },
    { d: [0, 0, -1], sh: 0.7, c: [[1, 0, 0], [0, 0, 0], [1, 1, 0], [0, 1, 0]], t: 1 },
    { d: [0, 0, 1], sh: 0.7, c: [[0, 0, 1], [1, 0, 1], [0, 1, 1], [1, 1, 1]], t: 1 },
];
const UVC = [[0, 1], [0, 0], [1, 1], [1, 0]];
const CHUNK = 16;
type Mesh = { buf: WebGLBuffer | null; ibuf: WebGLBuffer | null; count: number; data?: number[] };

export function startGame(canvas: HTMLCanvasElement, hooks: GameHooks): GameHandle {
    const audio = makeAudio();
    let seed = (Math.random() * 1e9) | 0;
    let worldType: WorldType = 'meadow';
    let world = genWorld(seed, worldType);
    let baseWorld = world.slice();
    let edits = new Map<number, number>();
    const get = (x: number, y: number, z: number) =>
        x < 0 || z < 0 || x >= SIZE || z >= SIZE || y < 0 || y >= HEIGHT ? AIR : world[idx(x, y, z)];

    const fail = (): GameHandle => {
        hooks.onHint('This browser cannot show 3D here. Try another browser.');
        return {
            setMove: () => {}, look: () => {}, setJump: () => {}, setDown: () => {},
            toggleFly: () => {}, setMode: () => {}, getMode: () => 'survival' as GameMode,
            setSensitivity: () => {}, setInvertY: () => {}, setAutoJump: () => {}, setQuality: () => {}, setSound: () => {}, setMine: () => {}, mineOnce: () => {}, placeOnce: () => {},
            select: () => {}, craft: () => {}, saveCode: () => '', loadCode: () => false,
            setTool: () => {}, cycleTool: () => {}, getTool: () => 'hand' as ToolId, getTools: () => ({ axe: false, pick: false }),
            setTiltEnabled: () => {}, setTilt: () => {}, sleep: () => {}, isBedNear: () => false,
            setCharacter: () => {}, getCharacter: () => CHARACTERS[0].id,
            newWorld: () => {}, unlockAudio: () => {}, isFlying: () => false, stop: () => {},
        };
    };

    // --- GL setup
    const gl = canvas.getContext('webgl', { antialias: true, alpha: false }) as WebGLRenderingContext | null;
    if (!gl) return fail();
    const compile = (type: number, src: string) => {
        const s = gl.createShader(type)!; gl.shaderSource(s, src); gl.compileShader(s);
        if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(s) || 'shader');
        return s;
    };
    const link = (vs: string, fs: string) => {
        const p = gl.createProgram()!;
        gl.attachShader(p, compile(gl.VERTEX_SHADER, vs)); gl.attachShader(p, compile(gl.FRAGMENT_SHADER, fs));
        gl.linkProgram(p);
        if (!gl.getProgramParameter(p, gl.LINK_STATUS)) throw new Error('link');
        return p;
    };
    const worldVS = `attribute vec3 aPos; attribute vec2 aUV; attribute float aLight; attribute float aGlow;
uniform mat4 uMVP; uniform vec3 uCam;
varying vec2 vUV; varying float vLight; varying float vGlow; varying float vDist;
void main(){ vUV=aUV; vLight=aLight; vGlow=aGlow; vDist=distance(aPos,uCam); gl_Position=uMVP*vec4(aPos,1.0); }`;
    const worldFS = `precision mediump float;
uniform sampler2D uAtlas; uniform vec3 uFog; uniform float uNear; uniform float uFar; uniform float uAlpha; uniform float uDay;
varying vec2 vUV; varying float vLight; varying float vGlow; varying float vDist;
void main(){ vec4 t=texture2D(uAtlas,vUV); if(t.a<0.4) discard;
float f=smoothstep(uNear,uFar,vDist);
vec3 c=t.rgb*(vLight*uDay+vGlow);
gl_FragColor=vec4(mix(c,uFog,f), t.a*uAlpha); }`;
    const flatVS = `attribute vec3 aPos; uniform mat4 uMVP; void main(){ gl_Position=uMVP*vec4(aPos,1.0); gl_PointSize=2.0; }`;
    const flatFS = `precision mediump float; uniform vec4 uColor; void main(){ gl_FragColor=uColor; }`;
    let prog: WebGLProgram, flatProg: WebGLProgram;
    try { prog = link(worldVS, worldFS); flatProg = link(flatVS, flatFS); }
    catch { return fail(); }
    const loc = {
        aPos: gl.getAttribLocation(prog, 'aPos'), aUV: gl.getAttribLocation(prog, 'aUV'),
        aLight: gl.getAttribLocation(prog, 'aLight'), aGlow: gl.getAttribLocation(prog, 'aGlow'),
        uMVP: gl.getUniformLocation(prog, 'uMVP'), uCam: gl.getUniformLocation(prog, 'uCam'),
        uAtlas: gl.getUniformLocation(prog, 'uAtlas'), uFog: gl.getUniformLocation(prog, 'uFog'),
        uNear: gl.getUniformLocation(prog, 'uNear'), uFar: gl.getUniformLocation(prog, 'uFar'),
        uAlpha: gl.getUniformLocation(prog, 'uAlpha'), uDay: gl.getUniformLocation(prog, 'uDay'),
        fAPos: gl.getAttribLocation(flatProg, 'aPos'), fMVP: gl.getUniformLocation(flatProg, 'uMVP'),
        fColor: gl.getUniformLocation(flatProg, 'uColor'),
    };
    const tex = gl.createTexture()!;
    gl.bindTexture(gl.TEXTURE_2D, tex);
    gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, 1);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, buildAtlas());
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.NEAREST);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.NEAREST);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    gl.enable(gl.DEPTH_TEST);
    if (!gl.getExtension('OES_element_index_uint')) return fail();

    // --- chunks
    const CN = SIZE / CHUNK;
    const opaque: Mesh[][] = [], trans: Mesh[][] = [];
    for (let cx = 0; cx < CN; cx++) {
        opaque.push([]); trans.push([]);
        for (let cz = 0; cz < CN; cz++) { opaque[cx].push({ buf: null, ibuf: null, count: 0 }); trans[cx].push({ buf: null, ibuf: null, count: 0 }); }
    }
    function buildChunk(cx: number, cz: number) {
        const op: number[] = [], tr: number[] = [];
        for (let x = cx * CHUNK; x < cx * CHUNK + CHUNK; x++) for (let z = cz * CHUNK; z < cz * CHUNK + CHUNK; z++)
            for (let y = 0; y < HEIGHT; y++) {
                const b = get(x, y, z);
                if (b === AIR) continue;
                const meta = BLOCK[b];
                const isWater = b === WATER, isGlass = b === GLASS;
                for (const f of FACES) {
                    const nb = get(x + f.d[0], y + f.d[1], z + f.d[2]);
                    let show: boolean;
                    if (isWater) show = nb !== WATER && !(BLOCK[nb] && BLOCK[nb].opaque);
                    else if (isGlass) show = nb !== GLASS && seeThrough(nb);
                    else show = seeThrough(nb);
                    if (!show) continue;
                    const tile = meta.tiles[f.t];
                    const col = tile % 8, row = Math.floor(tile / 8);
                    const u0 = col / 8, v0 = (4 - 1 - row) / 4;
                    const sink = isWater && f.t === 0 && get(x, y + 1, z) !== WATER ? 0.12 : 0;
                    const arr = isWater || isGlass ? tr : op;
                    for (let i = 0; i < 4; i++) {
                        arr.push(x + f.c[i][0], y + f.c[i][1] - sink, z + f.c[i][2],
                            u0 + UVC[i][0] / 8, v0 + UVC[i][1] / 4, f.sh, meta.glow);
                    }
                }
            }
        const upload = (mesh: Mesh, data: number[]) => {
            if (mesh.buf) gl.deleteBuffer(mesh.buf);
            if (mesh.ibuf) gl.deleteBuffer(mesh.ibuf);
            const quads = data.length / 28;
            mesh.count = quads * 6;
            mesh.buf = gl.createBuffer();
            gl.bindBuffer(gl.ARRAY_BUFFER, mesh.buf);
            gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(data), gl.STATIC_DRAW);
            const ix = new Uint32Array(quads * 6);
            for (let qd = 0; qd < quads; qd++) {
                const v = qd * 4, o = qd * 6;
                ix[o] = v; ix[o + 1] = v + 1; ix[o + 2] = v + 2;
                ix[o + 3] = v + 2; ix[o + 4] = v + 1; ix[o + 5] = v + 3;
            }
            mesh.ibuf = gl.createBuffer();
            gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, mesh.ibuf);
            gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, ix, gl.STATIC_DRAW);
        };
        upload(opaque[cx][cz], op); upload(trans[cx][cz], tr);
    }
    function rebuildAt(x: number, z: number) {
        const cx = Math.floor(x / CHUNK), cz = Math.floor(z / CHUNK);
        buildChunk(cx, cz);
        if (x % CHUNK === 0 && cx > 0) buildChunk(cx - 1, cz);
        if (x % CHUNK === CHUNK - 1 && cx < CN - 1) buildChunk(cx + 1, cz);
        if (z % CHUNK === 0 && cz > 0) buildChunk(cx, cz - 1);
        if (z % CHUNK === CHUNK - 1 && cz < CN - 1) buildChunk(cx, cz + 1);
    }
    function rebuildAll() { for (let cx = 0; cx < CN; cx++) for (let cz = 0; cz < CN; cz++) buildChunk(cx, cz); }
    rebuildAll();

    // stars (night sky)
    const starBuf = gl.createBuffer()!;
    {
        const pts: number[] = [];
        for (let i = 0; i < 220; i++) {
            const a = hash2(i, 0, 999) * Math.PI * 2, e = hash2(i, 1, 999) * Math.PI * 0.48 + 0.05;
            const r = 90;
            pts.push(Math.cos(a) * Math.cos(e) * r, Math.sin(e) * r, Math.sin(a) * Math.cos(e) * r);
        }
        gl.bindBuffer(gl.ARRAY_BUFFER, starBuf);
        gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(pts), gl.STATIC_DRAW);
    }
    const selBuf = gl.createBuffer()!;
    const npcBuf = gl.createBuffer()!;

    // --- player ------------------------------------------------------------
    const findSpawn = () => {
        for (let y = HEIGHT - 1; y >= 0; y--) {
            const b = get(32, y, 32);
            if (b !== AIR && b !== WATER) return { x: 32.5, y: y + 2.2, z: 32.5 };
        }
        return { x: 32.5, y: 20, z: 32.5 };
    };
    let spawn = findSpawn();
    const player = {
        x: spawn.x, y: spawn.y, z: spawn.z, vx: 0, vy: 0, vz: 0,
        yaw: Math.PI * 0.75, pitch: -0.15, fly: false, onGround: false,
        hearts: 5, regen: 0, fallFrom: -1,
    };
    const cam = { yaw: player.yaw, pitch: player.pitch };
    // tilt: absolute device angles offset from the view when tilt was switched on
    let tiltOn = false;
    let tiltBase = { yaw: 0, pitch: 0 };
    let tiltOff = { yaw: 0, pitch: 0 };
    const clampPitch = (v: number) => Math.max(-1.5, Math.min(1.5, v));
    // beds: sleep in one to skip to morning, and you come back to it after a bad fall
    let bedNear = false;
    let bedSpawn: { x: number; y: number; z: number } | null = null;
    function bedAround(): { x: number; y: number; z: number } | null {
        const px = Math.floor(player.x), py = Math.floor(player.y), pz = Math.floor(player.z);
        for (let dy = -1; dy <= 2; dy++) for (let dx = -2; dx <= 2; dx++) for (let dz = -2; dz <= 2; dz++) {
            if (get(px + dx, py + dy, pz + dz) === BED) return { x: px + dx, y: py + dy, z: pz + dz };
        }
        return null;
    }
    function sleep() {
        const bed = bedAround();
        if (!bed) { hooks.onHint('Stand next to a bed, then tap Sleep.'); audio.err(); return; }
        bedSpawn = { ...bed };
        timeOfDay = 0.06;
        player.hearts = 5; player.regen = 0; hooks.onHearts(5);
        hooks.onHint('Good morning! You slept in your bed.');
        audio.craft();
    }
    hooks.onHearts(player.hearts);
    const EYE = 1.55, HALF = 0.3, PH = 1.8;

    // --- characters and town neighbours --------------------------------------
    let characterId = CHARACTERS[0].id;
    type Npc = {
        def: CharacterDef; x: number; y: number; z: number; home: [number, number];
        yaw: number; tx: number; tz: number; moving: boolean; pause: number;
        phase: number; wave: number; greetCd: number; greet?: (name: string) => string;
    };
    let npcs: Npc[] = [];
    function spawnNpcs() {
        npcs = [];
        if (worldType !== 'town') return;
        const homes: [number, number][] = [[30.5, 27.5], [27.5, 31.5], [34.5, 30.5], [30.5, 34.5]];
        const defs = CHARACTERS.filter(c => c.id !== characterId);
        for (let i = 0; i < defs.length && i < homes.length; i++) {
            const [hx, hz] = homes[i];
            npcs.push({
                def: defs[i], x: hx, y: 9, z: hz, home: [hx, hz],
                yaw: Math.random() * 6.28, tx: hx, tz: hz, moving: false,
                pause: 1 + Math.random() * 3, phase: Math.random() * 6, wave: 0, greetCd: 3 + i * 3,
            });
        }
        // the villager walks the main street and says hello
        npcs.push({
            def: VILLAGER, x: 28.5, y: 9, z: 36.5, home: [29.5, 35.5],
            yaw: 0, tx: 29.5, tz: 35.5, moving: false, pause: 0.5, phase: 0, wave: 0, greetCd: 1,
            greet: (name: string) => 'Villager: Hello ' + name + '! Welcome to the village.',
        });
    }
    function stepNpcs(dt: number) {
        const me = CHARACTERS.find(c => c.id === characterId) || CHARACTERS[0];
        for (const n of npcs) {
            if (n.greetCd > 0) n.greetCd -= dt;
            if (n.wave > 0) n.wave -= dt;
            const dxp = player.x - n.x, dzp = player.z - n.z;
            const dp = Math.hypot(dxp, dzp);
            if (dp < 3.2) {
                n.moving = false;
                n.yaw = Math.atan2(-dxp, -dzp);
                if (n.greetCd <= 0) {
                    n.greetCd = 10; n.wave = 2.5;
                    hooks.onHint(n.greet ? n.greet(me.name) : n.def.name + ': Hi ' + me.name + '!');
                    audio.tick();
                }
                continue;
            }
            if (n.pause > 0) { n.pause -= dt; n.moving = false; continue; }
            const dx = n.tx - n.x, dz = n.tz - n.z, d = Math.hypot(dx, dz);
            if (d < 0.3) {
                n.pause = 2 + Math.random() * 4; n.moving = false;
                n.tx = Math.max(27, Math.min(38, n.home[0] + (Math.random() * 12 - 6)));
                n.tz = Math.max(27, Math.min(38, n.home[1] + (Math.random() * 12 - 6)));
                continue;
            }
            n.moving = true;
            n.yaw = Math.atan2(-dx, -dz);
            n.x += (dx / d) * 1.1 * dt;
            n.z += (dz / d) * 1.1 * dt;
            n.phase += dt * 6;
            // stay on the ground even if the player digs nearby
            for (let y = Math.min(HEIGHT - 1, Math.floor(n.y) + 2); y >= 1; y--) {
                const b = get(Math.floor(n.x), y, Math.floor(n.z));
                if (b !== AIR && b !== WATER) { n.y = y + 1; break; }
            }
        }
    }
    let bobPhase = 0;
    // transform a local-space point (right u, up v, forward w) of an npc into world space
    function npcPoint(n: Npc, u: number, v: number, w: number): [number, number, number] {
        const c = Math.cos(n.yaw), s = Math.sin(n.yaw);
        return [n.x + c * u - s * w, n.y + v, n.z - s * u - c * w];
    }
    function pushBoxAt(v: number[], corner: (u: number, v: number, w: number) => [number, number, number],
        u0: number, v0: number, w0: number, u1: number, v1: number, w1: number) {
        const p = (uu: number, vv: number, ww: number) => corner(uu, vv, ww);
        const tri = (a: number[], b: number[], c: number[]) => { v.push(a[0], a[1], a[2], b[0], b[1], b[2], c[0], c[1], c[2]); };
        const A = p(u0, v0, w0), B = p(u1, v0, w0), C = p(u1, v1, w0), D = p(u0, v1, w0);
        const E2 = p(u0, v0, w1), F = p(u1, v0, w1), G = p(u1, v1, w1), H = p(u0, v1, w1);
        tri(A, B, C); tri(A, C, D);           // front
        tri(F, E2, H); tri(F, H, G);          // back
        tri(E2, A, D); tri(E2, D, H);         // left
        tri(B, F, G); tri(B, G, C);           // right
        tri(D, C, G); tri(D, G, H);           // top
        tri(E2, F, B); tri(E2, B, A);         // bottom
    }

    const inventory = new Array(HOTBAR_META.length).fill(0);
    let selected = 0;
    let mode: GameMode = 'survival';
    let sens = 1, invertY = false, dprCap = 2, autoJump = true;
    const owned: Tools = { axe: false, pick: false };
    let tool: ToolId = 'hand';
    const hasTool = (t: ToolId) => (t === 'axe' ? owned.axe : t === 'pick' ? owned.pick : true);
    const giveTool = (t: ToolId) => { if (t === 'axe') owned.axe = true; else if (t === 'pick') owned.pick = true; };
    const pushInv = () => hooks.onInventory(inventory.slice(), selected, { ...owned }, tool);
    pushInv();

    function setMode(m: GameMode) {
        mode = m;
        if (m === 'creative') {
            for (let i = 0; i < inventory.length; i++) inventory[i] = 999;
            player.hearts = 5; hooks.onHearts(5);
        } else {
            if (player.fly) { player.fly = false; player.vy = 0; }
        }
        pushInv();
        hooks.onMode(m);
        hooks.onHint(m === 'creative' ? 'Creative: endless blocks, and you can fly!' : 'Survival: mine blocks to collect them. Watch big falls!');
    }

    const hurt = (n: number) => {
        if (mode === 'creative') return;
        player.hearts = Math.max(0, player.hearts - n);
        player.regen = 0;
        hooks.onHearts(player.hearts);
        if (player.hearts <= 0) {
            const back = bedSpawn || bedAround();
            if (back) {
                player.x = back.x + 0.5; player.y = back.y + 1.15; player.z = back.z + 0.5;
                hooks.onHint('Oof! Big fall. You woke up at your bed.');
            } else {
                player.x = spawn.x; player.y = spawn.y; player.z = spawn.z;
                hooks.onHint('Oof! Big fall. Back at the start, all better.');
            }
            player.vx = player.vy = player.vz = 0; player.fallFrom = -1;
            player.hearts = 5; hooks.onHearts(5);
            audio.ouch();
        } else audio.ouch();
    };
    const solidAt = (x: number, y: number, z: number) => {
        if (x < 0 || z < 0 || x >= SIZE || z >= SIZE) return true;   // world walls
        if (y < 0) return true;
        if (y >= HEIGHT) return false;
        const b = get(x, y, z);
        return b !== AIR && b !== WATER;
    };
    const boxFree = (px: number, py: number, pz: number) => {
        const x0 = Math.floor(px - HALF), x1 = Math.floor(px + HALF);
        const y0 = Math.floor(py), y1 = Math.floor(py + PH - 0.01);
        const z0 = Math.floor(pz - HALF), z1 = Math.floor(pz + HALF);
        for (let x = x0; x <= x1; x++) for (let y = y0; y <= y1; y++) for (let z = z0; z <= z1; z++)
            if (solidAt(x, y, z)) return false;
        return true;
    };

    // --- raycast (voxel DDA)
    function raycast(): { hx: number; hy: number; hz: number; px: number; py: number; pz: number } | null {
        const ex = player.x, ey = player.y + EYE, ez = player.z;
        const cp = Math.cos(player.pitch), sp = Math.sin(player.pitch);
        const sy = Math.sin(player.yaw), cy = Math.cos(player.yaw);
        const dx = -sy * cp, dy = sp, dz = -cy * cp;
        let x = Math.floor(ex), y = Math.floor(ey), z = Math.floor(ez);
        const stepX = dx > 0 ? 1 : -1, stepY = dy > 0 ? 1 : -1, stepZ = dz > 0 ? 1 : -1;
        const tdx = Math.abs(1 / (dx || 1e-9)), tdy = Math.abs(1 / (dy || 1e-9)), tdz = Math.abs(1 / (dz || 1e-9));
        let tmx = (dx > 0 ? x + 1 - ex : ex - x) * tdx;
        let tmy = (dy > 0 ? y + 1 - ey : ey - y) * tdy;
        let tmz = (dz > 0 ? z + 1 - ez : ez - z) * tdz;
        let px = x, py = y, pz = z;
        for (let i = 0; i < 80; i++) {
            if (tmx < tmy && tmx < tmz) { if (tmx > 7) break; x += stepX; px = x - stepX; py = y; pz = z; tmx += tdx; }
            else if (tmy < tmz) { if (tmy > 7) break; y += stepY; px = x; py = y - stepY; pz = z; tmy += tdy; }
            else { if (tmz > 7) break; z += stepZ; px = x; py = y; pz = z - stepZ; tmz += tdz; }
            const b = get(x, y, z);
            if (b !== AIR && b !== WATER) return { hx: x, hy: y, hz: z, px, py, pz };
        }
        return null;
    }

    const recordEdit = (i: number, b: number) => {
        if (!edits.has(i) && edits.size >= 1200) return; // keep the code short
        edits.set(i, b);
    };
    const markEdit = (x: number, y: number, z: number, b: number) => {
        if (x < 0 || z < 0 || x >= SIZE || z >= SIZE || y < 0 || y >= HEIGHT) return false;
        const i = idx(x, y, z);
        if (world[i] === b) return false;
        world[i] = b;
        recordEdit(i, b);
        if (b === baseWorld[i]) edits.delete(i);
        rebuildAt(x, z);
        return true;
    };

    function mineOnce() {
        const hit = raycast();
        if (!hit) return;
        const b = get(hit.hx, hit.hy, hit.hz);
        if (b === AIR || b === WATER) return;
        // trees need the axe and ores need the pickaxe; swap to it for the player
        let switched = '';
        if (b === LOG) {
            if (!owned.axe) { hooks.onHint('Trees need the axe. Make one in Craft: 2 stone.'); audio.err(); return; }
            if (tool !== 'axe') { tool = 'axe'; switched = 'Axe out! '; }
        } else if (isOre(b)) {
            if (!owned.pick) { hooks.onHint('Ores need the pickaxe. Make one in Craft: 2 wood and 1 stone.'); audio.err(); return; }
            if (tool !== 'pick') { tool = 'pick'; switched = 'Pickaxe out! '; }
        }
        const slot = HOTBAR_META.findIndex(m => m.id === b);
        if (slot >= 0 && mode === 'survival') inventory[slot] = Math.min(999, inventory[slot] + 1);
        markEdit(hit.hx, hit.hy, hit.hz, AIR);
        pushInv();
        audio.mine();
        if (isOre(b)) {
            const name = ORE_NAMES[b];
            hooks.onHint(switched + name + '!' + (mode === 'survival' ? ' (' + inventory[slot] + ' in your bag)' : ' Sparkly!'));
        } else if (switched) hooks.onHint(switched + 'Chop, chop.');
    }
    function placeOnce() {
        const hit = raycast();
        if (!hit) return;
        const id = HOTBAR_META[selected].id;
        if (mode === 'survival' && inventory[selected] <= 0) { hooks.onHint('No ' + HOTBAR_META[selected].name + ' left. Mine some more!'); audio.err(); return; }
        const { px, py, pz } = hit;
        if (get(px, py, pz) !== AIR && get(px, py, pz) !== WATER) return;
        // do not place inside the player
        const x0 = Math.floor(player.x - HALF), x1 = Math.floor(player.x + HALF);
        const y0 = Math.floor(player.y), y1 = Math.floor(player.y + PH - 0.01);
        const z0 = Math.floor(player.z - HALF), z1 = Math.floor(player.z + HALF);
        if (px >= x0 && px <= x1 && py >= y0 && py <= y1 && pz >= z0 && pz <= z1 && id !== GLASS) return;
        if (!markEdit(px, py, pz, id)) return;
        if (mode === 'survival') inventory[selected]--;
        pushInv();
        audio.place();
    }
    function craft(r: number) {
        const rec = RECIPES[r];
        if (!rec) return;
        if (rec.outTool && hasTool(rec.outTool)) { hooks.onHint('You already have the ' + rec.outName + '.'); return; }
        const slotOf = (id: number) => HOTBAR_META.findIndex(m => m.id === id);
        if (mode === 'survival') {
            for (const inp of rec.inputs) {
                const sl = slotOf(inp.id);
                if (sl < 0 || inventory[sl] < inp.n) {
                    hooks.onHint('Need ' + inp.n + ' ' + blockName(inp.id) + ' to make ' + rec.outName + '.'); audio.err(); return;
                }
            }
            for (const inp of rec.inputs) {
                const sl = slotOf(inp.id);
                inventory[sl] = Math.max(0, inventory[sl] - inp.n);
            }
        }
        if (rec.outTool) {
            giveTool(rec.outTool);
            tool = rec.outTool;
            hooks.onHint(rec.outName + ' made! ' + (rec.outTool === 'axe' ? 'Chop trees for wood.' : 'Mine the shiny ores in the stone.'));
        } else if (rec.outId !== undefined) {
            const outSlot = slotOf(rec.outId);
            inventory[outSlot] = Math.min(999, inventory[outSlot] + rec.n);
            hooks.onHint('Made ' + rec.outName + '!');
        }
        pushInv();
        audio.craft();
    }

    // --- save code
    function saveCode(): string {
        const list = [...edits.entries()];
        const wti = Math.max(0, WORLD_TYPES.findIndex(t => t.id === worldType));
        const invLen = HOTBAR_META.length * 2;
        const off = 8 + invLen + 2;
        const bytes = new Uint8Array(off + list.length * 4);
        const dv = new DataView(bytes.buffer);
        dv.setUint32(0, seed >>> 0, true);
        dv.setUint16(4, list.length, true);
        bytes[6] = mode === 'creative' ? 1 : 0;
        bytes[7] = wti;
        for (let i = 0; i < HOTBAR_META.length; i++) dv.setUint16(8 + i * 2, Math.min(999, inventory[i]), true);
        bytes[8 + invLen] = (owned.axe ? 1 : 0) | (owned.pick ? 2 : 0);
        bytes[8 + invLen + 1] = Math.max(0, TOOLS.findIndex(t => t.id === tool));
        list.forEach(([i, b], k) => { dv.setUint32(off + k * 4, i, true); bytes[off + k * 4 + 3] = b; });
        return 'BW5-' + b64encode(bytes);
    }
    function loadCode(code: string): boolean {
        const s = code.trim();
        const v5 = s.startsWith('BW5-'), v4 = s.startsWith('BW4-'), v3 = s.startsWith('BW3-'), v2 = s.startsWith('BW2-');
        if (!v5 && !v4 && !v3 && !v2 && !s.startsWith('BW1-')) return false;
        const bytes = b64decode(s.slice(4));
        const invLen = HOTBAR_META.length * 2;
        const off = v5 ? 8 + invLen + 2 : v4 ? 8 + BW4_SLOTS * 2 : v3 ? 8 : v2 ? 7 : 6;
        if (!bytes || bytes.length < off || (bytes.length - off) % 4 !== 0) return false;
        const dv = new DataView(bytes.buffer);
        const n = dv.getUint16(4, true);
        if (off + n * 4 !== bytes.length) return false;
        for (let k = 0; k < n; k++) {
            const i = dv.getUint32(off + k * 4, true), b = bytes[off + k * 4 + 3];
            if (i >= SIZE * SIZE * HEIGHT || (b !== AIR && !BLOCK[b])) return false;
        }
        seed = dv.getUint32(0, true) >>> 0;
        if ((v5 || v4 || v3) && bytes[7] >= 0 && bytes[7] < WORLD_TYPES.length) worldType = WORLD_TYPES[bytes[7]].id;
        else worldType = 'meadow';
        // tools and the held tool travel with the code; older codes load with none
        owned.axe = false; owned.pick = false; tool = 'hand';
        if (v5) {
            for (let i = 0; i < HOTBAR_META.length; i++) inventory[i] = dv.getUint16(8 + i * 2, true);
            const flags = bytes[8 + invLen];
            owned.axe = (flags & 1) !== 0;
            owned.pick = (flags & 2) !== 0;
            const ti = bytes[8 + invLen + 1];
            tool = ti >= 0 && ti < TOOLS.length ? TOOLS[ti].id : 'hand';
            if (tool === 'axe' && !owned.axe) tool = 'hand';
            if (tool === 'pick' && !owned.pick) tool = 'hand';
        } else if (v4) {
            for (let i = 0; i < HOTBAR_META.length; i++) inventory[i] = i < BW4_SLOTS ? dv.getUint16(8 + i * 2, true) : 0;
        }
        world = genWorld(seed, worldType);
        baseWorld = world.slice();
        edits = new Map();
        for (let k = 0; k < n; k++) {
            const i = dv.getUint32(off + k * 4, true), b = bytes[off + k * 4 + 3];
            world[i] = b; edits.set(i, b);
        }
        setMode((v2 || v3 || v4 || v5) && bytes[6] === 1 ? 'creative' : 'survival');
        spawn = findSpawn();
        bedSpawn = null;
        player.x = spawn.x; player.y = spawn.y; player.z = spawn.z;
        player.vx = player.vy = player.vz = 0; player.hearts = 5; player.fallFrom = -1;
        rebuildAll();
        hooks.onHearts(5);
        spawnNpcs();
        hooks.onHint('World loaded. Have fun building!');
        return true;
    }
    function newWorld(type?: WorldType) {
        if (type) worldType = type;
        seed = (Math.random() * 1e9) | 0;
        world = genWorld(seed, worldType);
        baseWorld = world.slice();
        edits = new Map();
        spawn = findSpawn();
        bedSpawn = null;
        player.x = spawn.x; player.y = spawn.y; player.z = spawn.z;
        player.vx = player.vy = player.vz = 0; player.hearts = 5; player.fallFrom = -1;
        for (let i = 0; i < inventory.length; i++) inventory[i] = mode === 'creative' ? 999 : 0;
        pushInv();
        rebuildAll();
        hooks.onHearts(5);
        spawnNpcs();
        const wname = WORLD_TYPES.find(t => t.id === worldType);
        hooks.onHint('A brand new ' + (wname ? wname.name.toLowerCase() : '') + ' world!');
    }

    // --- input -------------------------------------------------------------
    const keys = new Set<string>();
    const move = { x: 0, z: 0 };        // touch joystick
    let jumpHeld = false, downHeld = false, mineHeld = false;
    let mineTimer = 0;

    const onKeyDown = (e: KeyboardEvent) => {
        if ((e.target as HTMLElement | null)?.tagName === 'TEXTAREA') return;
        keys.add(e.code);
        if (e.code.startsWith('Digit')) {
            const n = Number(e.code.slice(5)) - 1;
            if (n >= 0 && n < HOTBAR_META.length) { selected = n; pushInv(); audio.tick(); }
        }
        if (e.code === 'KeyF') toggleFly();
        if (e.code === 'KeyC') hooks.onCraftToggle();
        if (e.code === 'KeyE') placeOnce();
        if (['Space', 'ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight'].includes(e.code)) e.preventDefault();
    };
    const onKeyUp = (e: KeyboardEvent) => keys.delete(e.code);
    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('keyup', onKeyUp);

    // mouse: click to mine, right-click to place, pointer lock to look
    const locked = () => document.pointerLockElement === canvas;
    const onMouseMove = (e: MouseEvent) => {
        if (!locked()) return;
        cam.yaw -= e.movementX * 0.0026 * sens;
        cam.pitch = Math.max(-1.5, Math.min(1.5, cam.pitch - e.movementY * 0.0026 * sens));
    };
    const onMouseDown = (e: MouseEvent) => {
        audio.unlock();
        if (e.target !== canvas) return;
        if (!locked() && canvas.requestPointerLock) { canvas.requestPointerLock(); return; }
        if (e.button === 0) { mineHeld = true; mineOnce(); }
        if (e.button === 2) placeOnce();
    };
    const onMouseUp = () => { mineHeld = false; };
    const onCtx = (e: Event) => e.preventDefault();
    document.addEventListener('mousemove', onMouseMove);
    canvas.addEventListener('mousedown', onMouseDown);
    window.addEventListener('mouseup', onMouseUp);
    canvas.addEventListener('contextmenu', onCtx);

    // --- physics -------------------------------------------------------------
    function step(dt: number) {
        // movement input
        let ix = move.x, iz = move.z;
        if (keys.has('KeyW') || keys.has('ArrowUp')) iz += 1;
        if (keys.has('KeyS') || keys.has('ArrowDown')) iz -= 1;
        if (keys.has('KeyA') || keys.has('ArrowLeft')) ix -= 1;
        if (keys.has('KeyD') || keys.has('ArrowRight')) ix += 1;
        const l = Math.hypot(ix, iz);
        if (l > 1) { ix /= l; iz /= l; }
        const sy = Math.sin(player.yaw), cy = Math.cos(player.yaw);
        const wx = -sy * iz + cy * ix;
        const wz = -cy * iz - sy * ix;
        const inWater = get(Math.floor(player.x), Math.floor(player.y + 0.4), Math.floor(player.z)) === WATER;
        const speed = player.fly ? 9 : inWater ? 2.2 : 4.3;
        player.vx = wx * speed; player.vz = wz * speed;

        const jumpNow = jumpHeld || keys.has('Space');
        if (player.fly) {
            const up = (jumpNow ? 1 : 0) - (downHeld || keys.has('ShiftLeft') || keys.has('ShiftRight') ? 1 : 0);
            player.vy = up * 6;
        } else if (inWater) {
            player.vy += (jumpNow ? 14 : -6) * dt;
            player.vy = Math.max(-2, Math.min(3.2, player.vy));
        } else {
            player.vy -= 22 * dt;
            if (jumpNow && player.onGround) player.vy = 8;
        }

        // track falling for gentle fall damage
        if (!player.fly && !inWater) {
            if (player.vy < -1 && player.fallFrom < 0) player.fallFrom = player.y;
            if (player.vy < -1 && player.y > player.fallFrom && player.fallFrom >= 0) player.fallFrom = player.y;
        } else player.fallFrom = -1;

        // integrate with axis-separated collision
        const tryMove = (dx: number, dy: number, dz: number) => {
            const nx = player.x + dx, ny = player.y + dy, nz = player.z + dz;
            if (boxFree(nx, ny, nz)) { player.x = nx; player.y = ny; player.z = nz; return true; }
            return false;
        };
        player.onGround = false;
        const steps = Math.max(1, Math.ceil((Math.abs(player.vy) * dt) / 0.4));
        for (let s = 0; s < steps; s++) {
            if (!tryMove(0, (player.vy * dt) / steps, 0)) {
                if (player.vy < 0) {
                    player.onGround = true;
                    if (player.fallFrom >= 0) {
                        const dist = player.fallFrom - player.y;
                        if (dist > 4) hurt(Math.max(1, Math.floor((dist - 3) / 2)));
                    }
                    player.fallFrom = -1;
                }
                player.vy = 0;
                break;
            }
        }
        if (player.onGround) player.fallFrom = -1;
        const hMove = (mx: number, mz: number): boolean => {
            if (tryMove(mx, 0, mz)) return true;
            if (autoJump && player.onGround && !player.fly && tryMove(0, 1.01, 0)) {
                if (tryMove(mx, 0, mz)) return true;
                tryMove(0, -1.01, 0);
            }
            return false;
        };
        if (!hMove(player.vx * dt, 0)) player.vx = 0;
        if (!hMove(0, player.vz * dt)) player.vz = 0;
        if (player.y < 1) { player.y = 1; player.vy = 0; }

        // heart regen
        if (player.hearts < 5) {
            player.regen += dt;
            if (player.regen > 18) { player.regen = 0; player.hearts++; hooks.onHearts(player.hearts); }
        }
        // walking bob for the first-person hand
        if (player.onGround) bobPhase += Math.hypot(player.vx, player.vz) * dt * 1.7;
        // a bed within reach turns on the Sleep button
        const nearBed = bedAround() !== null;
        if (nearBed !== bedNear) { bedNear = nearBed; hooks.onBedNear(nearBed); }
        // neighbours wander, greet and wave
        stepNpcs(dt);
        // hold-to-mine repeat
        if (mineHeld) {
            mineTimer += dt;
            if (mineTimer > 0.28) { mineTimer = 0; mineOnce(); }
        } else mineTimer = 0;
    }

    function toggleFly() {
        if (mode === 'survival') { hooks.onHint('Flying is for Creative mode.'); audio.err(); return; }
        player.fly = !player.fly;
        player.vy = 0; player.fallFrom = -1;
        hooks.onHint(player.fly ? 'Flying! Use up and down.' : 'Walking.');
        audio.tick();
    }

    // --- render ---------------------------------------------------------------
    function sky(t: number) {
        // t: 0..1 fraction of the day. Day from 0.05..0.55, sunset, night, sunrise.
        const day: [number, number, number] = [0.55, 0.78, 0.98];
        const sunset: [number, number, number] = [0.98, 0.62, 0.38];
        const night: [number, number, number] = [0.05, 0.07, 0.16];
        const mix = (a: [number, number, number], b: [number, number, number], f: number): [number, number, number] =>
            [a[0] + (b[0] - a[0]) * f, a[1] + (b[1] - a[1]) * f, a[2] + (b[2] - a[2]) * f];
        const p = t % 1;
        let c: [number, number, number], dayF: number, starA = 0;
        if (p < 0.45) { c = day; dayF = 1; }
        else if (p < 0.55) { const f = (p - 0.45) / 0.1; c = mix(day, mix(sunset, night, f), f); dayF = 1 - f * 0.82; starA = f; }
        else if (p < 0.9) { c = night; dayF = 0.18; starA = 1; }
        else { const f = (p - 0.9) / 0.1; c = mix(night, day, f); dayF = 0.18 + f * 0.82; starA = 1 - f; }
        return { c, dayF, starA };
    }

    let raf = 0, last = performance.now();
    let timeOfDay = 0.12; // morning
    const DAY_LEN = 600;  // seconds for a full day

    function frame(now: number) {
        raf = requestAnimationFrame(frame);
        const dt = Math.min(0.05, (now - last) / 1000);
        last = now;
        const k = 1 - Math.exp(-dt * 15);
        player.yaw += (cam.yaw - player.yaw) * k;
        player.pitch += (cam.pitch - player.pitch) * k;
        step(dt);
        timeOfDay = (timeOfDay + dt / DAY_LEN) % 1;
        const s = sky(timeOfDay);
        hooks.onDay(s.dayF);

        const w = canvas.clientWidth, h = canvas.clientHeight;
        const dpr = Math.min(devicePixelRatio || 1, dprCap);
        if (canvas.width !== (w * dpr | 0) || canvas.height !== (h * dpr | 0)) {
            canvas.width = w * dpr | 0; canvas.height = h * dpr | 0;
        }
        gl.viewport(0, 0, canvas.width, canvas.height);
        gl.clearColor(s.c[0], s.c[1], s.c[2], 1);
        gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);

        const ex = player.x, ey = player.y + EYE, ez = player.z;
        const cp = Math.cos(player.pitch), sp = Math.sin(player.pitch);
        const syw = Math.sin(player.yaw), cyw = Math.cos(player.yaw);
        const fwd = [-syw * cp, sp, -cyw * cp];
        const proj = mat4Perspective(1.3, canvas.width / Math.max(1, canvas.height), 0.1, 300);
        const view = mat4LookAt([ex, ey, ez], [ex + fwd[0], ey + fwd[1], ez + fwd[2]], [0, 1, 0]);
        const mvp = mat4Mul(proj, view);

        // world
        gl.useProgram(prog);
        gl.uniformMatrix4fv(loc.uMVP, false, mvp);
        gl.uniform3f(loc.uCam, ex, ey, ez);
        gl.uniform1i(loc.uAtlas, 0);
        gl.uniform3f(loc.uFog, s.c[0], s.c[1], s.c[2]);
        gl.uniform1f(loc.uNear, 26); gl.uniform1f(loc.uFar, 60);
        gl.uniform1f(loc.uDay, s.dayF);
        gl.enableVertexAttribArray(loc.aPos);
        gl.enableVertexAttribArray(loc.aUV);
        gl.enableVertexAttribArray(loc.aLight);
        gl.enableVertexAttribArray(loc.aGlow);
        gl.disable(gl.BLEND);
        gl.uniform1f(loc.uAlpha, 1);
        for (const row of opaque) for (const m of row) {
            if (!m.count || !m.buf || !m.ibuf) continue;
            gl.bindBuffer(gl.ARRAY_BUFFER, m.buf);
            gl.vertexAttribPointer(loc.aPos, 3, gl.FLOAT, false, 28, 0);
            gl.vertexAttribPointer(loc.aUV, 2, gl.FLOAT, false, 28, 12);
            gl.vertexAttribPointer(loc.aLight, 1, gl.FLOAT, false, 28, 20);
            gl.vertexAttribPointer(loc.aGlow, 1, gl.FLOAT, false, 28, 24);
            gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, m.ibuf);
            gl.drawElements(gl.TRIANGLES, m.count, gl.UNSIGNED_INT, 0);
        }
        gl.enable(gl.BLEND);
        gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA);
        gl.depthMask(false);
        gl.uniform1f(loc.uAlpha, 0.8);
        for (const row of trans) for (const m of row) {
            if (!m.count || !m.buf || !m.ibuf) continue;
            gl.bindBuffer(gl.ARRAY_BUFFER, m.buf);
            gl.vertexAttribPointer(loc.aPos, 3, gl.FLOAT, false, 28, 0);
            gl.vertexAttribPointer(loc.aUV, 2, gl.FLOAT, false, 28, 12);
            gl.vertexAttribPointer(loc.aLight, 1, gl.FLOAT, false, 28, 20);
            gl.vertexAttribPointer(loc.aGlow, 1, gl.FLOAT, false, 28, 24);
            gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, m.ibuf);
            gl.drawElements(gl.TRIANGLES, m.count, gl.UNSIGNED_INT, 0);
        }
        gl.depthMask(true);
        gl.disable(gl.BLEND);

        // stars at night
        if (s.starA > 0.02) {
            gl.useProgram(flatProg);
            gl.uniformMatrix4fv(loc.fMVP, false, mvp);
            gl.uniform4f(loc.fColor, 1, 1, 1, s.starA * 0.9);
            gl.enable(gl.BLEND);
            gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA);
            gl.bindBuffer(gl.ARRAY_BUFFER, starBuf);
            gl.enableVertexAttribArray(loc.fAPos);
            gl.vertexAttribPointer(loc.fAPos, 3, gl.FLOAT, false, 12, 0);
            gl.drawArrays(gl.POINTS, 0, 220);
            gl.disableVertexAttribArray(loc.fAPos);
            gl.disable(gl.BLEND);
        }

        // selection outline
        const hit = raycast();
        if (hit) {
            const e = 0.002, { hx, hy, hz } = hit;
            const v: number[] = [];
            const edge = (a: number[], b: number[]) => { v.push(hx + a[0], hy + a[1], hz + a[2], hx + b[0], hy + b[1], hz + b[2]); };
            const cs = [[0, 0, 0], [1, 0, 0], [1, 1, 0], [0, 1, 0], [0, 0, 1], [1, 0, 1], [1, 1, 1], [0, 1, 1]];
            const es = [[0, 1], [1, 2], [2, 3], [3, 0], [4, 5], [5, 6], [6, 7], [7, 4], [0, 4], [1, 5], [2, 6], [3, 7]];
            for (const [a, b] of es) edge(cs[a], cs[b]);
            const grown = v.map(val => val); // keep simple, no expansion
            void e;
            gl.useProgram(flatProg);
            gl.uniformMatrix4fv(loc.fMVP, false, mvp);
            gl.uniform4f(loc.fColor, 0.1, 0.1, 0.1, 0.9);
            gl.bindBuffer(gl.ARRAY_BUFFER, selBuf);
            gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(grown), gl.DYNAMIC_DRAW);
            gl.enableVertexAttribArray(loc.fAPos);
            gl.vertexAttribPointer(loc.fAPos, 3, gl.FLOAT, false, 12, 0);
            gl.drawArrays(gl.LINES, 0, grown.length / 3);
            gl.disableVertexAttribArray(loc.fAPos);
        }

        // neighbours in Town
        if (npcs.length) {
            const dim = 0.25 + 0.75 * s.dayF;
            const nv: number[] = [];
            const parts: { off: number; col: [number, number, number] }[] = [];
            for (const n of npcs) {
                const corner = (u: number, v: number, w: number) => npcPoint(n, u, v, w);
                const swing = n.moving ? Math.sin(n.phase) * 0.11 : 0;
                const add = (col: [number, number, number], u0: number, v0: number, w0: number, u1: number, v1: number, w1: number) => {
                    parts.push({ off: nv.length / 3, col: [col[0] * dim, col[1] * dim, col[2] * dim] });
                    pushBoxAt(nv, corner, u0, v0, w0, u1, v1, w1);
                };
                add(n.def.pants, -0.16, 0, -0.10 + swing, -0.03, 0.55, 0.10 + swing);   // left leg
                add(n.def.pants, 0.03, 0, -0.10 - swing, 0.16, 0.55, 0.10 - swing);     // right leg
                add(n.def.shirt, -0.21, 0.55, -0.12, 0.21, 1.10, 0.12);                 // body
                add(n.def.shirt, -0.32, 0.60, -0.08 - swing, -0.21, 1.08, 0.08 - swing); // left arm
                if (n.wave > 0) add(n.def.shirt, 0.21, 0.95, -0.08, 0.32, 1.45, 0.08);  // waving arm up
                else add(n.def.shirt, 0.21, 0.60, -0.08 + swing, 0.32, 1.08, 0.08 + swing); // right arm
                add(n.def.skin, -0.17, 1.10, -0.15, 0.17, 1.44, 0.15);                  // head
                add(n.def.hair, -0.19, 1.38, -0.17, 0.19, 1.52, 0.17);                  // hair
            }
            gl.useProgram(flatProg);
            gl.uniformMatrix4fv(loc.fMVP, false, mvp);
            gl.bindBuffer(gl.ARRAY_BUFFER, npcBuf);
            gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(nv), gl.DYNAMIC_DRAW);
            gl.enableVertexAttribArray(loc.fAPos);
            gl.vertexAttribPointer(loc.fAPos, 3, gl.FLOAT, false, 12, 0);
            for (const p of parts) {
                gl.uniform4f(loc.fColor, p.col[0], p.col[1], p.col[2], 1);
                gl.drawArrays(gl.TRIANGLES, p.off, 36);
            }
            gl.disableVertexAttribArray(loc.fAPos);
        }

        // first-person hand in the chosen character's colours
        {
            const me = CHARACTERS.find(c => c.id === characterId) || CHARACTERS[0];
            const dim = 0.35 + 0.65 * s.dayF;
            const bob = player.onGround && Math.hypot(player.vx, player.vz) > 0.5 ? Math.sin(bobPhase) * 0.025 : 0;
            const hv: number[] = [];
            const corner = (u: number, v: number, w: number): [number, number, number] => [u, v + bob, w];
            const parts: { off: number; col: [number, number, number] }[] = [];
            const add = (col: [number, number, number], u0: number, v0: number, w0: number, u1: number, v1: number, w1: number) => {
                parts.push({ off: hv.length / 3, col: [col[0] * dim, col[1] * dim, col[2] * dim] });
                pushBoxAt(hv, corner, u0, v0, w0, u1, v1, w1);
            };
            // clip-space box (identity MVP), so the hand sits bottom-right at any aspect
            add(me.shirt, 0.10, -1.00, 0.00, 0.26, -0.80, 0.20);   // sleeve
            add(me.skin, 0.11, -0.84, -0.10, 0.25, -0.70, 0.10);   // hand
            if (tool !== 'hand') {
                const wood: [number, number, number] = [0.62, 0.44, 0.24];
                const steel: [number, number, number] = tool === 'axe' ? [0.58, 0.62, 0.70] : [0.78, 0.82, 0.88];
                add(wood, 0.165, -0.76, -0.03, 0.205, -0.34, 0.03);                     // handle
                if (tool === 'axe') add(steel, 0.075, -0.40, -0.05, 0.215, -0.30, 0.05);  // blade
                else {
                    add(steel, 0.055, -0.40, -0.05, 0.245, -0.345, 0.05);                 // pick head
                    add(steel, 0.245, -0.375, -0.05, 0.30, -0.325, 0.05);                 // pick point
                    add(steel, 0.00, -0.375, -0.05, 0.055, -0.325, 0.05);                 // pick point
                }
            }
            gl.clear(gl.DEPTH_BUFFER_BIT);
            gl.useProgram(flatProg);
            gl.uniformMatrix4fv(loc.fMVP, false, new Float32Array([1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1]));
            gl.bindBuffer(gl.ARRAY_BUFFER, npcBuf);
            gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(hv), gl.DYNAMIC_DRAW);
            gl.enableVertexAttribArray(loc.fAPos);
            gl.vertexAttribPointer(loc.fAPos, 3, gl.FLOAT, false, 12, 0);
            for (const p of parts) {
                gl.uniform4f(loc.fColor, p.col[0], p.col[1], p.col[2], 1);
                gl.drawArrays(gl.TRIANGLES, p.off, 36);
            }
            gl.disableVertexAttribArray(loc.fAPos);
        }
    }
    raf = requestAnimationFrame(frame);


    const handle: GameHandle = {
        setMove: (x, z) => { move.x = x; move.z = z; },
        look: (dx, dy) => {
            cam.yaw -= dx * 0.005 * sens;
            cam.pitch = clampPitch(cam.pitch + (invertY ? 1 : -1) * dy * 0.005 * sens);
            // dragging while tilted moves the view the tilt is measured from
            if (tiltOn) tiltBase = { yaw: cam.yaw - tiltOff.yaw, pitch: cam.pitch - tiltOff.pitch };
        },
        setJump: d => { jumpHeld = d; },
        setDown: d => { downHeld = d; },
        toggleFly,
        setMode, getMode: () => mode,
        setSensitivity: v => { sens = Math.max(0.3, Math.min(3, v)); },
        setInvertY: on => { invertY = on; },
        setAutoJump: on => { autoJump = on; },
        setQuality: q => { dprCap = q === 'smooth' ? 1 : 2; hooks.onHint(q === 'smooth' ? 'Graphics: smooth (faster).' : 'Graphics: sharp.'); },
        setSound: on => { audio.setMuted(!on); hooks.onHint(on ? 'Sound on.' : 'Sound off.'); },
        setMine: d => { mineHeld = d; if (d) { mineOnce(); mineTimer = 0; } },
        mineOnce, placeOnce,
        select: i => { if (i >= 0 && i < HOTBAR_META.length) { selected = i; pushInv(); audio.tick(); } },
        craft, saveCode, loadCode, newWorld, sleep, isBedNear: () => bedNear,
        setTool: (t: ToolId) => {
            if (t === 'axe' && !owned.axe) { hooks.onHint('Make the axe first: 2 stone.'); audio.err(); return; }
            if (t === 'pick' && !owned.pick) { hooks.onHint('Make the pickaxe first: 2 wood and 1 stone.'); audio.err(); return; }
            tool = t;
            pushInv();
            hooks.onHint(t === 'hand' ? 'Empty hands.' : (TOOLS.find(x => x.id === t) as { name: string }).name + ' in hand.');
            audio.tick();
        },
        cycleTool: () => {
            const have = TOOLS.filter(x => x.id === 'hand' || (x.id === 'axe' && owned.axe) || (x.id === 'pick' && owned.pick));
            const at = have.findIndex(x => x.id === tool);
            const next = have[(at + 1) % have.length];
            tool = next.id;
            pushInv();
            hooks.onHint(next.id === 'hand' ? 'Empty hands.' : next.name + ' in hand.');
            audio.tick();
        },
        getTool: () => tool,
        getTools: () => ({ ...owned }),
        setTiltEnabled: (on: boolean) => {
            tiltOn = on;
            tiltBase = { yaw: cam.yaw, pitch: cam.pitch };
            tiltOff = { yaw: 0, pitch: 0 };
        },
        setTilt: (yawOffset: number, pitchOffset: number) => {
            if (!tiltOn) return;
            tiltOff = { yaw: yawOffset, pitch: pitchOffset };
            cam.yaw = tiltBase.yaw + yawOffset;
            cam.pitch = clampPitch(tiltBase.pitch + pitchOffset);
        },
        setCharacter: (id: string) => {
            if (!CHARACTERS.some(c => c.id === id)) return;
            characterId = id;
            spawnNpcs();
        },
        getCharacter: () => characterId,
        unlockAudio: () => audio.unlock(),
        isFlying: () => player.fly,
        stop: () => {
            cancelAnimationFrame(raf);
            window.removeEventListener('keydown', onKeyDown);
            window.removeEventListener('keyup', onKeyUp);
            document.removeEventListener('mousemove', onMouseMove);
            canvas.removeEventListener('mousedown', onMouseDown);
            window.removeEventListener('mouseup', onMouseUp);
            canvas.removeEventListener('contextmenu', onCtx);
            if (locked() && document.exitPointerLock) document.exitPointerLock();
        },
    };
    return handle;
     }
