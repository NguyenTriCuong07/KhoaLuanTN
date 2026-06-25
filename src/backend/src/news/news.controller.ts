import { Body, Controller, Delete, Get, Param, Patch, Post, Query, UseGuards } from "@nestjs/common";
import { Roles } from "../common/decorators/roles.decorator";
import { JwtAuthGuard } from "../common/guards/jwt-auth.guard";
import { RolesGuard } from "../common/guards/roles.guard";
import { CreateNewsArticleDto } from "./dto/create-news-article.dto";
import { CreateNewsCategoryDto } from "./dto/create-news-category.dto";
import { UpdateNewsArticleDto } from "./dto/update-news-article.dto";
import { UpdateNewsCategoryDto } from "./dto/update-news-category.dto";
import { NewsService } from "./news.service";

@Controller("public/news")
export class PublicNewsController {
    constructor(private readonly newsService: NewsService) { }

    @Get("categories")
    findCategories() {
        return this.newsService.findCategories({ status: "active" });
    }

    @Get("featured")
    findFeatured() {
        return this.newsService.findPublicArticles({ featured: "true" });
    }

    @Get()
    findArticles(
        @Query("category") category?: string,
        @Query("keyword") keyword?: string,
        @Query("featured") featured?: string,
        @Query("important") important?: string
    ) {
        return this.newsService.findPublicArticles({ category, keyword, featured, important });
    }

    @Get(":identifier")
    findOne(@Param("identifier") identifier: string) {
        return this.newsService.findPublicArticle(identifier);
    }
}

@Controller("news")
@UseGuards(JwtAuthGuard, RolesGuard)
export class NewsController {
    constructor(private readonly newsService: NewsService) { }

    @Get("categories")
    @Roles("admin", "manager")
    findCategories(@Query("status") status?: string) {
        return this.newsService.findCategories({ status });
    }

    @Post("categories")
    @Roles("admin", "manager")
    createCategory(@Body() dto: CreateNewsCategoryDto) {
        return this.newsService.createCategory(dto);
    }

    @Patch("categories/:id")
    @Roles("admin", "manager")
    updateCategory(@Param("id") id: string, @Body() dto: UpdateNewsCategoryDto) {
        return this.newsService.updateCategory(id, dto);
    }

    @Delete("categories/:id")
    @Roles("admin")
    removeCategory(@Param("id") id: string) {
        return this.newsService.removeCategory(id);
    }

    @Get()
    @Roles("admin", "manager")
    findArticles(
        @Query("status") status?: string,
        @Query("category") category?: string,
        @Query("keyword") keyword?: string,
        @Query("featured") featured?: string,
        @Query("important") important?: string
    ) {
        return this.newsService.findArticles({ status, category, keyword, featured, important });
    }

    @Get(":id")
    @Roles("admin", "manager")
    findArticle(@Param("id") id: string) {
        return this.newsService.findArticle(id);
    }

    @Post()
    @Roles("admin", "manager")
    createArticle(@Body() dto: CreateNewsArticleDto) {
        return this.newsService.createArticle(dto);
    }

    @Patch(":id")
    @Roles("admin", "manager")
    updateArticle(@Param("id") id: string, @Body() dto: UpdateNewsArticleDto) {
        return this.newsService.updateArticle(id, dto);
    }

    @Delete(":id")
    @Roles("admin")
    removeArticle(@Param("id") id: string) {
        return this.newsService.removeArticle(id);
    }
}
