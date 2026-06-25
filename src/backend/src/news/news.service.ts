import { BadRequestException, Injectable, NotFoundException } from "@nestjs/common";
import { InjectModel } from "@nestjs/mongoose";
import { Model } from "mongoose";
import { CreateNewsArticleDto } from "./dto/create-news-article.dto";
import { CreateNewsCategoryDto } from "./dto/create-news-category.dto";
import { UpdateNewsArticleDto } from "./dto/update-news-article.dto";
import { UpdateNewsCategoryDto } from "./dto/update-news-category.dto";
import {
    NewsArticle,
    NewsArticleDocument,
    NewsCategory,
    NewsCategoryDocument,
    NewsStatus,
    newsStatuses,
} from "./news.schema";

const defaultCategories = ["Thông báo", "Sự kiện", "Lịch thi đấu", "Bảo trì", "Quy định sử dụng"];

const defaultSeedCategories = ["Thông báo", "Sự kiện", "Lịch thi đấu", "Bảo trì", "Quy định sử dụng"];

const defaultArticles = [
    {
        title: "Khánh thành sân bóng đá cỏ nhân tạo tại Trường Đại học Trà Vinh",
        slug: "khanh-thanh-san-bong-da-co-nhan-tao-tvu",
        category: "Sự kiện",
        summary:
            "Trường Đại học Trà Vinh đưa vào sử dụng sân bóng đá cỏ nhân tạo tại khu I, tạo thêm không gian luyện tập, thi đấu và tổ chức hoạt động thể thao cho sinh viên, cán bộ giảng viên.",
        content:
            "Ngày 28/04/2023, Trường Đại học Trà Vinh tổ chức lễ khánh thành sân bóng đá cỏ nhân tạo tại khu I. Công trình được đưa vào sử dụng cùng thời điểm diễn ra hoạt động giao lưu bóng đá chào mừng các ngày lễ lớn trong tháng 4 và tháng 5.\n\nSân bóng đá cỏ nhân tạo góp phần phục vụ giảng dạy, học tập giáo dục thể chất, đồng thời tạo môi trường rèn luyện thể thao lành mạnh cho học sinh, sinh viên, cán bộ và giảng viên. Công trình cũng hỗ trợ tốt hơn cho các hoạt động đào tạo liên quan đến quản lý thể dục thể thao.\n\nTheo thông tin từ Trường Đại học Trà Vinh, sân được xây dựng trong khoảng hai tháng, có tổng diện tích 3.080 m2, gồm 3 sân 5 người có thể ghép thành 1 sân 7 người, với kinh phí đầu tư hơn 1 tỷ đồng.\n\nTrong khuôn khổ sự kiện, giải bóng đá nam tranh cúp TVU diễn ra với sự tham gia của bốn đội. Đội Trường Đại học Trà Vinh giành chức vô địch sau chiến thắng 1-0 trong trận chung kết.\n\nNguồn tham khảo: https://www.tvu.edu.vn/khanh-thanh-san-bong-da-co-nhan-tao-va-giao-luu-bong-da-tai-truong-dai-hoc-tra-vinh/",
        imageType: "football",
        imageUrl: "https://www.tvu.edu.vn/wp-content/uploads/2023/04/IMG_2872.jpg",
        status: "published" as const,
        featured: true,
        important: true,
        publishedAt: new Date("2023-04-29T00:00:00.000Z"),
    },
    {
        title: "Khánh thành khu giảng dạy và luyện tập thể dục thể thao",
        slug: "khanh-thanh-khu-giang-day-luyen-tap-the-duc-the-thao-tvu",
        category: "Sự kiện",
        summary:
            "Trường Đại học Trà Vinh đưa vào sử dụng khu giảng dạy và luyện tập thể dục thể thao, bổ sung không gian học tập, thi đấu và rèn luyện cho sinh viên.",
        content:
            "Ngày 12/10/2024, Trường Đại học Trà Vinh khánh thành và đưa vào sử dụng công trình khu giảng dạy và luyện tập thể dục thể thao. Công trình góp phần tăng cường cơ sở vật chất phục vụ giảng dạy giáo dục thể chất, luyện tập và tổ chức các hoạt động thể thao trong trường.\n\nKhu giảng dạy và luyện tập được khởi công từ ngày 07/06/2024, gồm hạng mục nhà thi đấu diện tích 754 m2, sân tennis diện tích 790 m2, cùng sân đường và hệ thống thoát nước. Tổng mức đầu tư công trình là 5,7 tỷ đồng.\n\nViệc hoàn thành công trình tạo thêm điều kiện để sinh viên học tập, thi đấu, rèn luyện sức khỏe và phát triển thể chất. Đây cũng là một phần trong định hướng hiện đại hóa cơ sở vật chất, nâng cao chất lượng đào tạo và mở rộng quy mô hoạt động của Trường Đại học Trà Vinh.\n\nDịp này, Khoa Giáo dục thể chất trao quyết định thành lập các câu lạc bộ thể thao gồm bóng đá nam, bóng đá nữ, bóng chuyền, bi sắt và pickleball, góp phần mở rộng phong trào thể dục thể thao trong sinh viên.\n\nNguồn tham khảo: https://www.tvu.edu.vn/khanh-thanh-khu-giang-day-va-luyen-tap-the-duc-the-thao/",
        imageType: "facility",
        imageUrl: "https://www.tvu.edu.vn/wp-content/uploads/2025/06/P1210126.jpg",
        status: "published" as const,
        featured: false,
        important: true,
        publishedAt: new Date("2024-10-12T00:00:00.000Z"),
    },
];

