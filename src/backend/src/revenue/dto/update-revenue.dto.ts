import { IsNumber, IsOptional, IsString, Min } from "class-validator";

export class UpdateRevenueDto {
    @IsString()
    @IsOptional()
    category?: string;

    @IsNumber()
    @Min(0)
    @IsOptional()
    amount?: number;

    @IsString()
    @IsOptional()
    note?: string;
}
