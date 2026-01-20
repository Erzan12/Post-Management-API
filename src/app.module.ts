import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { PrismaController } from './prisma/prisma.controller';
import { PrismaModule } from './prisma/prisma.module';
import { AuthModule } from './auth/auth.module';
import { UsersService } from './users/users.service';
import { UsersController } from './users/users.controller';
import { UsersModule } from './users/users.module';
import { PostsModule } from './posts/posts.module';
import { PotsController } from './pots/pots.controller';
import { CommentsModule } from './comments/comments.module';
import { TagService } from './tag/tag.service';
import { TagsModule } from './tags/tags.module';

@Module({
  imports: [PrismaModule, AuthModule, UsersModule, PostsModule, CommentsModule, TagsModule],
  controllers: [AppController, PrismaController, UsersController, PotsController],
  providers: [AppService, UsersService, TagService],
})
export class AppModule {}
