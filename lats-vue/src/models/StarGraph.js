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
            const from = edge.from
            const to = edge.to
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

    minimalWidthAndHeight() {
        let nodes = new Set()
        this.edges().forEach(edge => {
            nodes.add(this.fromIdToTuple(this.source(edge)))
            nodes.add(this.fromIdToTuple(this.target(edge)))
        })
        let minX = Infinity
        let minY = Infinity
        let maxX = -1
        let maxY = -1
        nodes.forEach(node => {
            // the first coordinate is the y-coordinate (vertical direction)
            minY = Math.min(minY, node[0])
            maxY = Math.max(maxY, node[0])
            minX = Math.min(minX, node[1])
            maxX = Math.max(maxX, node[1])
        }
        )
        return { minWidth: maxY - minY, minHeight: maxX - minX }
        // return [maxX - minX, maxY - minY]

    }

    fromTupleToId = (r, c) => `(${r}:${c})`
    fromIdToTuple(id) {
        return id.slice(1, -1).split(':').map(Number)
    }
}
