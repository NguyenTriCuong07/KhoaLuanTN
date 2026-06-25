import { Module } from "@nestjs/common";
import { MongooseModule } from "@nestjs/mongoose";
import { NewsController, PublicNewsController } from "./news.controller";
import { NewsArticle, NewsArticleSchema, NewsCategory, NewsCategorySchema } from "./news.schema";
import { NewsService } from "./news.service";

@Module({
    imports: [
        MongooseModule.forFeature([
            { name: NewsArticle.name, schema: NewsArticleSchema },
            { name: NewsCategory.name, schema: NewsCategorySchema },
        ]),
    ],
    controllers: [NewsController, PublicNewsController],
    providers: [NewsService],
})
export class NewsModule { }
