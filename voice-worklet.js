// Turns the microphone into 16 kHz pieces of a fifth of a second for friends.js.
class Mic16 extends AudioWorkletProcessor {
  constructor() { super(); this.step = sampleRate / 16000; this.at = 0; this.sum = 0; this.n = 0; this.out = new Float32Array(3200); this.k = 0; }
  process(inputs) {
    const x = inputs[0][0]; if (!x) return true;
    for (let i = 0; i < x.length; i++) {
      this.sum += x[i]; this.n++; this.at++;
      if (this.at >= this.step) { this.at -= this.step; this.out[this.k++] = this.sum / this.n; this.sum = this.n = 0; if (this.k === 3200) { this.port.postMessage(this.out); this.k = 0; } }
    }
    return true;
  }
}
registerProcessor('mic16', Mic16);
