// =============================================================================
// Motor de Áudio Nativo (Web Audio API + Web Speech API en-US)
// Funciona 100% offline sem arquivos externos de MP3/WAV
// =============================================================================

window.MemoryAudio = (function () {
  let ctx = null;
  let muted = false;

  function ensureContext() {
    if (!ctx && (window.AudioContext || window.webkitAudioContext)) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      ctx = new AudioCtx();
    }
    if (ctx && ctx.state === "suspended") {
      ctx.resume().catch(() => {});
    }
  }

  function tone(freq, duration, type, volume, delay) {
    if (muted) return;
    ensureContext();
    if (!ctx) return;

    const now = ctx.currentTime + (delay || 0);
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type || "triangle";
    osc.frequency.setValueAtTime(freq, now);

    gain.gain.setValueAtTime(volume || 0.12, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + duration);

    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + duration);
  }

  function playHit() {
    tone(523.25, 0.1, "triangle", 0.14, 0);
    tone(659.25, 0.14, "triangle", 0.14, 0.08);
  }

  function playError() {
    tone(220, 0.14, "sawtooth", 0.08, 0);
    tone(175, 0.18, "sawtooth", 0.08, 0.1);
  }

  function playVictory() {
    tone(523.25, 0.12, "triangle", 0.14, 0);
    tone(659.25, 0.12, "triangle", 0.14, 0.1);
    tone(783.99, 0.14, "triangle", 0.15, 0.2);
    tone(1046.5, 0.3, "triangle", 0.16, 0.32);
  }

  function speakEnglish(text) {
    if (muted || !("speechSynthesis" in window)) return;
    try {
      window.speechSynthesis.cancel();
      const utter = new SpeechSynthesisUtterance(text);
      utter.lang = "en-US";
      utter.rate = 0.92;
      window.speechSynthesis.speak(utter);
    } catch (_) {
      // Silencioso caso o navegador bloqueie TTS
    }
  }

  function toggleMute() {
    muted = !muted;
    return muted;
  }

  function isMuted() {
    return muted;
  }

  return {
    playHit,
    playError,
    playVictory,
    speakEnglish,
    toggleMute,
    isMuted
  };
})();
