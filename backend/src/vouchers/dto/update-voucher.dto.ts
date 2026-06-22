import { Type } from "class-transformer";
import { IsDate, IsIn, IsInt, IsOptional, IsString, Max, Min } from "class-validator";

export class UpdateVoucherDto {
    @IsString()
    @IsOptional()
    code?: string;

    @IsInt()
    @Min(0)
    @Max(100)
    @IsOptional()
    discountPercent?: number;

    @Type(() => Date)
    @IsDate()
    @IsOptional()
    startDate?: Date;

    @Type(() => Date)
    @IsDate()
    @IsOptional()
    endDate?: Date;

    @IsString()
    @IsIn(["active", "inactive", "expired"])
    @IsOptional()
    status?: "active" | "inactive" | "expired";

    @IsInt()
    @Min(0)
    @IsOptional()
    usageLimit?: number;

    @IsInt()
    @Min(0)
    @IsOptional()
    usedCount?: number;

    @IsString()
    @IsOptional()
    note?: string;
}
