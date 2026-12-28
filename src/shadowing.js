// Privacy-first local browser voice recorder for speaking shadowing.
// Audio stays strictly in memory on the user's device; zero uploads or external calls.
import {at} from './active-i18n.js?v=1.2.1';

export class ShadowingRecorder {
  constructor() {
    this.recorder = null;
    this.stream = null;
    this.chunks = [];
    this.blobUrl = null;
    this.audio = null;
    this.recording = false;
  }

  isSupported() {
    return typeof navigator !== 'undefined' && Boolean(navigator.mediaDevices?.getUserMedia) && typeof MediaRecorder !== 'undefined';
  }

  async start() {
    if (!this.isSupported()) throw new Error(at('micDeniedMsg'));
    this.stopPlayback();
    this.stream = await navigator.mediaDevices.getUserMedia({audio: true});
    this.chunks = [];
    this.recorder = new MediaRecorder(this.stream);
    this.recorder.addEventListener('dataavailable', e => {
      if (e.data && e.data.size > 0) this.chunks.push(e.data);
    });
    this.recorder.start();
    this.recording = true;
  }

  stop() {
    return new Promise(resolve => {
      if (!this.recorder || !this.recording) {
        this.recording = false;
        resolve(this.blobUrl);
        return;
      }
      this.recorder.addEventListener('stop', () => {
        this.cleanupStream();
        if (this.blobUrl) URL.revokeObjectURL(this.blobUrl);
        const blob = new Blob(this.chunks, {type: this.recorder?.mimeType || 'audio/webm'});
        this.blobUrl = blob.size ? URL.createObjectURL(blob) : null;
        this.recording = false;
        resolve(this.blobUrl);
      }, {once: true});
      this.recorder.stop();
    });
  }

  play() {
    if (!this.blobUrl) return false;
    this.stopPlayback();
    this.audio = new Audio(this.blobUrl);
    this.audio.play().catch(() => {});
    return true;
  }

  stopPlayback() {
    if (this.audio) {
      this.audio.pause();
      this.audio = null;
    }
  }

  cleanupStream() {
    if (this.stream) {
      this.stream.getTracks().forEach(track => track.stop());
      this.stream = null;
    }
  }

  dispose() {
    this.stopPlayback();
    if (this.recorder && this.recording) {
      try { this.recorder.stop(); } catch {}
    }
    this.recording = false;
    this.cleanupStream();
    if (this.blobUrl) {
      URL.revokeObjectURL(this.blobUrl);
      this.blobUrl = null;
    }
  }
}

export function renderShadowingWidget(recorder) {
  const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  return `<div class="shadowing-box" data-shadowing>
    <div>
      <h3>${esc(at('shadowTitle'))}</h3>
      <p class="small muted">${esc(at('shadowSub'))}</p>
    </div>
    <div class="ap-actions">
      <button type="button" class="${recorder.recording ? 'primary recording' : 'secondary'}" data-shadow-toggle>${esc(recorder.recording ? at('stopBtn') : at('recordBtn'))}</button>
      <button type="button" class="secondary" data-shadow-play ${recorder.blobUrl && !recorder.recording ? '' : 'disabled'}>${esc(at('playMineBtn'))}</button>
    </div>
    <p class="small muted" id="shadow-status" role="status"></p>
  </div>`;
}
