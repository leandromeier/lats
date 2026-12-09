import Card from './Card.js'
import ShootingStarCard from './ShootingStarCard.js'
import Papa from 'papaparse';

export default class CardDeck {

    constructor() {
        this.importCards()
        this.rows = "no data yet"
        this.deck = []
        this.gameDeck = []
        this.importCards()
        this.setUpGameDeck()
    }

    /**
     * Set up a deck of 18 (3x6) cards, with or without 
     * shooting stars, default is with.
     */
    setUpGameDeck(shootingStars = true) {
        // to be randomized
        for (let i = 0; i++; i < 18) {
            this.gameDeck.push(this.deck[i])
        }
        console.log(this.gameDeck.length + " cards in the game deck")
    }

    /**
     * Import the cards from a csv file.
     * Argument: path to the csv file.
     * Default location is data/gamedata/cards.csv
     */
    async importCards(filePath = '../data/gamedata/cards.csv') {
        const cardsFile = await fetch(filePath);
        if (!cardsFile.ok) throw new Error(`CSV request failed: ${cardsFile.status}`);

        const result = Papa.parse(await cardsFile.text(), {
            header: false,
            skipEmptyLines: true,
        });
        if (result.errors.length) throw new Error(result.errors[0].message);
        this.rows = result.data;
        this.deck = this.rows.map(row => new Card(4, 4));
        // this.deck = this.rows.map(row => new Card(row));
        // this.deck.forEach((card, index) => {
        //     card.setUpCard();
        //     card.setUpGraph(this.rows[index]);
        // });
        console.log("Cards imported successfully");
    }

    getCurrentCard(round) {
        return this.deck[round]
    }
}