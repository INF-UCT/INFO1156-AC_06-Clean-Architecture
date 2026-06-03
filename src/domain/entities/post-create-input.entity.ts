export class PostCreateInput {
    constructor(
        public readonly title: string,
        public readonly description: string,
        public readonly imageUrl: string,
        public readonly categoryId?: string,
    ) {}
}