function makeSlug(value: string) {
    return value
        .trim()
        .toLowerCase()
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
        .replace(/đ/g, "d")
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/^-+|-+$/g, "");
}

function assertStatus(status?: string) {
    if (status && !newsStatuses.includes(status as NewsStatus)) {
        throw new BadRequestException("Trạng thái tin tức không hợp lệ.");
    }
}

function dateOrNow(value?: string) {
    return value ? new Date(value) : new Date();
}

@Injectable()
export class NewsService {
    constructor(
        @InjectModel(NewsArticle.name) private readonly articleModel: Model<NewsArticleDocument>,
        @InjectModel(NewsCategory.name) private readonly categoryModel: Model<NewsCategoryDocument>
    ) { }

    async ensureDefaultCategories() {
        await this.cleanupBrokenCategories();
        await Promise.all(
            [...defaultCategories, ...defaultSeedCategories].map((name, index) =>
                this.categoryModel.updateOne(
                    { slug: makeSlug(name) },
                    {
                        $setOnInsert: {
                            name,
                            slug: makeSlug(name),
                            status: "active",
                            sortOrder: index,
                        },
                    },
                    { upsert: true }
                )
            )
        );
    }

    async ensureDefaultArticles() {
        await this.ensureDefaultCategories();
        const existingCount = await this.articleModel.countDocuments();
        if (existingCount > 0) {
            return;
        }
        await Promise.all(
            defaultArticles.map((article) =>
                this.articleModel.updateOne(
                    { slug: article.slug },
                    { $setOnInsert: article },
                    { upsert: true }
                )
            )
        );
    }

    async createCategory(dto: CreateNewsCategoryDto) {
        const name = dto.name.trim();
        const slug = makeSlug(dto.slug || name);
        if (!slug) {
            throw new BadRequestException("Slug danh mục không hợp lệ.");
        }

        await this.assertUniqueCategory(slug);
        return this.categoryModel.create({
            ...dto,
            name,
            slug,
            status: dto.status || "active",
            sortOrder: dto.sortOrder || 0,
        });
    }

    async findCategories(filters: { status?: string }) {
        await this.ensureDefaultCategories();
        const filter: Record<string, unknown> = {
            name: { $not: /�|ï¿½/ },
        };
        if (filters.status) filter.status = filters.status;
        return this.categoryModel.find(filter).sort({ sortOrder: 1, name: 1 });
    }

    async updateCategory(id: string, dto: UpdateNewsCategoryDto) {
        const payload = {
            ...dto,
            ...(dto.name ? { name: dto.name.trim() } : {}),
            ...(dto.slug || dto.name ? { slug: makeSlug(dto.slug || dto.name || "") } : {}),
        };

        if (payload.slug) {
            await this.assertUniqueCategory(payload.slug, id);
        }

        const category = await this.categoryModel.findByIdAndUpdate(id, payload, { new: true });
        if (!category) {
            throw new NotFoundException("Không tìm thấy danh mục tin tức.");
        }
        return category;
    }

    async removeCategory(id: string) {
        const category = await this.categoryModel.findById(id);
        if (!category) {
            throw new NotFoundException("Không tìm thấy danh mục tin tức.");
        }

        const usedCount = await this.articleModel.countDocuments({ category: category.name });
        if (usedCount > 0) {
            throw new BadRequestException("Danh mục đang có bài viết, vui lòng ẩn danh mục thay vì xóa.");
        }

        return this.categoryModel.findByIdAndDelete(id);
    }

    async createArticle(dto: CreateNewsArticleDto) {
        await this.ensureCategoryAvailable(dto.category);
        const slug = makeSlug(dto.slug || dto.title);
        await this.assertUniqueArticle(slug);

        const status = dto.status || "draft";
        return this.articleModel.create({
            ...dto,
            title: dto.title.trim(),
            slug,
            category: dto.category.trim(),
            status,
            imageType: dto.imageType || "schedule",
            featured: Boolean(dto.featured),
            important: Boolean(dto.important),
            publishedAt: status === "published" ? dateOrNow(dto.publishedAt) : dto.publishedAt ? new Date(dto.publishedAt) : undefined,
        });
    }

