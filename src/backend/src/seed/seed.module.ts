import { Module } from "@nestjs/common";
import { MongooseModule } from "@nestjs/mongoose";
import { Booking, BookingSchema } from "../bookings/booking.schema";
import { Facility, FacilitySchema } from "../facilities/facility.schema";
import { Maintenance, MaintenanceSchema } from "../maintenance/maintenance.schema";
import { Revenue, RevenueSchema } from "../revenue/revenue.schema";
import { User, UserSchema } from "../users/user.schema";
import { SeedService } from "./seed.service";

@Module({
    imports: [
        MongooseModule.forFeature([
            { name: Facility.name, schema: FacilitySchema },
            { name: Booking.name, schema: BookingSchema },
            { name: Maintenance.name, schema: MaintenanceSchema },
            { name: Revenue.name, schema: RevenueSchema },
            { name: User.name, schema: UserSchema },
        ]),
    ],
    providers: [SeedService],
})
export class SeedModule { }
