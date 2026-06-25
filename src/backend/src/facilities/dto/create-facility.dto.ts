import { IsArray, IsEnum, IsMongoId, IsNotEmpty, IsNumber, IsOptional, IsString, Min } from "class-validator";
import { FacilityStatus, facilityStatuses } from "../facility.schema";

export class CreateFacilityDto {
    @IsString()
    @IsNotEmpty()
    name: string;

    @IsString()
    @IsNotEmpty()
    zone: string;

    @IsString()
    @IsOptional()
    address?: string;

    @IsString()
    @IsNotEmpty()
    type: string;

    @IsNumber()
    @Min(0)
    @IsOptional()
    capacity?: number;

    @IsNumber()
    @Min(0)
    @IsOptional()
    pricePerHour?: number;

    @IsString()
    @IsOptional()
    imageUrl?: string;

    @IsEnum(facilityStatuses)
    @IsOptional()
    status?: FacilityStatus;

    @IsString()
    @IsOptional()
    courtType?: string;

    @IsMongoId()
    @IsOptional()
    parentFacilityId?: string;

    @IsArray()
    @IsMongoId({ each: true })
    @IsOptional()
    childFacilityIds?: string[];
}
