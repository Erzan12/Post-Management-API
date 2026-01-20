import { Body, Controller, Param, Patch, Post, Get, UseGuards } from "@nestjs/common";
import { PostsService } from "./posts.service";
import { JwtAuthGuard } from "../common/guards/jwt-auth.guard"
import { CreatePostDto } from "./dto/create-post.dto"
import { User } from "../common/decorators/user.decorator"

@Controller('posts')
export class PostsController {
    constructor(private readonly postsService: PostsService) {}

    @UseGuards(JwtAuthGuard)
    @Post()
    create(@User("id") userId: string, @Body() dto: CreatePostDto) {
        return this.postsService.create(userId, dto)
    }

    @UseGuards(JwtAuthGuard)
    @Patch(":id/publish")
    publish(@Param("id") id: string, @User("id") userId: string) {
        return this.postsService.publish(id, userId)
    }

    @UseGuards(JwtAuthGuard)
    @Get(":id")
    findById(@Param("id") id: string) {
        return this.postsService.findById(id)
    }

    @Get("me")
    @UseGuards(JwtAuthGuard)
    findByAuthor(@User("id") userId: string) {
        return this.postsService.findByAuthor(userId)
    }
}
