import { Injectable, NotFoundException } from "@nestjs/common";
import { InjectModel } from "@nestjs/mongoose";
import { Model } from "mongoose";
import { CreateFacilityDto } from "./dto/create-facility.dto";
import { UpdateFacilityDto } from "./dto/update-facility.dto";
import { Facility, FacilityDocument } from "./facility.schema";

@Injectable()
export class FacilitiesService {
    constructor(@InjectModel(Facility.name) private readonly facilityModel: Model<FacilityDocument>) { }

    async create(dto: CreateFacilityDto) {
        return this.facilityModel.create(dto);
    }

    async findAll(filters: { zone?: string; status?: string; type?: string; name?: string }) {
        const filter: Record<string, unknown> = {};
        if (filters.zone) {
            filter.zone = new RegExp(filters.zone, "i");
        }
        if (filters.status) {
            filter.status = filters.status;
        }
        if (filters.type) {
            filter.type = new RegExp(filters.type, "i");
        }
        if (filters.name) {
            filter.name = new RegExp(filters.name, "i");
        }
        return this.facilityModel.find(filter).sort({ createdAt: -1 });
    }

    async findOne(id: string) {
        const facility = await this.facilityModel.findById(id);
        if (!facility) {
            throw new NotFoundException("Không tìm thấy sân");
        }
        return facility;
    }

    async update(id: string, dto: UpdateFacilityDto) {
        const facility = await this.facilityModel.findByIdAndUpdate(id, dto, { new: true });
        if (!facility) {
            throw new NotFoundException("Không tìm thấy sân");
        }
        return facility;
    }

    async remove(id: string) {
        const facility = await this.facilityModel.findByIdAndDelete(id);
        if (!facility) {
            throw new NotFoundException("Không tìm thấy sân");
        }
        return facility;
    }
}
