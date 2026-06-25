import { Prop, Schema, SchemaFactory } from "@nestjs/mongoose";
import { Document } from "mongoose";

export const newsStatuses = ["draft", "published", "hidden"] as const;
export type NewsStatus = (typeof newsStatuses)[number];

export const newsCategoryStatuses = ["active", "hidden"] as const;
export type NewsCategoryStatus = (typeof newsCategoryStatuses)[number];

@Schema({ timestamps: true })
export class NewsCategory {
    @Prop({ required: true, trim: true, unique: true })
    name: string;

    @Prop({ required: true, trim: true, unique: true })
    slug: string;

    @Prop({ trim: true })
    description?: string;

    @Prop({ required: true, enum: newsCategoryStatuses, default: "active" })
    status: NewsCategoryStatus;

    @Prop({ default: 0 })
    sortOrder: number;
}

@Schema({ timestamps: true })
export class NewsArticle {
    @Prop({ required: true, trim: true })
    title: string;

    @Prop({ required: true, trim: true, unique: true })
    slug: string;

    @Prop({ required: true, trim: true })
    category: string;

    @Prop({ required: true, trim: true })
    summary: string;

    @Prop({ required: true })
    content: string;

    @Prop()
    imageUrl?: string;

    @Prop({ default: "schedule" })
    imageType: string;

    @Prop({ required: true, enum: newsStatuses, default: "draft" })
    status: NewsStatus;

    @Prop({ default: false })
    featured: boolean;

    @Prop({ default: false })
    important: boolean;

    @Prop()
    publishedAt?: Date;
}

export type NewsCategoryDocument = NewsCategory & Document;
export type NewsArticleDocument = NewsArticle & Document;

export const NewsCategorySchema = SchemaFactory.createForClass(NewsCategory);
export const NewsArticleSchema = SchemaFactory.createForClass(NewsArticle);

NewsCategorySchema.index({ status: 1, sortOrder: 1, name: 1 });
NewsArticleSchema.index({ status: 1, publishedAt: -1, createdAt: -1 });
NewsArticleSchema.index({ category: 1, status: 1 });
NewsArticleSchema.index({ featured: 1, status: 1 });
