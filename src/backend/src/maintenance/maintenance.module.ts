import { Module } from "@nestjs/common";
import { MongooseModule } from "@nestjs/mongoose";
import { MaintenanceController } from "./maintenance.controller";
import { MaintenanceService } from "./maintenance.service";
import { Maintenance, MaintenanceSchema } from "./maintenance.schema";
import { Booking, BookingSchema } from "../bookings/booking.schema";
import { Facility, FacilitySchema } from "../facilities/facility.schema";

@Module({
    imports: [
        MongooseModule.forFeature([
            { name: Maintenance.name, schema: MaintenanceSchema },
            { name: Booking.name, schema: BookingSchema },
            { name: Facility.name, schema: FacilitySchema },
        ]),
    ],
    controllers: [MaintenanceController],
    providers: [MaintenanceService],
})
export class MaintenanceModule { }
