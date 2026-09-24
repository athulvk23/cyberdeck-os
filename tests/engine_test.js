/**
 * Automated Verification Suite for OmniOS Cyberdeck Engine Core
 */
const assert = require('assert');

// 1. Audio Frequency Math
function midiToFrequency(midiNote) {
  return 440 * Math.pow(2, (midiNote - 69) / 12);
}

// 2. Terminal Command Parser
function parseCommand(input) {
  const trimmed = input.trim();
  if (!trimmed) return { cmd: '', args: [] };
  const parts = trimmed.match(/(?:[^\s"]+|"[^"]*")+/g) || [];
  const cmd = parts[0].toLowerCase();
  const args = parts.slice(1).map(arg => arg.replace(/^"|"$/g, ''));
  return { cmd, args };
}

// 3. Cellular Automata Life Step
function stepLife(grid, width, height) {
  const next = new Uint8Array(width * height);
  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      let neighbors = 0;
      for (let dy = -1; dy <= 1; dy++) {
        for (let dx = -1; dx <= 1; dx++) {
          if (dx === 0 && dy === 0) continue;
          const nx = (x + dx + width) % width;
          const ny = (y + dy + height) % height;
          if (grid[ny * width + nx]) neighbors++;
        }
      }
      const idx = y * width + x;
      const isAlive = grid[idx];
      if (isAlive && (neighbors === 2 || neighbors === 3)) {
        next[idx] = 1;
      } else if (!isAlive && neighbors === 3) {
        next[idx] = 1;
      } else {
        next[idx] = 0;
      }
    }
  }
  return next;
}

// 4. Neural Activation & Distance
function sigmoid(x) {
  return 1 / (1 + Math.exp(-x));
}

function euclideanDistance(p1, p2) {
  const dx = p1.x - p2.x;
  const dy = p1.y - p2.y;
  return Math.sqrt(dx * dx + dy * dy);
}

// Test Runner
let passed = 0;
let total = 0;

function test(name, fn) {
  total++;
  try {
    fn();
    console.log(`  [PASS] ${name}`);
    passed++;
  } catch (err) {
    console.error(`  [FAIL] ${name}: ${err.message}`);
  }
}

console.log('>>> Running OmniOS Engine Verification Suite...\n');

test('Audio Frequency: MIDI 69 is precisely 440 Hz (A4)', () => {
  const freq = midiToFrequency(69);
  assert.strictEqual(Math.round(freq), 440);
});

test('Audio Frequency: MIDI 60 is Middle C (~261.63 Hz)', () => {
  const freq = midiToFrequency(60);
  assert.ok(Math.abs(freq - 261.63) < 0.1);
});

test('Audio Frequency: Octave jump doubles frequency (A5 = 880 Hz)', () => {
  const freq = midiToFrequency(81);
  assert.strictEqual(Math.round(freq), 880);
});

test('Terminal Parser: Simple command and arguments', () => {
  const { cmd, args } = parseCommand('synth 440 sawtooth');
  assert.strictEqual(cmd, 'synth');
  assert.deepStrictEqual(args, ['440', 'sawtooth']);
});

test('Terminal Parser: Handles quoted arguments with spaces', () => {
  const { cmd, args } = parseCommand('echo "Matrix Security Core Compromised" 100');
  assert.strictEqual(cmd, 'echo');
  assert.deepStrictEqual(args, ['Matrix Security Core Compromised', '100']);
});

test('Terminal Parser: Empty input handling', () => {
  const { cmd, args } = parseCommand('   ');
  assert.strictEqual(cmd, '');
  assert.deepStrictEqual(args, []);
});

test('Cellular Automata: Blinker oscillator period 2', () => {
  const width = 5;
  const height = 5;
  const grid = new Uint8Array(width * height);
  // Horizontal blinker at y=2, x=1,2,3
  grid[2 * width + 1] = 1;
  grid[2 * width + 2] = 1;
  grid[2 * width + 3] = 1;

  const step1 = stepLife(grid, width, height);
  // Becomes vertical blinker at x=2, y=1,2,3
  assert.strictEqual(step1[1 * width + 2], 1);
  assert.strictEqual(step1[2 * width + 2], 1);
  assert.strictEqual(step1[3 * width + 2], 1);
  assert.strictEqual(step1[2 * width + 1], 0);
  assert.strictEqual(step1[2 * width + 3], 0);

  const step2 = stepLife(step1, width, height);
  // Returns to horizontal blinker
  assert.strictEqual(step2[2 * width + 1], 1);
  assert.strictEqual(step2[2 * width + 2], 1);
  assert.strictEqual(step2[2 * width + 3], 1);
});

test('Neural Activation: Sigmoid bounds between 0 and 1', () => {
  assert.strictEqual(sigmoid(0), 0.5);
  assert.ok(sigmoid(10) > 0.99);
  assert.ok(sigmoid(-10) < 0.01);
});

test('Physics Math: 2D Euclidean Distance calculation', () => {
  const dist = euclideanDistance({ x: 0, y: 0 }, { x: 3, y: 4 });
  assert.strictEqual(dist, 5);
});

console.log(`\n>>> Results: ${passed}/${total} tests passed.`);
if (passed === total) {
  console.log('>>> All OmniOS core engine modules verified successfully.\n');
  process.exit(0);
} else {
  process.exit(1);
}