    async findArticles(filters: { status?: string; category?: string; keyword?: string; featured?: string; important?: string }) {
        await this.ensureDefaultArticles();
        assertStatus(filters.status);
        const filter: Record<string, unknown> = {
            category: { $not: /�|ï¿½/ },
        };

        if (filters.status) filter.status = filters.status;
        if (filters.category) filter.category = filters.category;
        if (filters.featured !== undefined) filter.featured = filters.featured === "true";
        if (filters.important !== undefined) filter.important = filters.important === "true";
        if (filters.keyword) {
            const search = new RegExp(filters.keyword.trim(), "i");
            filter.$or = [{ title: search }, { summary: search }, { content: search }, { category: search }];
        }

        return this.articleModel.find(filter).sort({ publishedAt: -1, createdAt: -1 });
    }

    async findPublicArticles(filters: { category?: string; keyword?: string; featured?: string; important?: string }) {
        return this.findArticles({ ...filters, status: "published" });
    }

    async findArticle(id: string) {
        const article = await this.articleModel.findById(id);
        if (!article) {
            throw new NotFoundException("Không tìm thấy bài viết.");
        }
        return article;
    }

    async findPublicArticle(identifier: string) {
        const article = await this.articleModel.findOne({
            status: "published",
            category: { $not: /�|ï¿½/ },
            $or: [{ slug: identifier }, ...(identifier.match(/^[a-f\d]{24}$/i) ? [{ _id: identifier }] : [])],
        });
        if (!article) {
            throw new NotFoundException("Không tìm thấy bài viết.");
        }
        return article;
    }

    async updateArticle(id: string, dto: UpdateNewsArticleDto) {
        if (dto.category) {
            await this.ensureCategoryAvailable(dto.category);
        }

        const payload: Record<string, unknown> = {
            ...dto,
            ...(dto.title ? { title: dto.title.trim() } : {}),
            ...(dto.category ? { category: dto.category.trim() } : {}),
        };

        if (dto.slug || dto.title) {
            payload.slug = makeSlug(dto.slug || dto.title || "");
            await this.assertUniqueArticle(payload.slug as string, id);
        }

        if (dto.publishedAt) {
            payload.publishedAt = new Date(dto.publishedAt);
        }

        if (dto.status === "published") {
            const existing = await this.articleModel.findById(id);
            if (!existing) {
                throw new NotFoundException("Không tìm thấy bài viết.");
            }
            payload.publishedAt = payload.publishedAt || existing.publishedAt || new Date();
        }

        const article = await this.articleModel.findByIdAndUpdate(id, payload, { new: true });
        if (!article) {
            throw new NotFoundException("Không tìm thấy bài viết.");
        }
        return article;
    }

    async removeArticle(id: string) {
        const article = await this.articleModel.findByIdAndDelete(id);
        if (!article) {
            throw new NotFoundException("Không tìm thấy bài viết.");
        }
        return article;
    }

    private async cleanupBrokenCategories() {
        await this.categoryModel.deleteMany({
            $or: [
                { name: /�|ï¿½/ },
                { slug: "th-ng-b-o" },
                { slug: "th-ng-bao" },
            ],
        });
    }

    private async ensureCategoryAvailable(name: string) {
        await this.ensureDefaultCategories();
        const cleanName = name.trim();
        const slug = makeSlug(cleanName);
        if (!slug || /�|ï¿½/.test(cleanName)) {
            throw new BadRequestException("Danh mục tin tức không hợp lệ.");
        }

        const category = await this.categoryModel.findOne({
            $or: [{ name: cleanName }, { slug }],
        });

        if (!category) {
            await this.categoryModel.create({
                name: cleanName,
                slug,
                status: "active",
                sortOrder: defaultCategories.length,
            });
            return;
        }

        if (category.status === "hidden") {
            throw new BadRequestException("Danh mục tin tức đang bị ẩn.");
        }
    }

    private async assertUniqueCategory(slug: string, excludeId?: string) {
        const existing = await this.categoryModel.findOne({ slug, ...(excludeId ? { _id: { $ne: excludeId } } : {}) });
        if (existing) {
            throw new BadRequestException("Slug danh mục đã tồn tại.");
        }
    }

    private async assertUniqueArticle(slug: string, excludeId?: string) {
        if (!slug) {
            throw new BadRequestException("Slug bài viết không hợp lệ.");
        }
        const existing = await this.articleModel.findOne({ slug, ...(excludeId ? { _id: { $ne: excludeId } } : {}) });
        if (existing) {
            throw new BadRequestException("Slug bài viết đã tồn tại.");
        }
    }
}
