export class ModerationRejectedError extends Error {
    constructor(message: string) {
        super(message)
        this.name = "ModerationRejectedError"
    }
}