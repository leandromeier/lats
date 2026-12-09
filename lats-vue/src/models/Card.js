import Graph from 'graphology';
import Tile from './tiles.js'
import GridBase from './GridBase.js'

export default class Card extends GridBase {

    constructor(numberOfRows = 4, numberOfCols = 4, graphEdges = ["(0:0);(0:1)", "(0:1);(1:1)"]) {
        super(numberOfRows, numberOfCols)
        super.setUpGrid()
        super.setUpGraph(graphEdges)
    }

    setUpCard() {
        super.setUpGrid()
        //     this.tiles = new Array(this.numberOfRows).fill(null).map(() =>
        //         new Array(this.numberOfCols).fill(null).map(() => new Tile('star', this)))
    }
}