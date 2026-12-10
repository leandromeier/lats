<script setup>
import GridBaseComponent from './GridBaseComponent.vue'

const props = defineProps({
  cardBoard: {
    type: Object,
    required: true
  }
})

</script>

<template>
  <GridBaseComponent
    :grid-base="cardBoard"
  />
</template>

<style scoped>
.grid-background {
  width: 100%;
  max-width: 60em;
  min-width: 20em;
  margin: 0 auto;
  position: relative;
}

.boardart {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
}

.celestial-body {
  width: 0.8em;
  height: 0.8em;
  position: absolute;
  transform: translate(-50%, -50%);
  padding: 0;
  border: 0;
  background: transparent;
  overflow: visible;
}

</style>
