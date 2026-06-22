import { Type } from "class-transformer";
import { IsDate, IsNotEmpty, IsNumber, IsOptional, IsString, Min } from "class-validator";

export class CreateRevenueDto {
    @IsString()
    @IsNotEmpty()
    category: string;

    @IsNumber()
    @Min(0)
    amount: number;

    @Type(() => Date)
    @IsDate()
    occurredAt: Date;

    @IsString()
    @IsOptional()
    note?: string;
}
