import { Prop, Schema, SchemaFactory } from "@nestjs/mongoose";
import { Document, Types } from "mongoose";

export const maintenanceStatuses = ["scheduled", "in_progress", "done"] as const;
export type MaintenanceStatus = (typeof maintenanceStatuses)[number];

@Schema({ timestamps: true })
export class Maintenance {
    @Prop({ type: Types.ObjectId, ref: "Facility", required: true })
    facilityId: Types.ObjectId;

    @Prop({ required: true })
    title: string;

    @Prop({ required: true })
    startTime: Date;

    @Prop({ required: true })
    endTime: Date;

    @Prop({ required: true, enum: maintenanceStatuses, default: "scheduled" })
    status: MaintenanceStatus;

    @Prop({ default: 0 })
    cost: number;

    @Prop()
    notes?: string;
}

export type MaintenanceDocument = Maintenance & Document;
export const MaintenanceSchema = SchemaFactory.createForClass(Maintenance);
