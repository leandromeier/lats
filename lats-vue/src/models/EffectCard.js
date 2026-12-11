import Graph from 'graphology';
import Tile from './tiles.js'
import Card from './Card.js'

export default class EffectCard extends Card {

    constructor(numberOfRows = 4, numberOfCols = 4) {
        super(numberOfRows, numberOfCols)
    }

}