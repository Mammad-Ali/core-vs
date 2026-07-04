/**
 * Mock hardware database — CORE//VS
 * Figures are representative of public launch specs and typical
 * review benchmarks; embedded so the app runs fully offline.
 */

export const CPUS = [
  {
    id: 'cpu-14900k',
    brand: 'Intel',
    name: 'Core i9-14900K',
    tier: 'Enthusiast Flagship · Q4 2023',
    specs: {
      cores: 24,
      threads: 32,
      coreLayout: '8P + 16E',
      baseClock: 3.2,
      boostClock: 6.0,
      architecture: 'Raptor Lake Refresh',
      cacheMB: 36,
      tdp: 253,
      node: 'Intel 7 (10nm)',
      nodeNm: 10,
    },
    benchmarks: { singleCore: 2352, multiCore: 40522, gamingIndex: 97 },
  },
  {
    id: 'cpu-285k',
    brand: 'Intel',
    name: 'Core Ultra 9 285K',
    tier: 'Next-Gen Flagship · Q4 2024',
    specs: {
      cores: 24,
      threads: 24,
      coreLayout: '8P + 16E',
      baseClock: 3.7,
      boostClock: 5.7,
      architecture: 'Arrow Lake',
      cacheMB: 36,
      tdp: 250,
      node: 'TSMC N3B (3nm)',
      nodeNm: 3,
    },
    benchmarks: { singleCore: 2453, multiCore: 43449, gamingIndex: 93 },
  },
  {
    id: 'cpu-7800x3d',
    brand: 'AMD',
    name: 'Ryzen 7 7800X3D',
    tier: 'Gaming Champion · Q2 2023',
    specs: {
      cores: 8,
      threads: 16,
      coreLayout: '8× Zen 4',
      baseClock: 4.2,
      boostClock: 5.0,
      architecture: 'Zen 4 · 3D V-Cache',
      cacheMB: 96,
      tdp: 120,
      node: 'TSMC 5nm',
      nodeNm: 5,
    },
    benchmarks: { singleCore: 1789, multiCore: 18211, gamingIndex: 100 },
  },
  {
    id: 'cpu-7950x3d',
    brand: 'AMD',
    name: 'Ryzen 9 7950X3D',
    tier: 'Hybrid Flagship · Q1 2023',
    specs: {
      cores: 16,
      threads: 32,
      coreLayout: '16× Zen 4',
      baseClock: 4.2,
      boostClock: 5.7,
      architecture: 'Zen 4 · 3D V-Cache',
      cacheMB: 128,
      tdp: 162,
      node: 'TSMC 5nm',
      nodeNm: 5,
    },
    benchmarks: { singleCore: 2022, multiCore: 38652, gamingIndex: 98 },
  },
  {
    id: 'cpu-14700k',
    brand: 'Intel',
    name: 'Core i7-14700K',
    tier: 'Performance Sweet Spot · Q4 2023',
    specs: {
      cores: 20,
      threads: 28,
      coreLayout: '8P + 12E',
      baseClock: 3.4,
      boostClock: 5.6,
      architecture: 'Raptor Lake Refresh',
      cacheMB: 33,
      tdp: 253,
      node: 'Intel 7 (10nm)',
      nodeNm: 10,
    },
    benchmarks: { singleCore: 2231, multiCore: 35104, gamingIndex: 94 },
  },
]

export const GPUS = [
  {
    id: 'gpu-4090',
    brand: 'NVIDIA',
    name: 'GeForce RTX 4090',
    tier: 'Halo Product · Q4 2022',
    specs: {
      vramGB: 24,
      vramType: 'GDDR6X',
      boostClock: 2.52,
      busWidth: 384,
      rtCores: 128,
      tgp: 450,
      architecture: 'Ada Lovelace',
    },
    fps: { cyberpunk: 135, warzone: 178, alanwake: 96 },
  },
  {
    id: 'gpu-4080s',
    brand: 'NVIDIA',
    name: 'GeForce RTX 4080 Super',
    tier: '4K Powerhouse · Q1 2024',
    specs: {
      vramGB: 16,
      vramType: 'GDDR6X',
      boostClock: 2.55,
      busWidth: 256,
      rtCores: 80,
      tgp: 320,
      architecture: 'Ada Lovelace',
    },
    fps: { cyberpunk: 105, warzone: 152, alanwake: 74 },
  },
  {
    id: 'gpu-7900xtx',
    brand: 'AMD',
    name: 'Radeon RX 7900 XTX',
    tier: 'RDNA 3 Flagship · Q4 2022',
    specs: {
      vramGB: 24,
      vramType: 'GDDR6',
      boostClock: 2.5,
      busWidth: 384,
      rtCores: 96,
      tgp: 355,
      architecture: 'RDNA 3',
    },
    fps: { cyberpunk: 98, warzone: 157, alanwake: 61 },
  },
  {
    id: 'gpu-4070tis',
    brand: 'NVIDIA',
    name: 'GeForce RTX 4070 Ti Super',
    tier: '1440p Elite · Q1 2024',
    specs: {
      vramGB: 16,
      vramType: 'GDDR6X',
      boostClock: 2.61,
      busWidth: 256,
      rtCores: 66,
      tgp: 285,
      architecture: 'Ada Lovelace',
    },
    fps: { cyberpunk: 84, warzone: 129, alanwake: 58 },
  },
  {
    id: 'gpu-7800xt',
    brand: 'AMD',
    name: 'Radeon RX 7800 XT',
    tier: '1440p Value King · Q3 2023',
    specs: {
      vramGB: 16,
      vramType: 'GDDR6',
      boostClock: 2.43,
      busWidth: 256,
      rtCores: 60,
      tgp: 263,
      architecture: 'RDNA 3',
    },
    fps: { cyberpunk: 62, warzone: 104, alanwake: 41 },
  },
]

export const DB = { cpu: CPUS, gpu: GPUS }

export const MAX_SLOTS = 4

export const BRAND_STYLES = {
  Intel: {
    dot: '#38bdf8',
    chip: 'border-sky-400/30 bg-sky-400/10 text-sky-300',
    line: 'via-sky-400/70',
  },
  AMD: {
    dot: '#fb923c',
    chip: 'border-orange-400/30 bg-orange-400/10 text-orange-300',
    line: 'via-orange-400/70',
  },
  NVIDIA: {
    dot: '#a3e635',
    chip: 'border-lime-400/30 bg-lime-400/10 text-lime-300',
    line: 'via-lime-400/70',
  },
}
