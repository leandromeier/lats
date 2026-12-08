export default class Tile {

    constructor(type, board) {
        this.type = type
        this.board = board
        this.row = null
        this.col = null
        this.selected = false
    }

    isNeighborOf(otherTile) {
        if (this.board !== otherTile.board) {
            return false
        } else if (this === otherTile) {
            return false
        }
        let absRowDiff = Math.abs(this.row - otherTile.row)
        let absColDiff = Math.abs(this.col - otherTile.col)
        return (Math.max(absRowDiff, absColDiff) <= 1)
    }

}
