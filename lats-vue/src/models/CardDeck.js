import Card from './Card.js'
import Papa from 'papaparse';
import ShootingStarCard from './ShootingStarCard.js'

export default class CardDeck {

    constructor() {
        this.rows = "no data yet"
        this.normalDeck = []
        this.playingDeck = []
    }

    async init() {
        await this.importCards()
        this.setUpGameDeck()
    }
    /**
     * Set up a playing deck of 18 (3x6) cards, with or without 
     * shooting stars, default is with.
     */
    setUpGameDeck(shootingStars = true) {
        this.fullDeck = this.normalDeck.slice() // copy the deck
        if (shootingStars) {
            this.fullDeck.push(new ShootingStarCard())
            this.fullDeck.push(new ShootingStarCard())
            this.fullDeck.push(new ShootingStarCard())
        }
        this.fullDeck = this.shuffleDeck([...this.fullDeck])
        for (let i = 0; i < 18; i++) {
            this.playingDeck.push(this.fullDeck[i])
        }
        console.log(this.playingDeck.length + " cards in the playing deck")
    }

    /** For now, we shuffle using the Fisher-Yates algorithm. */
    shuffleDeck(cards) {
        for (let i = cards.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1))
            const tmp = cards[i]
            cards[i] = cards[j]
            cards[j] = tmp
        }
        return cards
    }

    /**
     * Import the cards from csv file.
     * The file contains all "normal cards"
     * additionally, there are shooting stars (3 of them).
     * Bus as they are so simple, we encode them here.
     * Argument: path to the csv file.
     * Default location is data/gamedata/
     */
    async importCards(filePath = '../data/gamedata/normal_cards.csv') {
        const cardsFile = await fetch(filePath);
        if (!cardsFile.ok) throw new Error(`CSV request failed: ${cardsFile.status}`);

        const result = Papa.parse(await cardsFile.text(), {
            header: false,
            skipEmptyLines: true,
        });
        if (result.errors.length) throw new Error(result.errors[0].message);
        this.rows = result.data;
        // Skip first column (card name) and pass only the edge definitions
        this.normalDeck = this.rows.map(row => new Card(4, 4, row.slice(1)));
        console.log(this.normalDeck.length + " cards imported successfully");
    }

    getCurrentCard(round) {
        return this.playingDeck[round]
    }
}