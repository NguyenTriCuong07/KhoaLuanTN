import { Module } from "@nestjs/common";
import { MongooseModule } from "@nestjs/mongoose";
import "./config/env";
import { AppController } from "./app.controller";
import { AppService } from "./app.service";
import { AuthModule } from "./auth/auth.module";
import { BookingsModule } from "./bookings/bookings.module";
import { ContactsModule } from "./contacts/contacts.module";
import { FacilitiesModule } from "./facilities/facilities.module";
import { HealthModule } from "./health/health.module";
import { MaintenanceModule } from "./maintenance/maintenance.module";
import { NewsModule } from "./news/news.module";
import { RevenueModule } from "./revenue/revenue.module";
import { SeedModule } from "./seed/seed.module";
import { UsersModule } from "./users/users.module";
import { VouchersModule } from "./vouchers/vouchers.module";

@Module({
    imports: [
        MongooseModule.forRoot(process.env.MONGO_URI || "mongodb://localhost:27017/tvugym"),
        HealthModule,
        UsersModule,
        AuthModule,
        FacilitiesModule,
        BookingsModule,
        ContactsModule,
        MaintenanceModule,
        NewsModule,
        RevenueModule,
        VouchersModule,
        SeedModule,
    ],
    controllers: [AppController],
    providers: [AppService],
})
export class AppModule { }
