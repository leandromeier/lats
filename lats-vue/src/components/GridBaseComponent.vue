<script setup>
import GridBase from '@/models/GridBase.js'
const props = defineProps({
  gridBase: {
    type: Object,
    required: true
  },
  viewBoxWidth: {
    type: Number,
    default: 10
  },
  padding: {
    type: Number,
    default: 4
  },
  tileWidth: {
    type: Number,
    default: 5
  },
  tileHeight: {
    type: Number,
    default: 5
  }
})

function cellPosition(row, col, numCols, numRows) {
  return {
    left: `${((col + 0.5) / numCols) * 100}%`,
    top: `${((row + 0.5) / numRows) * 100}%`
  }
}
</script>

<template>
  <div
    class="grid-background"
    :style="{ aspectRatio: `${gridBase.numberOfCols} / ${gridBase.numberOfRows}` }"
  >
    <svg
      class="gridart"
      :viewBox="`0 0 ${gridBase.numberOfCols} ${gridBase.numberOfRows}`"
      preserveAspectRatio="none" 
      aria-hidden="true"
    >
      <rect
        class="gridbase-rect"
        :width="gridBase.numberOfCols"
        :height="gridBase.numberOfRows"
      />
      <line
      v-for="edge in gridBase.stateGraph.edges()"
      :key="edge"
      :x1="gridBase.edgeToLine(edge).x1 + 0.5"
      :y1="gridBase.edgeToLine(edge).y1 + 0.5"
      :x2="gridBase.edgeToLine(edge).x2 + 0.5"
      :y2="gridBase.edgeToLine(edge).y2 + 0.5"
      stroke="white"
      stroke-width="0.04"
      />
    </svg>
    <template v-for="(row, rowIndex) in gridBase.tiles" :key="rowIndex">
      <button
        v-for="(cell, colIndex) in row"
        :key="colIndex"
        :class="`celestial-body ${cell.type}`"
        type="button"
        :style="cellPosition(rowIndex, colIndex, gridBase.numberOfCols, gridBase.numberOfRows)"
        :aria-label="`Select cell at row ${rowIndex + 1}, column ${colIndex + 1}`"
        @click="$emit('cellClickedEvent', { row: rowIndex, col: colIndex })"
      >
    </button>
    </template>
  </div>
</template>

<style scoped>
.gridart {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  border: 0.1em solid white;
  border-radius: 1em;
}

.grid-background {
  width: 100%;
  max-width: 60em;
  min-width: 20em;
  margin: 0 auto;
  position: relative;
}

.gridbase-rect {
  fill:#00004c;
  rx: 0.1;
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
  cursor: pointer;
}

.star {
  transition: transform 0.15s ease;
}

.star:hover {
  transform: translate(-50%, -50%) scale(1.5);
}

.star::before {
  content: '';
  position: absolute;
  inset: -0.3em;
  background: white;
  clip-path: polygon(
    50% 0, 56% 42%, 85% 15%, 58% 44%,
    100% 50%, 58% 56%, 85% 85%, 56% 58%,
    50% 100%, 44% 58%, 15% 85%, 42% 56%,
    0 50%, 42% 44%, 15% 15%, 44% 42%
  );
}

.star::after {
  content: '';
  position: absolute;
  inset: 0.05em;
  border-radius: 50%;
  background: white;
}

.planet {
  font-size: 1.5em;
}

/* planet body */
.planet::before {
  content: '';
  position: absolute;
  inset: 0.15em;
  border-radius: 50%;
  background: #e8d5b0;
}

/* ring, drawn over the body */
.planet::after {
  content: '';
  position: absolute;
  left: -0.25em;
  right: -0.25em;
  top: 0.35em;
  bottom: 0.35em;
  border: 0.107em solid #e8d5b0;
  border-radius: 50%;
  transform: rotate(-20deg);
}
</style>
