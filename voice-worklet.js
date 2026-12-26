// Hands the microphone's own samples, unchanged, to friends.js.
class MicRaw extends AudioWorkletProcessor {
  constructor() { super(); this.out = new Float32Array(1024); this.k = 0; }
  process(inputs) {
    const [x, y] = inputs[0]; if (!x) return true;
    for (let i = 0; i < x.length; i++) { this.out[this.k++] = y ? (x[i] + y[i]) / 2 : x[i]; if (this.k === 1024) { this.port.postMessage(this.out); this.k = 0; } }
    return true;
  }
}
registerProcessor('micraw', MicRaw);
