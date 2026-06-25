import { Type } from "class-transformer";
import { IsDate, IsMongoId, IsNotEmpty, IsOptional, IsString } from "class-validator";

export class CreateBookingDto {
    @IsMongoId()
    facilityId: string;

    @IsString()
    @IsNotEmpty()
    requesterName: string;

    @IsString()
    @IsNotEmpty()
    purpose: string;

    @IsString()
    @IsOptional()
    courtName?: string;

    @IsString()
    @IsOptional()
    requestType?: string;

    @IsString()
    @IsOptional()
    phone?: string;

    @IsString()
    @IsOptional()
    email?: string;

    @IsString()
    @IsOptional()
    paymentMethod?: string;

    @IsString()
    @IsOptional()
    promoCode?: string;

    @Type(() => Date)
    @IsDate()
    startTime: Date;

    @Type(() => Date)
    @IsDate()
    endTime: Date;

    @IsString()
    @IsOptional()
    notes?: string;
}
