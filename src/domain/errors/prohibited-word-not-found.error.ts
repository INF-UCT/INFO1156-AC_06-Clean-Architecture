export class ProhibitedWordNotFoundError extends Error {
    constructor() {
        super("Palabra prohibida no encontrada")
        this.name = "ProhibitedWordNotFoundError"
    }
}