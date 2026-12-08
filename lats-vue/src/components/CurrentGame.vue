<script setup>
import { ref, onMounted, onUnmounted, computed, reactive } from 'vue'  
import { useRouter } from 'vue-router'              
import Game from '../models/Game.js'
import BoardComponent from './BoardComponent.vue'
import GridBaseComponent from './GridBaseComponent.vue'
import GridBase from '@/models/GridBase.js'

const router = useRouter()        

const game = reactive(new Game())
const boards = game.boards
const playerBoard = boards[0] // default, but needs to be adapted in time
// const numberOfCols = boards[0].tiles[0].length
// const numberOfRows = boards[0].tiles.length
const boardHeaderHeight = 0.4 * boards[0].tiles.length
const boardHeaderWidth = boardHeaderHeight * 1.5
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

  <div class="card-container">
  <GridBaseComponent :grid-base="currentCard" />
</div>

<div>
  <br>
</div>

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