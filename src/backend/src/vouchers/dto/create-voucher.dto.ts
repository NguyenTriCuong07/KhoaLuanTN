import { Type } from "class-transformer";
import { IsDate, IsIn, IsInt, IsNotEmpty, IsOptional, IsString, Max, Min } from "class-validator";

export class CreateVoucherDto {
    @IsString()
    @IsNotEmpty()
    code: string;

    @IsInt()
    @Min(0)
    @Max(100)
    discountPercent: number;

    @Type(() => Date)
    @IsDate()
    startDate: Date;

    @Type(() => Date)
    @IsDate()
    endDate: Date;

    @IsString()
    @IsIn(["active", "inactive", "expired"])
    @IsOptional()
    status?: "active" | "inactive" | "expired";

    @IsInt()
    @Min(0)
    @IsOptional()
    usageLimit?: number;

    @IsString()
    @IsOptional()
    note?: string;
}
