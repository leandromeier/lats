import Card from './Card.js'

export default class ShootingStarCard extends Card {

    constructor(numberOfRows = 4, numberOfCols = 4) {
        super(numberOfRows, numberOfCols, ["(0:0);(1:1)", "(1:1);(2:2)", "(2:2);(3:3)"]);
    }

}