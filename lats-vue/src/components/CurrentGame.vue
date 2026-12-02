<script setup>
import { ref, onMounted, onUnmounted, computed, reactive } from 'vue'  
import { useRouter } from 'vue-router'              
import Game from '../models/Game.js'
import BoardComponent from './BoardComponent.vue'

const router = useRouter()        

const game = reactive(new Game())
const boards = game.boards
const playerBoard = boards[0] // default, but needs to be adapted in time
const numberOfCols = boards[0].tiles[0].length
const numberOfRows = boards[0].tiles.length
const celestialBodies = ref(boards[0].tiles)
const boardHeaderWidth = numberOfCols
const boardHeaderHeight = 0.4 * numberOfRows
const currentCard = computed(() => game.currentCard())

console.log("current card" + game.currentCard().tiles.length )

</script>

<template>
  <h1>Current Game</h1>
  <div class="game-info">
    <p>Number of players: {{ game.boards.length }}</p>
    <p>Current round: {{ game.currentRound }}</p>
    <p>Draw the displayed figure. You may rotate, but not mirror it. Click a star to select it, 
      and click a neighboring star to draw a line. Click a selected star to deselect it. 
      You may skip a card, but you must draw both lines or neither.</p>
  </div>

    <div class="board"
      :style="{ aspectRatio: `${boardHeaderWidth} / ${boardHeaderHeight}` }"
    >

    <CardComponent 
    :currentCard="currentCard" 
    :boardHeaderWidth="boardHeaderWidth" 
    :boardHeaderHeight="boardHeaderHeight" />


    <svg class="current-card" :viewBox="`0 0 ${boardHeaderWidth} ${boardHeaderHeight}`"
      preserveAspectRatio="none" aria-hidden="true">
    <rect
        :x="0.1 * boardHeaderHeight"
        :y="0.1 * boardHeaderHeight"
        :width="0.8 * boardHeaderHeight"
        :height="0.8 * boardHeaderHeight"
        fill="lightblue"
    />  
      <line
        v-for="(edge, index) in currentCard.stateGraph.edges()"
        :key="index"
        :x1="currentCard.edgeToLine(edge).x1 + 0.5"
        :y1="currentCard.edgeToLine(edge).y1 + 0.5"
        :x2="currentCard.edgeToLine(edge).x2 + 0.5"
        :y2="currentCard.edgeToLine(edge).y2 + 0.5"
        stroke="white"
        stroke-width="0.04"
      /> 
      <circle v-for="(cell, index) in currentCard.tiles.flat()"
        :key="`${index}`"
        :cx="(cell.col + 0.5)"
        :cy="(cell.row + 0.5)"
        :r="0.01 * boardHeaderHeight"
        fill="white"
      />
    </svg>
    </div>
  
  <BoardComponent 
    :playerBoard="playerBoard"
    :numberOfCols="numberOfCols"
    :numberOfRows="numberOfRows"
    :celestialBodies="celestialBodies"
  />

  <footer>
    <br>
    <button class="navigation-button" @click="router.push('/')">Back to Main Page</button>
  </footer>
</template>


<style scoped>
</style>