<template>
  <main 
    class="w-full h-[100dvh] overflow-hidden flex flex-col pt-2 md:pt-4 pb-2 md:pb-6 px-2 md:px-4 touch-none select-none bg-gradient-to-br from-pink-200 via-purple-100 to-cyan-100"
  >
    <!-- Título principal -->
    <header class="w-full flex justify-center mb-2 md:mb-5 pointer-events-none">
      <h1 class="text-2xl md:text-5xl font-kids font-black text-white px-6 md:px-10 py-1 md:py-2 rounded-full bg-pink-400 shadow-[0_4px_0_#d81b60] border-4 border-white tracking-widest text-center mt-1">
        Ainara, es para vos
      </h1>
    </header>

    <!-- Controles del piano -->
    <div class="flex-1 w-full max-w-[1200px] mx-auto flex gap-1 sm:gap-2 bg-white/40 p-2 md:p-3 rounded-2xl md:rounded-3xl shadow-xl backdrop-blur-sm border-2 border-white/50">
      <PianoKey 
        v-for="key in keys" 
        :key="key.note"
        :frequency="key.frequency"
        :colorClass="key.colorClass"
        :synth="synth"
      />
    </div>

    <!-- Overlay de Inicialización -->
    <!-- Requerido por políticas estrictas de autoplay de navegadores (el contexto de audio exige una primera interacción del usuario explícita). -->
    <div 
      v-if="!synth.isReady.value" 
      class="absolute inset-0 z-50 bg-white/50 backdrop-blur-md flex items-center justify-center flex-col touch-none"
      @pointerdown.stop="initAudioGlobal"
    >
      <div class="bg-white px-10 py-8 rounded-3xl shadow-2xl border-4 border-pink-300 animate-bounce cursor-pointer flex flex-col items-center pointer-events-none">
        <svg class="w-16 h-16 text-pink-500 mb-4" fill="currentColor" viewBox="0 0 24 24">
          <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 14.5c-2.49 0-4.5-2.01-4.5-4.5S9.51 7.5 12 7.5s4.5 2.01 4.5 4.5-2.01 4.5-4.5 4.5zm-1-6.5v4l4-2-4-2z"/>
        </svg>
        <p class="text-3xl font-kids font-bold text-gray-800 tracking-wide">¡Toca para empezar!</p>
      </div>
    </div>
  </main>
</template>

<script setup>
import { useSynth } from './composables/useSynth';
import PianoKey from './components/PianoKey.vue';

const synth = useSynth();

const keys = [
  { note: 'C4', frequency: 261.63, colorClass: 'bg-red-400' },
  { note: 'D4', frequency: 293.66, colorClass: 'bg-orange-400' },
  { note: 'E4', frequency: 329.63, colorClass: 'bg-yellow-400' },
  { note: 'F4', frequency: 349.23, colorClass: 'bg-green-400' },
  { note: 'G4', frequency: 392.00, colorClass: 'bg-teal-400' },
  { note: 'A4', frequency: 440.00, colorClass: 'bg-blue-400' },
  { note: 'B4', frequency: 493.88, colorClass: 'bg-indigo-400' },
  { note: 'C5', frequency: 523.25, colorClass: 'bg-purple-400' }
];

const initAudioGlobal = () => {
  synth.initAudio();
};
</script>
