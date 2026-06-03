import { Injectable, Inject } from "@nestjs/common"
import { IPostRepository } from "@/domain/repositories/ipost.repository"

@Injectable()
export class FindAllPostsUseCase {
    constructor(
        @Inject(IPostRepository)
        private readonly postRepository: IPostRepository
    ) {}

    execute() {
        return this.postRepository.findAll()
    }
}
