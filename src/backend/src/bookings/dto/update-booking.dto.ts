import { IsEnum, IsOptional, IsString } from "class-validator";
import { bookingStatuses, BookingStatus } from "../booking.schema";

export class UpdateBookingDto {
    @IsEnum(bookingStatuses)
    status: BookingStatus;

    @IsString()
    @IsOptional()
    notes?: string;
}
