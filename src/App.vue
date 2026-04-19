<template>
  <main 
    class="w-full h-[100dvh] overflow-hidden flex flex-col pt-2 md:pt-4 pb-2 md:pb-6 px-2 md:px-4 touch-none select-none bg-gradient-to-br from-pink-200 via-purple-100 to-cyan-100 relative"
  >
    <!-- Decoraciones de fondo ricas -->
    <div class="absolute inset-0 overflow-hidden pointer-events-none z-0">
      <!-- Corazón 1 -->
      <svg class="absolute top-[10%] left-[5%] w-16 h-16 md:w-32 md:h-32 text-pink-300 opacity-60 -rotate-12 animate-pulse" viewBox="0 0 32 32" fill="currentColor">
        <path d="M16,28.261c0,0-14-7.926-14-17.046c0-9.356,13.159-10.399,14-0.454c0.84-9.945,14-8.902,14,0.454 C30,20.335,16,28.261,16,28.261z"/>
      </svg>
      <!-- Corazón 2 -->
      <svg class="absolute top-[50%] right-[8%] w-12 h-12 md:w-24 md:h-24 text-red-300 opacity-50 rotate-45" viewBox="0 0 32 32" fill="currentColor">
        <path d="M16,28.261c0,0-14-7.926-14-17.046c0-9.356,13.159-10.399,14-0.454c0.84-9.945,14-8.902,14,0.454 C30,20.335,16,28.261,16,28.261z"/>
      </svg>
      <!-- Capibara 1 (Grande, esquina inferior izquierda) -->
      <div class="absolute -bottom-10 -left-10 w-40 h-40 md:w-64 md:h-64 text-[#d7ccc8] opacity-70 rotate-12 drop-shadow-lg">
        <svg viewBox="0 0 100 100" fill="currentColor">
          <circle cx="20" cy="35" r="12" fill="#8d6e63"/>
          <circle cx="80" cy="35" r="12" fill="#8d6e63"/>
          <path d="M 10 50 Q 50 10 90 50 L 95 80 Q 50 110 5 80 Z" fill="currentColor" />
          <path d="M 35 60 Q 40 55 45 60" stroke="#3e2723" stroke-width="4" stroke-linecap="round" fill="none" />
          <path d="M 55 60 Q 60 55 65 60" stroke="#3e2723" stroke-width="4" stroke-linecap="round" fill="none" />
          <path d="M 45 75 Q 50 80 55 75" stroke="#3e2723" stroke-width="3" stroke-linecap="round" fill="none" />
          <ellipse cx="25" cy="70" rx="8" ry="5" fill="#ff8a80" opacity="0.8"/>
          <ellipse cx="75" cy="70" rx="8" ry="5" fill="#ff8a80" opacity="0.8"/>
        </svg>
      </div>
      <!-- Capibara 2 (Asomándose desde arriba derecho) -->
      <div class="absolute -top-16 right-[20%] w-32 h-32 md:w-48 md:h-48 text-[#efebe9] opacity-80 rotate-180 drop-shadow-lg">
        <svg viewBox="0 0 100 100" fill="currentColor">
          <circle cx="20" cy="35" r="10" fill="#a1887f"/>
          <circle cx="80" cy="35" r="10" fill="#a1887f"/>
          <path d="M 15 45 Q 50 15 85 45 L 90 70 Q 50 100 10 70 Z" fill="currentColor"/>
          <circle cx="35" cy="55" r="4" fill="#3e2723" />
          <circle cx="65" cy="55" r="4" fill="#3e2723" />
          <path d="M 45 70 Q 50 75 55 70" stroke="#3e2723" stroke-width="3" stroke-linecap="round" fill="none" />
          <ellipse cx="25" cy="65" rx="6" ry="4" fill="#ff8a80" opacity="0.9"/>
          <ellipse cx="75" cy="65" rx="6" ry="4" fill="#ff8a80" opacity="0.9"/>
        </svg>
      </div>
      <!-- Corazón 3 -->
      <svg class="absolute bottom-[20%] right-[25%] w-10 h-10 md:w-16 md:h-16 text-purple-300 opacity-60 -rotate-45" viewBox="0 0 32 32" fill="currentColor">
        <path d="M16,28.261c0,0-14-7.926-14-17.046c0-9.356,13.159-10.399,14-0.454c0.84-9.945,14-8.902,14,0.454 C30,20.335,16,28.261,16,28.261z"/>
      </svg>
    </div>

    <!-- Título principal interactivo -->
    <header class="w-full flex justify-center mb-2 md:mb-5 relative z-20">
      <h1 
        @pointerdown.stop="handleTitleClick"
        class="text-2xl md:text-5xl font-kids font-black text-white px-6 md:px-10 py-1 md:py-2 rounded-full bg-pink-400 shadow-[0_4px_0_#d81b60] active:translate-y-1 active:shadow-[0_0px_0_#d81b60] border-4 border-white tracking-widest text-center mt-1 cursor-pointer transition-all touch-none select-none"
      >
        Ainhara, es para vos
      </h1>
    </header>

    <!-- Controles del piano -->
    <div class="flex-1 w-full max-w-[1200px] mx-auto flex gap-1 sm:gap-2 bg-white/40 p-2 md:p-3 rounded-2xl md:rounded-3xl shadow-xl backdrop-blur-sm border-2 border-white/50 relative z-10">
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

    <!-- Mensaje Sorpresa TE AMO HIJA -->
    <Transition 
      enter-active-class="transition duration-300 ease-out"
      enter-from-class="transform scale-75 opacity-0"
      enter-to-class="transform scale-100 opacity-100"
      leave-active-class="transition duration-200 ease-in"
      leave-from-class="transform scale-100 opacity-100"
      leave-to-class="transform scale-75 opacity-0"
    >
      <div 
        v-if="showLoveMessage" 
        class="absolute inset-0 z-[100] flex items-center justify-center p-4 pointer-events-none"
      >
        <div class="bg-white/95 backdrop-blur-sm px-10 py-12 rounded-[3.5rem] shadow-2xl border-8 border-pink-400 flex flex-col items-center justify-center animate-bounce">
          <svg class="w-24 h-24 md:w-32 md:h-32 text-red-500 mb-4 animate-pulse" fill="currentColor" viewBox="0 0 32 32">
            <path d="M16,28.261c0,0-14-7.926-14-17.046c0-9.356,13.159-10.399,14-0.454c0.84-9.945,14-8.902,14,0.454 C30,20.335,16,28.261,16,28.261z"/>
          </svg>
          <p class="text-4xl md:text-6xl font-kids font-black text-pink-500 text-center tracking-wider leading-tight">
            TE AMO<br>HIJA
          </p>
        </div>
      </div>
    </Transition>
  </main>
</template>

<script setup>
import { ref } from 'vue';
import { useSynth } from './composables/useSynth';
import PianoKey from './components/PianoKey.vue';

const synth = useSynth();
const showLoveMessage = ref(false);

const handleTitleClick = () => {
  if (!showLoveMessage.value) {
    showLoveMessage.value = true;
    if (navigator.vibrate) {
      navigator.vibrate([100, 100, 100]); // Latido triple
    }
    setTimeout(() => {
      showLoveMessage.value = false;
    }, 3500);
  }
};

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
