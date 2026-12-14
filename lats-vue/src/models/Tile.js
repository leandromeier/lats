export default class Tile {

    constructor(type, board) {
        this.type = type
        this.row = null
        this.col = null
        this.selected = false
    }

    isNeighborOf(otherTile) {
        if (this === otherTile) {
            return false
        }
        let absRowDiff = Math.abs(this.row - otherTile.row)
        let absColDiff = Math.abs(this.col - otherTile.col)
        return (Math.max(absRowDiff, absColDiff) == 1)
    }

}
