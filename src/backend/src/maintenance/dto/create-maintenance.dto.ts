import { Type } from "class-transformer";
import { IsDate, IsMongoId, IsNotEmpty, IsNumber, IsOptional, IsString, Min } from "class-validator";

export class CreateMaintenanceDto {
    @IsMongoId()
    facilityId: string;

    @IsString()
    @IsNotEmpty()
    title: string;

    @Type(() => Date)
    @IsDate()
    startTime: Date;

    @Type(() => Date)
    @IsDate()
    endTime: Date;

    @IsString()
    @IsOptional()
    notes?: string;

    @Type(() => Number)
    @IsNumber()
    @Min(0)
    @IsOptional()
    cost?: number;
}
