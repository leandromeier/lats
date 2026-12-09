import Graph from 'graphology';
import Tile from './tiles.js'
import Card from './Card.js'

export default class ShootingStarCard extends Card {

    constructor(numberOfRows = 4, numberOfCols = 4) {
        super(numberOfRows, numberOfCols)
    }

    setUpCard() {
        super.setUpGrid()
        //     this.tiles = new Array(this.numberOfRows).fill(null).map(() =>
        //         new Array(this.numberOfCols).fill(null).map(() => new Tile('star', this)))
    }
}