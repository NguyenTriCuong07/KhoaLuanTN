import { Prop, Schema, SchemaFactory } from "@nestjs/mongoose";
import { Document } from "mongoose";

@Schema({ timestamps: true })
export class Revenue {
    @Prop({ required: true })
    category: string;

    @Prop({ required: true })
    amount: number;

    @Prop({ required: true })
    occurredAt: Date;

    @Prop()
    note?: string;
}

export type RevenueDocument = Revenue & Document;
export const RevenueSchema = SchemaFactory.createForClass(Revenue);
