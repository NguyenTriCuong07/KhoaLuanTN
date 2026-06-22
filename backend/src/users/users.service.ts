import { BadRequestException, Injectable, NotFoundException, OnModuleInit } from "@nestjs/common";
import { InjectModel } from "@nestjs/mongoose";
import { Model } from "mongoose";
import * as bcrypt from "bcrypt";
import { CreateUserDto } from "./dto/create-user.dto";
import { UpdateUserRoleDto } from "./dto/update-user-role.dto";
import { UpdateUserStatusDto } from "./dto/update-user-status.dto";
import { User, UserDocument } from "./user.schema";

@Injectable()
export class UsersService implements OnModuleInit {
    constructor(@InjectModel(User.name) private readonly userModel: Model<UserDocument>) { }

    async onModuleInit() {
        const count = await this.userModel.countDocuments();
        if (count === 0) {
            const passwordHash = await bcrypt.hash("admin123", 10);
            await this.userModel.create({
                username: "admin",
                passwordHash,
                role: "admin",
                isActive: true,
            });
        }
    }

    async createUser(dto: CreateUserDto) {
        const existing = await this.userModel.findOne({ username: dto.username });
        if (existing) {
            throw new BadRequestException("Tên đăng nhập đã tồn tại");
        }
        const passwordHash = await bcrypt.hash(dto.password, 10);
        const created = await this.userModel.create({
            username: dto.username,
            passwordHash,
            role: dto.role,
            isActive: true,
        });
        return this.userModel.findById(created.id, { passwordHash: 0 });
    }

    async findByUsername(username: string) {
        return this.userModel.findOne({ username });
    }

    async findAll(filters: { role?: string; isActive?: string; query?: string }) {
        const filter: Record<string, unknown> = {};
        if (filters.role) {
            filter.role = filters.role;
        }
        if (filters.isActive !== undefined) {
            filter.isActive = filters.isActive === "true";
        }
        if (filters.query) {
            filter.username = new RegExp(filters.query, "i");
        }
        return this.userModel.find(filter, { passwordHash: 0 }).sort({ createdAt: -1 });
    }

    async findOne(id: string) {
        const user = await this.userModel.findById(id, { passwordHash: 0 });
        if (!user) {
            throw new NotFoundException("Không tìm thấy người dùng");
        }
        return user;
    }

    async updateRole(id: string, dto: UpdateUserRoleDto) {
        const user = await this.userModel.findByIdAndUpdate(
            id,
            { role: dto.role },
            { new: true, projection: { passwordHash: 0 } }
        );
        if (!user) {
            throw new NotFoundException("Không tìm thấy người dùng");
        }
        return user;
    }

    async updateStatus(id: string, dto: UpdateUserStatusDto) {
        const user = await this.userModel.findByIdAndUpdate(
            id,
            { isActive: dto.isActive },
            { new: true, projection: { passwordHash: 0 } }
        );
        if (!user) {
            throw new NotFoundException("Không tìm thấy người dùng");
        }
        return user;
    }

    async remove(id: string) {
        const user = await this.userModel.findByIdAndDelete(id, { projection: { passwordHash: 0 } });
        if (!user) {
            throw new NotFoundException("Không tìm thấy người dùng");
        }
        return user;
    }
}
