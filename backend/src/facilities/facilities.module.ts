import { Module } from "@nestjs/common";
import { MongooseModule } from "@nestjs/mongoose";
import { FacilitiesController, PublicFacilitiesController } from "./facilities.controller";
import { FacilitiesService } from "./facilities.service";
import { Facility, FacilitySchema } from "./facility.schema";

@Module({
    imports: [MongooseModule.forFeature([{ name: Facility.name, schema: FacilitySchema }])],
    controllers: [FacilitiesController, PublicFacilitiesController],
    providers: [FacilitiesService],
})
export class FacilitiesModule { }
