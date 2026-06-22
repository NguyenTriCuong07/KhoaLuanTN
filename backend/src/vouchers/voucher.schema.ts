import { Prop, Schema, SchemaFactory } from "@nestjs/mongoose";
import { Document } from "mongoose";

export const voucherStatuses = ["active", "inactive", "expired"] as const;
export type VoucherStatus = (typeof voucherStatuses)[number];

@Schema({ timestamps: true })
export class Voucher {
    @Prop({ required: true, unique: true, uppercase: true, trim: true })
    code: string;

    @Prop({ required: true, min: 0, max: 100 })
    discountPercent: number;

    @Prop({ required: true })
    startDate: Date;

    @Prop({ required: true })
    endDate: Date;

    @Prop({ required: true, enum: voucherStatuses, default: "active" })
    status: VoucherStatus;

    @Prop({ default: 0 })
    usageLimit: number;

    @Prop({ default: 0 })
    usedCount: number;

    @Prop()
    note?: string;

    createdAt?: Date;

    updatedAt?: Date;
}

export type VoucherDocument = Voucher & Document;
export const VoucherSchema = SchemaFactory.createForClass(Voucher);
