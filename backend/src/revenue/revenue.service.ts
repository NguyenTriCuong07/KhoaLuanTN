import { Injectable, NotFoundException } from "@nestjs/common";
import { InjectModel } from "@nestjs/mongoose";
import { Model } from "mongoose";
import { CreateRevenueDto } from "./dto/create-revenue.dto";
import { UpdateRevenueDto } from "./dto/update-revenue.dto";
import { Revenue, RevenueDocument } from "./revenue.schema";

@Injectable()
export class RevenueService {
    constructor(@InjectModel(Revenue.name) private readonly revenueModel: Model<RevenueDocument>) { }

    async create(dto: CreateRevenueDto) {
        return this.revenueModel.create(dto);
    }

    async findAll(filters: { category?: string; from?: string; to?: string }) {
        const filter: Record<string, unknown> = {};
        if (filters.category) {
            filter.category = new RegExp(filters.category, "i");
        }
        if (filters.from || filters.to) {
            const fromDate = filters.from ? new Date(filters.from) : undefined;
            const toDate = filters.to ? new Date(filters.to) : undefined;
            filter.occurredAt = {
                ...(fromDate ? { $gte: fromDate } : {}),
                ...(toDate ? { $lte: toDate } : {}),
            };
        }
        return this.revenueModel.find(filter).sort({ occurredAt: -1 });
    }

    async findOne(id: string) {
        const record = await this.revenueModel.findById(id);
        if (!record) {
            throw new NotFoundException("Không tìm thấy bản ghi doanh thu");
        }
        return record;
    }

    async update(id: string, dto: UpdateRevenueDto) {
        const record = await this.revenueModel.findByIdAndUpdate(id, dto, { new: true });
        if (!record) {
            throw new NotFoundException("Không tìm thấy bản ghi doanh thu");
        }
        return record;
    }

    async remove(id: string) {
        const record = await this.revenueModel.findByIdAndDelete(id);
        if (!record) {
            throw new NotFoundException("Không tìm thấy bản ghi doanh thu");
        }
        return record;
    }

    async getSummary(filters: { month?: string; from?: string; to?: string }) {
        const match: Record<string, unknown> = {};
        if (filters.month) {
            const start = new Date(`${filters.month}-01T00:00:00.000Z`);
            const end = new Date(start);
            end.setMonth(end.getMonth() + 1);
            match.occurredAt = { $gte: start, $lt: end };
        } else if (filters.from || filters.to) {
            const fromDate = filters.from ? new Date(filters.from) : undefined;
            const toDate = filters.to ? new Date(filters.to) : undefined;
            match.occurredAt = {
                ...(fromDate ? { $gte: fromDate } : {}),
                ...(toDate ? { $lte: toDate } : {}),
            };
        }
        const result = await this.revenueModel.aggregate([
            { $match: match },
            { $group: { _id: null, total: { $sum: "$amount" }, count: { $sum: 1 } } },
        ]);
        return result[0] || { total: 0, count: 0 };
    }
}
