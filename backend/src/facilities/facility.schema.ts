import { Prop, Schema, SchemaFactory } from "@nestjs/mongoose";
import { Document, Types } from "mongoose";

export const facilityStatuses = ["active", "maintenance", "inactive"] as const;
export type FacilityStatus = (typeof facilityStatuses)[number];

@Schema({ timestamps: true })
export class Facility {
    @Prop({ required: true })
    name: string;

    @Prop({ required: true })
    zone: string;

    @Prop()
    address?: string;

    @Prop({ required: true })
    type: string;

    @Prop({ default: 0 })
    capacity: number;

    @Prop({ default: 0 })
    pricePerHour: number;

    @Prop()
    imageUrl?: string;

    @Prop({ required: true, enum: facilityStatuses, default: "active" })
    status: FacilityStatus;

    @Prop()
    courtType?: string;

    @Prop({ type: Types.ObjectId, ref: "Facility" })
    parentFacilityId?: Types.ObjectId;

    @Prop({ type: [{ type: Types.ObjectId, ref: "Facility" }], default: [] })
    childFacilityIds: Types.ObjectId[];
}

export type FacilityDocument = Facility & Document;
export const FacilitySchema = SchemaFactory.createForClass(Facility);
