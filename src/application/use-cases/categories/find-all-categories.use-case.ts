import { Injectable, Inject } from "@nestjs/common"
import { ICategoryRepository } from "@/domain/repositories/icategory.repository"

@Injectable()
export class FindAllCategoriesUseCase {
    constructor(
        @Inject(ICategoryRepository)
        private readonly categoryRepository: ICategoryRepository
    ) {}

    execute() {
        return this.categoryRepository.findAll()
    }
}
