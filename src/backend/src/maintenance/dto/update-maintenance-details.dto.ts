import { Type } from "class-transformer";
import { IsDate, IsMongoId, IsNumber, IsOptional, IsString, Min } from "class-validator";

export class UpdateMaintenanceDetailsDto {
    @IsMongoId()
    @IsOptional()
    facilityId?: string;

    @IsString()
    @IsOptional()
    title?: string;

    @Type(() => Date)
    @IsDate()
    @IsOptional()
    startTime?: Date;

    @Type(() => Date)
    @IsDate()
    @IsOptional()
    endTime?: Date;

    @IsString()
    @IsOptional()
    notes?: string;

    @Type(() => Number)
    @IsNumber()
    @Min(0)
    @IsOptional()
    cost?: number;
}
