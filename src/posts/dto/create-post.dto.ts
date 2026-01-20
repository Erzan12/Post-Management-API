import { IsEnum, IsOptional, IsString, MinLength } from "class-validator";
import { PostVisibility } from "@prisma/client";

export class CreatePostDto {
    @IsString()
    @MinLength(3)
    title: string

    @IsString()
    content: string

    @IsOptional()
    @IsEnum(PostVisibility)
    visibility?: PostVisibility
}
