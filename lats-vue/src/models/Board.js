import GridBase from './GridBase.js'
import StarGraph from './StarGraph.js'

export default class Board extends GridBase {

    constructor(numberOfRows = 11, numberOfCols = 10, graphEdges = ["(0:0);(0:1)", "(4:2);(3:1)"]) {
        super(numberOfRows, numberOfCols, graphEdges)
        this.firstStar = null
        this.setUpBoard()
        this.drawingGraph = new StarGraph()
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
                const from = this.stateGraph.fromTupleToId(this.firstStar.row, this.firstStar.col)
                const to = this.stateGraph.fromTupleToId(rowIndex, colIndex)
                this.stateGraph.addEdge(from, to)
                this.graphVersion++
                // we save the new edges, to check validity
                if (!this.drawingGraph.hasNode(from)) {
                    this.drawingGraph.addNode(from)
                }
                if (!this.drawingGraph.hasNode(to)) {
                    this.drawingGraph.addNode(to)
                }
                this.drawingGraph.addEdge(from, to)
                // this.newEdges.push({ from: this.fromTupleToId(this.firstStar.row, this.firstStar.col), to: this.fromTupleToId(rowIndex, colIndex) })
                // console.log('New edges:', this.newEdges.length)
            } catch (UsageGraphError) {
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
        this.drawingGraph.clearEdges()
        this.graphVersion++

        // this.newEdges.forEach(edge => {
        //     if (this.stateGraph.hasEdge(edge.from, edge.to)) {
        //         this.stateGraph.dropEdge(edge.from, edge.to)
        //     }
        // })
        // this.newEdges = []
    }
}