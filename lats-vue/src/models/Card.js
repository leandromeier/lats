import GridBase from './GridBase.js'

export default class Card extends GridBase {

    constructor(numberOfRows = 4, numberOfCols = 4, graphEdges = ["(0:0);(0:1)", "(0:1);(1:1)"]) {
        super(numberOfRows, numberOfCols, graphEdges)
    }
}