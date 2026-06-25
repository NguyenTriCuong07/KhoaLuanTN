import { IsEnum, IsNumber, IsOptional, IsString, Min } from "class-validator";
import { NewsCategoryStatus, newsCategoryStatuses } from "../news.schema";

export class UpdateNewsCategoryDto {
    @IsString()
    @IsOptional()
    name?: string;

    @IsString()
    @IsOptional()
    slug?: string;

    @IsString()
    @IsOptional()
    description?: string;

    @IsEnum(newsCategoryStatuses)
    @IsOptional()
    status?: NewsCategoryStatus;

    @IsNumber()
    @Min(0)
    @IsOptional()
    sortOrder?: number;
}
