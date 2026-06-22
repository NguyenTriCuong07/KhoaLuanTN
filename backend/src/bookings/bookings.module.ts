import { Module } from "@nestjs/common";
import { MongooseModule } from "@nestjs/mongoose";
import { Booking, BookingSchema } from "./booking.schema";
import { BookingsController, PublicBookingsController, SepayWebhookController } from "./bookings.controller";
import { BookingsService } from "./bookings.service";
import { Maintenance, MaintenanceSchema } from "../maintenance/maintenance.schema";
import { Facility, FacilitySchema } from "../facilities/facility.schema";

@Module({
    imports: [
        MongooseModule.forFeature([
            { name: Booking.name, schema: BookingSchema },
            { name: Maintenance.name, schema: MaintenanceSchema },
            { name: Facility.name, schema: FacilitySchema },
        ]),
    ],
    controllers: [BookingsController, PublicBookingsController, SepayWebhookController],
    providers: [BookingsService],
})
export class BookingsModule { }
