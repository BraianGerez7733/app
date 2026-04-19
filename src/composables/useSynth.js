import { ref } from 'vue';

let audioCtx = null;
let masterGain = null;

export function useSynth() {
  const isReady = ref(false);

  const initAudio = () => {
    if (!audioCtx) {
      audioCtx = new (window.AudioContext || window.webkitAudioContext)();
      
      // Master volume para prevenir saturación real al tocar las 8 teclas juntas (clipping hardware)
      masterGain = audioCtx.createGain();
      // Permite un margen limpio para las 8 frecuencias sumadas
      masterGain.gain.value = 0.15; 
      masterGain.connect(audioCtx.destination);
    }
    if (audioCtx.state === 'suspended') {
      audioCtx.resume();
    }
    isReady.value = true;
  };

  const playNote = (frequency) => {
    if (!audioCtx || !masterGain) return null;
    
    const oscillator = audioCtx.createOscillator();
    const gainNode = audioCtx.createGain();
    
    // Forma de onda "suave", ideal para oídos de niños
    oscillator.type = 'sine';
    oscillator.frequency.value = frequency;
    
    const now = audioCtx.currentTime;
    const attackTime = 0.05; // 50ms (sin clicks artificiales)
    const releaseTime = 0.3; // 300ms 

    // Envolvente de volumen ADSR (Ataque y Relajación básicos)
    gainNode.gain.setValueAtTime(0, now);
    gainNode.gain.linearRampToValueAtTime(1, now + attackTime); 

    oscillator.connect(gainNode);
    gainNode.connect(masterGain);
    
    oscillator.start(now);
    
    return {
      oscillator,
      gainNode,
      releaseTime
    };
  };

  const stopNote = (noteObj) => {
    if (!noteObj || !audioCtx) return;
    
    const now = audioCtx.currentTime;
    const { oscillator, gainNode, releaseTime } = noteObj;
    
    // Suaviza la interrupción para prevenir chasquidos de cancelación de fase
    gainNode.gain.cancelScheduledValues(now);
    gainNode.gain.setValueAtTime(gainNode.gain.value, now);
    gainNode.gain.linearRampToValueAtTime(0, now + releaseTime);
    
    oscillator.stop(now + releaseTime);
  };

  return {
    initAudio,
    playNote,
    stopNote,
    isReady
  };
}
