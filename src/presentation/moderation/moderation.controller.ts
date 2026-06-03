import { Body, Controller, Delete, Get, Param, Post } from "@nestjs/common"
import { ManageProhibitedWordsUseCase } from "@/application/moderation/manage-prohibited-word.use-case"
import { CreateProhibitedWordDto } from "./moderation.dtos"

@Controller("api/admin/prohibited-words")
export class ModerationController {
    constructor(private readonly manageWords: ManageProhibitedWordsUseCase) {}

    @Get()
    findAll() {
        return this.manageWords.findAll()
    }

    @Post()
    create(@Body() body: CreateProhibitedWordDto) {
        return this.manageWords.create(body.word, body.category)
    }

    @Delete(":id")
    delete(@Param("id") id: string) {
        return this.manageWords.delete(id)
    }
}
