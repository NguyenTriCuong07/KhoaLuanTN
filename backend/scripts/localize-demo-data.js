const mongoose = require("mongoose");

const uri = process.env.MONGO_URI || "mongodb://localhost:27017/tvugym";

const updates = {
    facilities: [
        ["Main Arena", { name: "Nhà thi đấu chính", zone: "Khu trung tâm", type: "Sân trong nhà" }],
        ["Training Hall", { name: "Nhà tập luyện", zone: "Khu phía Đông", type: "Đa năng" }],
        ["Community Field", { name: "Sân cộng đồng", zone: "Ngoài trời", type: "Sân ngoài trời" }],
    ],
    maintenances: [
        ["Floor inspection", { title: "Kiểm tra mặt sàn", notes: "Kiểm tra an toàn định kỳ hằng năm." }],
        ["Lighting maintenance", { title: "Bảo trì hệ thống chiếu sáng", notes: "Thay các tấm đèn LED." }],
    ],
    bookings: [
        ["Faculty of Sports", { requesterName: "Khoa Giáo dục thể chất", purpose: "Buổi tập luyện" }],
        ["Student Union", { requesterName: "Đoàn Thanh niên", purpose: "Giải đấu liên khoa" }],
        ["Community Club", { requesterName: "Câu lạc bộ cộng đồng", purpose: "Trận giao hữu" }],
    ],
    revenues: [
        ["Arena rental", { category: "Cho thuê nhà thi đấu", note: "Lịch đặt nhà thi đấu chính" }],
        ["Equipment service", { category: "Dịch vụ thiết bị", note: "Lắp đặt hệ thống âm thanh" }],
        ["Facility rental", { category: "Cho thuê cơ sở vật chất", note: "Buổi sử dụng nhà tập luyện" }],
    ],
};

async function run() {
    await mongoose.connect(uri);
    const db = mongoose.connection.db;

    for (const [name, data] of updates.facilities) {
        await db.collection("facilities").updateMany({ name }, { $set: data });
    }
    for (const [title, data] of updates.maintenances) {
        await db.collection("maintenances").updateMany({ title }, { $set: data });
    }
    for (const [requesterName, data] of updates.bookings) {
        await db.collection("bookings").updateMany({ requesterName }, { $set: data });
    }
    for (const [category, data] of updates.revenues) {
        await db.collection("revenues").updateMany({ category }, { $set: data });
    }

    await mongoose.disconnect();
    console.log("Đã cập nhật dữ liệu mẫu sang tiếng Việt.");
}

run().catch((error) => {
    console.error(error);
    process.exit(1);
});
