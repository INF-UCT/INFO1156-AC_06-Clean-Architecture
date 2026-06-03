import {
    ArgumentsHost,
    Catch,
    ExceptionFilter,
    HttpException,
    HttpStatus,
} from "@nestjs/common"

import { PostNotFoundError } from "@/domain/errors/post-not-found.error"
import { ModerationRejectedError } from "@/domain/errors/moderation-rejected.error"
import { InvalidLikeWeightError } from "@/domain/errors/invalid-like-weight.error"
import { ProhibitedWordNotFoundError } from "@/domain/errors/prohibited-word-not-found.error"

@Catch()
export class GlobalExceptionFilter implements ExceptionFilter {
    catch(exception: unknown, host: ArgumentsHost) {
        const ctx = host.switchToHttp()
        const response = ctx.getResponse()

        if (exception instanceof PostNotFoundError) {
            return response.status(HttpStatus.NOT_FOUND).json({
                statusCode: 404,
                message: exception.message,
            })
        }

        if (exception instanceof ProhibitedWordNotFoundError) {
            return response.status(HttpStatus.NOT_FOUND).json({
                statusCode: 404,
                message: exception.message,
            })
        }
        
        if (exception instanceof InvalidLikeWeightError) {
            return response.status(HttpStatus.BAD_REQUEST).json({
                statusCode: 400,
                message: exception.message,
            })
        }

        if (exception instanceof ModerationRejectedError) {
            return response.status(HttpStatus.BAD_REQUEST).json({
                statusCode: 400,
                message: exception.message,
            })
        }

        if (exception instanceof HttpException) {
            const res = exception.getResponse()
            return response.status(exception.getStatus()).json(
                typeof res === "string" ? { statusCode: exception.getStatus(), message: res } : res,
            )
        }

        return response.status(HttpStatus.INTERNAL_SERVER_ERROR).json({
            statusCode: 500,
            message: "Internal server error",
        })
    }
}