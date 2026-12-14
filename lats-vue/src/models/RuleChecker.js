import StarGraph from './StarGraph.js'

export default class RuleChecker {

    constructor() {
        this.minimalNewGraph = new StarGraph()
        this.minimalCardGraph = new StarGraph()
        // Initialize the rule checker
    }

    checkDrawingValidity(board, card) {
        // The very first thing to check is whether they have the same number of edges
        // or whether the user drew too many edges (more than 3)
        if ((board.newEdges.length != card.stateGraph.edges().length) || (board.newEdges.length > 3)) {
            // return false
        }
        // this.minimalCardGraph = this.minimalCardGraph.minimalSubGraph(card.stateGraph.edges())
        card.stateGraph.edges().forEach(edge => {
            console.log('Card edge:', edge, 'from:', card.stateGraph.source(edge), 'to:', card.stateGraph.target(edge))
            console.log('Card edge:', edge, 'from:', edge.from)
        })
        // const boardNewEdges = board.newEdges.map(edge => this.fromTupleToId(edge.from[0], edge.from[1]) + ';' + this.fromTupleToId(edge.to[0], edge.to[1]))
        // this.minimalNewGraph = this.minimalNewGraph.minimalSubGraph(board.newEdges)
    }
    //     newEdges.forEach(edge => {
    //         // plan:
    //         // 1. create a graph from both sets of edges
    //         // 2. extract height and width of both minimal subgraphs
    //         // 3. if they are the same, we can check whether the inner shape is the same 
    //         // outershape draws the smallest rectancle containing the figures and compares the dimensions
    //         // if they differ, it is autimatically invalid
    //         if (this.checkOuterShape(newEdges, cardEdges)) {
    //             // otherwise, we try to find a rotation of the new edges that matches the card
    //             this.checkInnerShape(newEdges, cardEdges)
    //             console.log("checking inner shapes")
    //         }
    //         return false
    //     })
    // }

    // /** We construct the rectangle by taking min and max of both the 
    //  * range of x- and y-coordinates that occur in the nodes
    //  */
    checkOuterShape(newEdges, cardEdges) {
        // Extract the width and height of the minimal subgraphs
        const [wNew, hNew] = this.minimalNewGraph.minimalWidthAndHeight()
        const [wCard, hCard] = this.minimalCardGraph.minimalWidthAndHeight()
        if (wNew == wCard) {
            if (hNew == hCard) {
                return true
                console.log("outer shapes match")
            }
        }
        if (wNew == hCard) {
            if (hNew == wCard) {
                return true
                console.log("outer shapes match")
            }
        }
        return false
    }

    // extractRectangle(edges) {
    //     let nodes = new Set()
    //     edges.forEach(edge => {
    //         nodes.add(this.fromIdToTuple(edge.from))
    //         nodes.add(this.fromIdToTuple(edge.to))
    //     })
    //     let minX = Infinity
    //     let minY = Infinity
    //     let maxX = -1
    //     let maxY = -1
    //     nodes.forEach(node => {
    //         // the first coordinate is the y-coordinate (vertical direction)
    //         minY = Math.min(minY, node[0])
    //         maxY = Math.max(maxY, node[0])
    //         minX = Math.min(minX, node[1])
    //         maxX = Math.max(maxX, node[1])
    //     }
    //     )
    //     return [maxX - minX, maxY - minY]
    //     // return [[minX, minY], [minX, maxY], [maxX, minY], [maxX, maxY]]
    // }

    // checkInnerShape(newEdges, cardEdges) {
    //     // this.minimalNewGraph = this.generateMinGraph(this.minimalNewGraph, newEdges)
    //     // this.minimalCardGraph = this.generateMinGraph(this.minimalCardGraph, cardEdges)
    //     return false
    // }

    // // generateMinGraph(graph, edges) {
    // //     edges.forEach(edge)

    // // }



    /* The graph's nodes are represented as strings in the format "(row:column)". 
    These two methods convert between that string representation and a tuple of numbers. */
    fromTupleToId = (r, c) => `(${r}:${c})`
    fromIdToTuple = (id) => id.slice(1, -1).split(':').map(Number)

    // other functions that we will need probably are checking 
    // whether one of the effect cards is met (after every drawing)
    // and whether shooting stars are not touching anything else

}