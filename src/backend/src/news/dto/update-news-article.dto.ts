import { IsBoolean, IsDateString, IsEnum, IsOptional, IsString } from "class-validator";
import { NewsStatus, newsStatuses } from "../news.schema";

export class UpdateNewsArticleDto {
    @IsString()
    @IsOptional()
    title?: string;

    @IsString()
    @IsOptional()
    slug?: string;

    @IsString()
    @IsOptional()
    category?: string;

    @IsString()
    @IsOptional()
    summary?: string;

    @IsString()
    @IsOptional()
    content?: string;

    @IsString()
    @IsOptional()
    imageUrl?: string;

    @IsString()
    @IsOptional()
    imageType?: string;

    @IsEnum(newsStatuses)
    @IsOptional()
    status?: NewsStatus;

    @IsBoolean()
    @IsOptional()
    featured?: boolean;

    @IsBoolean()
    @IsOptional()
    important?: boolean;

    @IsDateString()
    @IsOptional()
    publishedAt?: string;
}
