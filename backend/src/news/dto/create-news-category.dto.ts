import { IsEnum, IsNotEmpty, IsNumber, IsOptional, IsString, Min } from "class-validator";
import { NewsCategoryStatus, newsCategoryStatuses } from "../news.schema";

export class CreateNewsCategoryDto {
    @IsString()
    @IsNotEmpty()
    name: string;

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
