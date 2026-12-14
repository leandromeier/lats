import GridBase from './GridBase.js'

export default class Board extends GridBase {

    constructor(numberOfRows = 11, numberOfCols = 10, graphEdges = ["(0:0);(0:1)", "(4:2);(3:1)"]) {
        super(numberOfRows, numberOfCols, graphEdges)
        this.firstStar = null
        this.edgeCounter = 0
        this.setUpBoard()
        this.newEdges = []
        this.graphVersion = 0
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
                this.graphVersion++
                // we save the new edges, to check validity
                this.newEdges.push({ from: this.fromTupleToId(this.firstStar.row, this.firstStar.col), to: this.fromTupleToId(rowIndex, colIndex) })
                console.log('New edges:', this.newEdges.length)
                this.edgeCounter++
            } catch (error) {
                alert('You cannot connect the same stars twice. Choose another pair of stars.')
            }
            this.firstStar = null
        } else {
            alert('You can only connect neighboring stars.')
        }
    }

    /** At the end of every round, we clear the new edges, and also if the
     * new edges were not valid.
     */
    clearNewEdges() {
        // remove the new edges from the graph
        this.newEdges.forEach(edge => {
            if (this.stateGraph.hasEdge(edge.from, edge.to)) {
                this.stateGraph.dropEdge(edge.from, edge.to)
            }
        })
        this.graphVersion++
        this.newEdges = []
    }
}