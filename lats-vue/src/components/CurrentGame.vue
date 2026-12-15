<script setup>
import { ref, onMounted, onUnmounted, computed, reactive } from 'vue'  
import { useRouter } from 'vue-router'              
import Game from '../models/Game.js'
import GridBaseComponent from './GridBaseComponent.vue'

const router = useRouter()        

const game = reactive(new Game())
const boards = game.boards
const playerBoard = boards[0] // default, but needs to be adapted in time
const boardHeaderHeight = 0.4 * boards[0].tiles.length
const boardHeaderWidth = boardHeaderHeight * 1.5
const ruleChecker = game.ruleChecker

onMounted(() => game.init())
const currentCard = computed(() => game.fetchCurrentCard())


</script>

<template>
  <h1>Current Game</h1>
  <div class="game-info">
    <p>Number of players: {{ game.boards.length }}</p>
    <p>Current round: {{ game.currentRound.number }}</p>
    <p>Draw the displayed figure. You may rotate, but not mirror it. Click a star to select it, 
      and click a neighboring star to draw a line. Click a selected star to deselect it. 
      You may skip a card, but you must draw both lines or neither.
      Once you have drawn the figure, click the "check" button.
      <br>
      <!-- Current edges: {{ currentCard.allEdges()}} -->
      <br>
      <!-- number of rows: {{ currentCard.numberOfRows }} -->
    </p>
  </div>

  <div class="card-container">
  <GridBaseComponent v-if="currentCard" :grid-base="currentCard" />
  <br>
  <button class="navigation-button"
  @click="game.ruleChecker.checkDrawingValidity(playerBoard.drawingGraph, currentCard.stateGraph)">  
    Check validity
  </button>
  </div>
  <br>

<div class="board-container">
  <GridBaseComponent :grid-base="playerBoard" 
  @cellClickedEvent="playerBoard.handleCellClick($event.row, $event.col)" />
</div>

  <footer>
    <br>
    <button class="navigation-button" @click="router.push('/')">Back to Main Page</button>
  </footer>
</template>


<style scoped>
.card-container {
  width: min(100%, 16rem);
  height: min(100%, 16rem);
}

.board-container {
  width: min(100%, 60rem);
} 
</style>