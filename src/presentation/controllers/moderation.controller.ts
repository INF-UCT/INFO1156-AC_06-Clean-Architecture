import { Body, Controller, Delete, Get, Param, Post } from "@nestjs/common"
import { CreateProhibitedWordDto } from "@/presentation/dtos/moderation.dtos"
import { ManageProhibitedWordsUseCase } from "@/application/use-cases/moderation/manage-prohibited-words.use-case"

@Controller("api/admin/prohibited-words")
export class ModerationController {
    constructor(private readonly manageWordsUseCase: ManageProhibitedWordsUseCase) {}

    @Get()
    findAll() {
        return this.manageWordsUseCase.findAll()
    }

    @Post()
    create(@Body() body: CreateProhibitedWordDto) {
        return this.manageWordsUseCase.create(body.word, body.category)
    }

    @Delete(":id")
    delete(@Param("id") id: string) {
        return this.manageWordsUseCase.delete(id)
    }
}
