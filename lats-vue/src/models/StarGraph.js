import Graph from 'graphology'
// import Translator from './Translator.js'

export default class StarGraph extends Graph {

    constructor() {
        super({ type: 'undirected' })
    }

    /** Return the smallest (nr of nodes) subgraph that contains all the given edges
     * The edges are represented as edge IDs (strings).
     * Default is all.
    */
    minimalSubGraph(edges = this.edges()) {
        const subgraph = new StarGraph()
        edges.forEach(edge => {
            const from = this.source(edge)
            const to = this.target(edge)
            if (!subgraph.hasNode(from)) {
                subgraph.addNode(from)
            }
            if (!subgraph.hasNode(to)) {
                subgraph.addNode(to)
            }
            subgraph.addEdge(from, to)
        })
        return subgraph
    }

    /** return the minimal width of an integer rectangle containing the 
     * graph, if we assume that a StarGraph always represents a graph on a subset of ZZ^2
     */
    minimalWidth() {
        let nodes = new Set()
        this.edges().forEach(edge => {
            nodes.add(this.fromIdToTuple(this.source(edge)))
            nodes.add(this.fromIdToTuple(this.target(edge)))
        })
        let minY = Infinity
        let maxY = -1
        nodes.forEach(node => {
            // the first coordinate is the y-coordinate (vertical direction)
            minY = Math.min(minY, node[0])
            maxY = Math.max(maxY, node[0])
        })
        return maxY - minY
    }

    /** return the minimal width and height of an integer rectangle containing the 
     * graph, if we assume that a StarGraph always represents a graph on a subset of ZZ^2
     */
    minimalHeight() {
        let nodes = new Set()
        this.edges().forEach(edge => {
            nodes.add(this.fromIdToTuple(this.source(edge)))
            nodes.add(this.fromIdToTuple(this.target(edge)))
        })
        let minX = Infinity
        let maxX = -1
        nodes.forEach(node => {
            // the second coordinate is the x-coordinate (vertical direction)
            minX = Math.min(minX, node[1])
            maxX = Math.max(maxX, node[1])
        }
        )
        return maxX - minX
    }

    /** Shift such that one of the nodes of degree >0 lies at the origin in ZZ^2  */
    shiftToOrigin() {
        const [wNew, hNew] = [this.minimalWidth(), this.minimalHeight()]
        let result = new StarGraph()
        this.edges().forEach(edge => {
            const translatedFrom = this.translate(this.source(edge), wNew, hNew)
            const translatedTo = this.translate(this.target(edge), wNew, hNew)
            if (!result.hasNode(translatedFrom)) {
                result.addNode(translatedFrom)
            }
            if (!result.hasNode(translatedTo)) {
                result.addNode(translatedTo)
            }
            result.addEdge(translatedFrom, translatedTo)
        })
        return result
    }

    translate(nodeId, wNew, hNew) {
        const [r, c] = this.fromIdToTuple(nodeId)
        const newR = r - wNew
        const newC = c - hNew
        return this.fromTupleToId(newR, newC)
    }

    rotate90Degrees() {
        if (this.minimalWidth() != this.minimalHeight()) {
            console.log("Warning: rotating a non-square graph")
        }
        let result = new StarGraph()
        this.edges().forEach(edge => {
            const rotatedFrom = this.rotate(this.source(edge))
            const rotatedTo = this.rotate(this.target(edge))
            if (!result.hasNode(rotatedFrom)) {
                result.addNode(rotatedFrom)
            }
            if (!result.hasNode(rotatedTo)) {
                result.addNode(rotatedTo)
            }
            result.addEdge(rotatedFrom, rotatedTo)
        })
        return result
    }

    //     edgeList(asTuples = false) {
    //         const edges = this.edges().map(edge => {
    //             const from = this.source(edge)
    //             const to = this.target(edge)
    //             if (asTuples) {
    //                 return [this.fromIdToTuple(from), this.fromIdToTuple(to)]
    //             }
    //             return { from: from, to: to }
    //         })
    //         return edges
    //     }

    fromTupleToId = (r, c) => `(${r}:${c})`
    fromIdToTuple(id) {
        return id.slice(1, -1).split(':').map(Number)
    }
}
