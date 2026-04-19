<template>
  <div 
    class="flex-1 h-full rounded-b-3xl border-x border-b border-black/5 shadow-[0_8px_0_rgba(0,0,0,0.15)] transition-transform duration-75 select-none touch-none flex flex-col justify-end items-center pb-4 md:pb-8 relative overflow-hidden"
    :class="[
      colorClass, 
      isActive ? 'translate-y-2 shadow-[0_2px_0_rgba(0,0,0,0.15)] brightness-95' : 'brightness-110'
    ]"
    @pointerdown="handlePress"
    @pointerup="handleRelease"
    @pointercancel="handleRelease"
    @pointerleave="handleRelease"
  >
    <!-- Capibara SVG Inline -->
    <div 
      class="w-10 h-10 md:w-16 md:h-16 text-black/20 transition-all duration-100" 
      :class="{ 'scale-90 text-black/40': isActive }"
    >
      <svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg" fill="currentColor">
        <circle cx="30" cy="35" r="8" />
        <circle cx="70" cy="35" r="8" />
        <path d="M 25 40 Q 50 25 75 40 L 85 70 Q 50 95 15 70 Z" />
        <path d="M 32 55 Q 37 50 42 55" stroke="currentColor" stroke-width="4" stroke-linecap="round" fill="none" />
        <path d="M 58 55 Q 63 50 68 55" stroke="currentColor" stroke-width="4" stroke-linecap="round" fill="none" />
        <path d="M 45 70 Q 50 75 55 70" stroke="currentColor" stroke-width="3" stroke-linecap="round" fill="none" />
      </svg>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue';

const props = defineProps({
  colorClass: { type: String, required: true },
  frequency: { type: Number, required: true },
  synth: { type: Object, required: true }
});

const isActive = ref(false);
let activeNote = null;

const handlePress = (evt) => {
  // Retenemos el puntero en la tecla, habilitando multi-touch nativo fluido
  evt.target.setPointerCapture(evt.pointerId);
  if (!isActive.value) {
    isActive.value = true;
    activeNote = props.synth.playNote(props.frequency);
    
    // Vibración micro-háptica opcional de Android
    if (navigator.vibrate) {
      navigator.vibrate(15); 
    }
  }
};

const handleRelease = (evt) => {
  if (isActive.value) {
    isActive.value = false;
    if (activeNote) {
      props.synth.stopNote(activeNote);
      activeNote = null;
    }
  }
  if (evt.target.hasPointerCapture(evt.pointerId)) {
    evt.target.releasePointerCapture(evt.pointerId);
  }
};
</script>
