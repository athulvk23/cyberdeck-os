# ⚡ OmniOS // Cyberdeck 2088

> **A high-performance Cyberpunk Web Operating System & AI Simulation Suite**  
> Built with zero external CDN dependencies, 100% mathematical Web Audio synthesis, multi-layer canvas physics engines, interactive cyber-defense minigame, and responsive window manager.

---

## 🎯 What it is for

A playful showcase of what a browser can do with plain HTML, CSS and JavaScript: a desktop with draggable windows, a synthesizer, physics simulations, a game and a terminal, with no frameworks or packages to install.

**Try it:** https://athulvk23.github.io/cyberdeck-os/ (works on phones too)

## 📸 Screenshots

**Desktop and terminal**

![Desktop and terminal](docs/screenshots/cyberdeck-1-desktop.png)

**Matrix Breach game**

![Matrix Breach game](docs/screenshots/cyberdeck-2-matrix.png)

**AlgoLife Lab**

![AlgoLife Lab](docs/screenshots/cyberdeck-3-algolife.png)

**On a phone**

![Three apps on a phone](docs/screenshots/cyberdeck-4-phone.png)

---

## 🚀 Key Highlights & Capabilities

OmniOS 2088 demonstrates the power of autonomous agentic architecture, combining modern UI engineering, real-time physics simulations, digital signal processing (DSP), cellular automata, and interactive games into a cohesive, fluid desktop environment.

### 🌟 Built-in Applications

1. **⚡ Neural Nexus Simulator**
   - **Quantum Neural Net Mode**: Real-time visualization of multi-layer perceptron topology with kinetic forward/backward propagation pulses, node charges, and dynamic synaptic plasticity.
   - **Gravity Vortex (N-Body Physics)**: 450+ particle gravity simulation responding to celestial attraction, orbital momentum, and cursor gravitational forces.
   - **Matrix Rain**: Streaming Katakana and cyber-hex glyphs with phosphor trailing fade.

2. **🎹 CyberSynth 84 (Web Audio Synthesizer)**
   - 2-octave polyphonic synthesizer playable with mouse or QWERTY keyboard (`A`-`L`).
   - Multiple waveforms: Sawtooth, Square, Triangle, Sine.
   - Lowpass Biquad Filter with Cutoff Frequency and Resonance (Q) controls.
   - ADSR Envelope generator (Attack and Release shaping).
   - Real-time Neon Oscilloscope and FFT Time-Domain visualizer.
   - Cyberpunk Arpeggiator Sequencer with presets (*Blade Runner Bass*, *Neon Horizon*, *Cyber Chase*).

3. **🛡️ Matrix Breach (Hacking Minigame)**
   - Arcade-style cyber-intrusion defense against corporate security systems.
   - Deflect cascading intrusion probes with an agile paddle and fire counter-lasers.
   - Dynamic score tracking, integrity levels, multi-tiered security layer progression.

4. **💻 QuikShell CLI Terminal**
   - Interactive UNIX-style shell with command history buffer (`Up`/`Down` arrows).
   - Built-in commands: `help`, `sysinfo` (live telemetry API), `matrix`, `synth <freq> [wave]`, `calc <expr>`, `benchmark` (client compute speed test), `scan`, `cat`, `theme`, `clear`.

5. **🧬 AlgoLife Lab (Cellular Automata)**
   - 55x35 interactive cellular evolution grid running Conway's Game of Life.
   - Interactive drawing mode (seed cells with mouse clicks and drags).
   - Pre-loaded patterns including Gosper Glider Gun and randomized quantum seeds.
   - Generation and living cell telemetry.

---

## 🕹️ Desktop Shortcuts

| Hotkey | Action |
| :--- | :--- |
| `Alt + 1` | Launch / Focus Neural Nexus |
| `Alt + 2` | Launch / Focus CyberSynth 84 |
| `Alt + 3` | Launch / Focus Matrix Breach |
| `Alt + 4` | Launch / Focus QuikShell CLI |
| `Alt + 5` | Launch / Focus AlgoLife Lab |
| `Alt + T` | Cycle Desktop Themes (Cyberpunk / Matrix / Synthwave) |
| `Esc` | Close Start Menu |

---

## 🛠️ Running Locally

OmniOS is powered by a zero-dependency Node.js HTTP server.

```bash
# You need Node.js 18 or newer; there is nothing to install.
# 1. Run automated test suite
npm test

# 2. Launch the local server
npm start
```

Access the desktop environment in your browser at:
**`http://localhost:8080`**

Or query the live host telemetry API directly at:
**`http://localhost:8080/api/sysinfo`**

The server listens on this computer only. Set `HOST=0.0.0.0` to share it on your network; `/api/sysinfo` then shows your computer's name and hardware to others.

---

## 🖱️ How to use it

1. Double-click a desktop icon, or press `Alt + 1` to `Alt + 5`, to open an app. Drag windows by their title bar, with a mouse or a finger. Your theme is remembered.
2. In **QuikShell**, type `help` to list the commands, for example `calc (2+3)*4`.
3. In **CyberSynth 84**, play with the mouse or keys `A` to `L`.
4. In **AlgoLife Lab**, draw cells with the mouse and press **Start Evolution**.

---

## 🤖 AI used

**Inside the app:** none. The "AI" and network scans are visual simulations; nothing on your network is scanned.

**To build it:** Google Antigravity (the original package listed "Antigravity Agent" as its author), then [Claude Code](https://claude.com/claude-code) with Claude Opus 5.6 to secure the local server, add the server tests and prepare this documentation.
