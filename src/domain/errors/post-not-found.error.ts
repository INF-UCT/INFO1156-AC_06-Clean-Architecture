export class PostNotFoundError extends Error {
    constructor() {
        super("Post no encontrado")
        this.name = "PostNotFoundError"
    }
}