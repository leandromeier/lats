import CardDeck from './CardDeck.js'
import Board from './Board.js'
import RuleChecker from './RuleChecker.js'

export default class Game {

    constructor(numberOfPlayers = 1) {
        // eventually, the game will have several boards
        this.boards = new Array(numberOfPlayers).fill(null).map(() => new Board())
        // this.testCard = new Card(4, 4, ["(3:3);(3:1)", "(2:1);(1:1)"])
        this.deck = new CardDeck()
        this.ruleChecker = new RuleChecker()
        this.currentRound = {
            number: 0,
            card: null,
        }
    }


    async init() {
        await this.deck.init()
        this.playRound()
    }

    play(){
        if (this.currentRound.number >= 3) {
            console.log("Game over")
            // TODO: implement the calculation of points 
            return
        }
        this.playRound()
        this.tidyUpRound()
    }
    
    playRound() {
        this.progressingDawn(this.currentRound.number)
        this.currentRound.card = this.fetchCurrentCard(this.currentRound.number)
        // fetch 6 random cards
        // let the players play
    }

    
    tidyUpRound(){
        this.currentRound.number += 1
        this.boards.forEach(board => board.clearNewEdges())
    }

    progressingDawn() {
        // makes the boards "smaller" 
    }

    fetchCurrentCard() {
        return this.deck.getCurrentCard(this.currentRound.number)
    }




}

