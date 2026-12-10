import GridBase from './GridBase.js'

export default class Board extends GridBase {

    constructor(numberOfRows = 11, numberOfCols = 10, graphEdges = ["(0:0);(0:1)", "(4:2);(3:1)"]) {
        super(numberOfRows, numberOfCols, graphEdges)
        this.firstStar = null
        this.edgeCounter = 0
        this.setUpBoard()
    }


    // eventually, we will pass the encoded board (e.g. as a string) to this
    // to allow different variations of the board 
    setUpBoard(gapsAndPlanets = []) {
        // three planets (remove later)
        this.tiles[3][6].type = 'planet'
        this.tiles[7][2].type = 'planet'
        this.tiles[9][8].type = 'planet'
    }

    handleCellClick(rowIndex, colIndex) {
        let secondStar = this.getTile(rowIndex, colIndex)
        if (secondStar.type === 'planet') {
            alert('You cannot connect a planet')
        }
        else if (this.firstStar === null) {
            this.firstStar = this.getTile(rowIndex, colIndex)
        }
        else if (this.firstStar === secondStar) {
            this.firstStar = null
        } else if (this.firstStar.isNeighborOf(secondStar)) {
            try {
                this.stateGraph.addEdge(this.fromTupleToId(this.firstStar.row, this.firstStar.col), this.fromTupleToId(rowIndex, colIndex))
                this.edgeCounter++
            } catch (error) {
                alert('You cannot connect the same stars twice. Choose another pair of stars.')
            }
            this.firstStar = null
        } else {
            alert('You can only connect neighboring stars.')
        }
    }
}