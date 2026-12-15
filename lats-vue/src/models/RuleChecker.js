import StarGraph from './StarGraph.js'

export default class RuleChecker {

    constructor() {
        // this.minimalNewGraph = new StarGraph()
        // this.minimalCardGraph = new StarGraph()
    }

    /** Verify whether the newest drawing (newEdges) is valid, i.e. 
     * a rotation of the drawing displayed on the card (cardEdges)
     * Input: board - the board  */
    checkDrawingValidity(drawingGraph, cardGraph) {
        // The first thing we check is whether they have the same number of edges or whether the user drew too many edges (more than 3)
        if ((drawingGraph.edges().length != cardGraph.edges().length) || (drawingGraph.edges().length > 3)) {
            // return false
        }
        // we save the minimal subgraphs for later
        const minimalNewGraph = drawingGraph.minimalSubGraph(drawingGraph.edges())
        const minimalCardGraph = cardGraph.minimalSubGraph(cardGraph.edges())
        this.checkOuterShape(minimalNewGraph, minimalCardGraph)
        // console.log("outer shapes match")
        // this.checkInnerShape(minimalNewGraph, minimalCardGraph)
        // }
    }

    /** We construct the rectangle by taking min and max of both the 
     * range of x- and y-coordinates that occur in the nodes.
     * Then we call the inner shape check, depending on whether the outer shapes 
     * are aligned or not, and depending on whether they form a square or not. */
    checkOuterShape(newGraph, cardGraph) {
        // Extract the width and height of the minimal subgraphs
        const [wNew, hNew] = [newGraph.minimalWidth(), newGraph.minimalHeight()]
        const [wCard, hCard] = [cardGraph.minimalWidth(), cardGraph.minimalHeight()]
        console.log('New graph width:', wNew, 'height:', hNew)
        console.log('Card graph width:', wCard, 'height:', hCard)
        if ((wNew == wCard) && (hNew == hCard)) {
            if (wNew == hNew) {
                // both are squares
                this.checkInnerShapeSquare(newGraph, cardGraph)
            }
            else {
                // both are not square, but aligned
                this.checkInnerShapeRectangle(true, newGraph, cardGraph)
            }
        } else if ((wNew == hCard) && (hNew == wCard)) {
            this.checkInnerShapeRectangle(false, newGraph, cardGraph)
        }
    }

    checkInnerShapeSquare(newGraph, cardGraph) {
        newGraph = newGraph.shiftToOrigin()
        cardGraph = cardGraph.shiftToOrigin()
        if (newGraph == cardGraph) {
            console.log("equal")
            // console.log('New graph edges:', newGraph.edges().map(edge => [newGraph.source(edge), newGraph.target(edge)]))
            // console.log('Card graph edges:', cardGraph.edges().map(edge => [cardGraph.source(edge), cardGraph.target(edge)]))
        }
        else {
            console.log("not equal")
        }
    }
    // TODO: somehow it seems that the same graph (different instances but same edges and notes)
    // is not considered equal. Need to check and fix this, 

    checkInnerShapeRectangle(aligned, newGraph, cardGraph) {
        newGraph = newGraph.shiftToOrigin()
        cardGraph = cardGraph.shiftToOrigin()
        if (newGraph == cardGraph) {
            console.log("equal")
        }
        else {
            console.log("not equal")
        }
        console.log('New graph edges:', newGraph.edges().map(edge => [newGraph.source(edge), newGraph.target(edge)]))
        console.log('Card graph edges:', cardGraph.edges().map(edge => [cardGraph.source(edge), cardGraph.target(edge)]))
    }



    /* The graph's nodes are represented as strings in the format "(row:column)". 
    These two methods convert between that string representation and a tuple of numbers. */
    // fromTupleToId = (r, c) => `(${r}:${c})`
    // fromIdToTuple = (id) => id.slice(1, -1).split(':').map(Number)

}