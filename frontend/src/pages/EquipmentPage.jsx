import { useEffect, useState } from "react";
import { apiClient } from "../api/client.js";
import RoleGate from "../components/RoleGate.jsx";
import { useAuth } from "../context/AuthContext.jsx";

const facilityFormDefault = {
    name: "",
    zone: "",
    address: "",
    type: "",
    capacity: 0,
    pricePerHour: 0,
    imageUrl: "",
    status: "active",
};

const maintenanceFormDefault = {
    facilityId: "",
    title: "",
    startTime: "",
    endTime: "",
    notes: "",
};

const statusLabels = {
    active: "Đang hoạt động",
    maintenance: "Bảo trì",
    inactive: "Ngừng hoạt động",
    scheduled: "Đã lên lịch",
    in_progress: "Đang thực hiện",
    done: "Hoàn tất",
};

const imageLabels = {
    "volleyball-indoor": "BC",
    "volleyball-outdoor": "BC",
    badminton: "CL",
    pickleball: "PB",
    basketball: "BR",
    "football-5": "5",
    "football-7": "7",
};

const currency = new Intl.NumberFormat("vi-VN");

function formatMoney(value) {
    return `${currency.format(value || 0)} VND`;
}

function FacilityThumb({ imageUrl, type }) {
    if (imageUrl?.startsWith("data:image/")) {
        return (
            <img
                className="facility-thumb uploaded"
                src={imageUrl}
                alt={type ? `Ảnh sân ${type}` : "Ảnh sân"}
            />
        );
    }

    const key = imageUrl || type?.toLowerCase() || "court";
    return (
        <div className={`facility-thumb ${key}`}>
            <span>{imageLabels[key] || "Sân"}</span>
        </div>
    );
}

function normalizeFacilityPayload(form) {
    return {
        ...form,
        capacity: Number(form.capacity),
        pricePerHour: Number(form.pricePerHour),
    };
}

const MAX_SOURCE_IMAGE_SIZE = 12 * 1024 * 1024;
const MAX_IMAGE_EDGE = 1400;

function loadDeviceImage(src) {
    return new Promise((resolve, reject) => {
        const image = new Image();
        image.onload = () => resolve(image);
        image.onerror = reject;
        image.src = src;
    });
}

async function readDeviceImageFile(file, onLoad, onError) {
    if (!file) {
        onLoad("");
        return;
    }
    if (!file.type.startsWith("image/")) {
        onError("Vui lòng chọn đúng file hình ảnh.");
        return;
    }
    if (file.size > MAX_SOURCE_IMAGE_SIZE) {
        onError("Ảnh quá lớn. Vui lòng chọn ảnh dưới 12MB.");
        return;
    }

    const sourceUrl = URL.createObjectURL(file);
    try {
        const image = await loadDeviceImage(sourceUrl);
        const ratio = Math.min(1, MAX_IMAGE_EDGE / Math.max(image.width, image.height));
        const width = Math.max(1, Math.round(image.width * ratio));
        const height = Math.max(1, Math.round(image.height * ratio));
        const canvas = document.createElement("canvas");
        canvas.width = width;
        canvas.height = height;

        const context = canvas.getContext("2d");
        context.fillStyle = "#ffffff";
        context.fillRect(0, 0, width, height);
        context.drawImage(image, 0, 0, width, height);

        let quality = 0.86;
        let imageUrl = canvas.toDataURL("image/jpeg", quality);
        while (imageUrl.length > 4.6 * 1024 * 1024 && quality > 0.56) {
            quality -= 0.08;
            imageUrl = canvas.toDataURL("image/jpeg", quality);
        }

        onLoad(imageUrl);
    } catch {
        onError("Không thể đọc ảnh. Vui lòng chọn ảnh khác.");
    } finally {
        URL.revokeObjectURL(sourceUrl);
    }
}

function readImageFile(file, onLoad, onError) {
    if (!file) {
        onLoad("");
        return;
    }
    if (!file.type.startsWith("image/")) {
        onError("Vui lòng chọn đúng file hình ảnh.");
        return;
    }
    if (file.size > 2 * 1024 * 1024) {
        onError("Ảnh không được vượt quá 2MB.");
        return;
    }

    const reader = new FileReader();
    reader.onload = () => onLoad(String(reader.result));
    reader.readAsDataURL(file);
}

export default function EquipmentPage() {
    const { user } = useAuth();
    const isAdmin = user?.role === "admin";
    const [facilities, setFacilities] = useState([]);
    const [maintenance, setMaintenance] = useState([]);
    const [facilityForm, setFacilityForm] = useState(facilityFormDefault);
    const [maintenanceForm, setMaintenanceForm] = useState(maintenanceFormDefault);
    const [selectedFacility, setSelectedFacility] = useState(null);
    const [editForm, setEditForm] = useState(facilityFormDefault);
    const [message, setMessage] = useState("");
    const [detailMessage, setDetailMessage] = useState("");

    const loadData = () => {
        return Promise.all([apiClient.getFacilities(), apiClient.getMaintenance()]).then(
            ([facilityData, maintenanceData]) => {
                setFacilities(facilityData);
                setMaintenance(maintenanceData);
                return facilityData;
            }
        );
    };

    useEffect(() => {
        loadData();
    }, []);

    const openDetail = (facility) => {
        setSelectedFacility(facility);
        setEditForm({
            name: facility.name || "",
            zone: facility.zone || "",
            address: facility.address || "",
            type: facility.type || "",
            capacity: facility.capacity || 0,
            pricePerHour: facility.pricePerHour || 0,
            imageUrl: facility.imageUrl || "",
            status: facility.status || "active",
        });
        setDetailMessage("");
    };

    const closeDetail = () => {
        setSelectedFacility(null);
        setDetailMessage("");
    };

    const handleImageChange = (event) => {
        readDeviceImageFile(
            event.target.files?.[0],
            (imageUrl) => {
                setFacilityForm((prev) => ({ ...prev, imageUrl }));
                setMessage("");
            },
            (error) => {
                setMessage(error);
                event.target.value = "";
            }
        );
    };

    const handleEditImageChange = (event) => {
        readDeviceImageFile(
            event.target.files?.[0],
            (imageUrl) => {
                setEditForm((prev) => ({ ...prev, imageUrl }));
                setDetailMessage("");
            },
            (error) => {
                setDetailMessage(error);
                event.target.value = "";
            }
        );
    };

    const handleFacilitySubmit = async (event) => {
        event.preventDefault();
        setMessage("");
        try {
            await apiClient.createFacility(normalizeFacilityPayload(facilityForm));
            setFacilityForm(facilityFormDefault);
            event.currentTarget.reset();
            setMessage("Đã thêm sân.");
            await loadData();
        } catch (err) {
            setMessage(err.message);
        }
    };

    const handleFacilityUpdate = async (event) => {
        event.preventDefault();
        if (!selectedFacility) return;

        setDetailMessage("");
        try {
            const updated = await apiClient.updateFacility(
                selectedFacility._id,
                normalizeFacilityPayload(editForm)
            );
            const facilityData = await loadData();
            setSelectedFacility(facilityData.find((item) => item._id === updated._id) || updated);
            setDetailMessage("Đã cập nhật thông tin sân.");
        } catch (err) {
            setDetailMessage(err.message);
        }
    };

    const handleFacilityDelete = async () => {
        if (!selectedFacility) return;
        const confirmed = window.confirm(`Xóa "${selectedFacility.name}" khỏi danh sách sân?`);
        if (!confirmed) return;

        setDetailMessage("");
        try {
            await apiClient.deleteFacility(selectedFacility._id);
            closeDetail();
            setMessage("Đã xóa sân.");
            await loadData();
        } catch (err) {
            setDetailMessage(err.message);
        }
    };

    const handleMaintenanceSubmit = async (event) => {
        event.preventDefault();
        setMessage("");
        try {
            await apiClient.createMaintenance(maintenanceForm);
            setMaintenanceForm(maintenanceFormDefault);
            setMessage("Đã lên lịch bảo trì.");
            await loadData();
        } catch (err) {
            setMessage(err.message);
        }
    };

    const selectedMaintenance = selectedFacility
        ? maintenance.filter((item) => item.facilityId === selectedFacility._id)
        : [];

    return (
        <RoleGate allowed={["admin", "manager"]}>
            <section className="facility-page">
                <article className="admin-card facility-list-card">
                    <div className="facility-list-head">
                        <h2>Danh sách sân</h2>
                        <span>{facilities.length} sân đang quản lý</span>
                    </div>
                    <div className="facility-table">
                        <div className="facility-row facility-head">
                            <span>#</span>
                            <span>Loại sân</span>
                            <span>Tên sân</span>
                            <span>Hình ảnh</span>
                            <span>Giá sân</span>
                            <span>Trạng thái</span>
                            <span>Thao tác</span>
                        </div>
                        {facilities.map((item, index) => (
                            <div className="facility-row" key={item._id}>
                                <span>{index + 1}</span>
                                <span>{item.type}</span>
                                <span>{item.name}</span>
                                <FacilityThumb imageUrl={item.imageUrl} type={item.type} />
                                <span>{formatMoney(item.pricePerHour)}</span>
                                <span className={`status ${item.status}`}>
                                    {statusLabels[item.status] || item.status}
                                </span>
                                <button
                                    className="detail-button"
                                    type="button"
                                    onClick={() => openDetail(item)}
                                >
                                    ✎ Xem chi tiết
                                </button>
                            </div>
                        ))}
                    </div>
                </article>

                <div className="facility-admin-grid">
                    <article className="admin-card facility-form-card">
                        <h2>Thêm sân mới</h2>
                        <form className="form-grid" onSubmit={handleFacilitySubmit}>
                            <label>
                                Tên sân
                                <input
                                    value={facilityForm.name}
                                    onChange={(event) =>
                                        setFacilityForm((prev) => ({ ...prev, name: event.target.value }))
                                    }
                                    required
                                />
                            </label>
                            <label>
                                Khu vực
                                <select
                                    value={facilityForm.zone}
                                    onChange={(event) =>
                                        setFacilityForm((prev) => ({ ...prev, zone: event.target.value }))
                                    }
                                    required
                                >
                                    <option value="">Chọn khu vực</option>
                                    <option value="Trong nhà">Trong nhà</option>
                                    <option value="Ngoài trời">Ngoài trời</option>
                                </select>
                            </label>
                            <label className="form-wide">
                                Vị trí / địa chỉ
                                <textarea
                                    value={facilityForm.address}
                                    onChange={(event) =>
                                        setFacilityForm((prev) => ({ ...prev, address: event.target.value }))
                                    }
                                    placeholder="Ví dụ: Nhà thi đấu TVU, 126 Nguyễn Thiện Thành, TP. Trà Vinh"
                                    rows={2}
                                />
                            </label>
                            <label>
                                Loại sân
                                <select
                                    value={facilityForm.type}
                                    onChange={(event) =>
                                        setFacilityForm((prev) => ({ ...prev, type: event.target.value }))
                                    }
                                    required
                                >
                                    <option value="">Chọn loại sân</option>
                                    <option value="Bóng chuyền">Bóng chuyền</option>
                                    <option value="Cầu lông">Cầu lông</option>
                                    <option value="Pickleball">Pickleball</option>
                                    <option value="Bóng rổ">Bóng rổ</option>
                                    <option value="Bóng đá nhân tạo">Bóng đá nhân tạo</option>
                                </select>
                            </label>
                            <label>
                                Sức chứa
                                <input
                                    type="number"
                                    value={facilityForm.capacity}
                                    onChange={(event) =>
                                        setFacilityForm((prev) => ({ ...prev, capacity: event.target.value }))
                                    }
                                />
                            </label>
                            <label>
                                Giá mỗi giờ
                                <input
                                    type="number"
                                    value={facilityForm.pricePerHour}
                                    onChange={(event) =>
                                        setFacilityForm((prev) => ({ ...prev, pricePerHour: event.target.value }))
                                    }
                                />
                            </label>
                            <label>
                                Hình ảnh sân
                                <input type="file" accept="image/*" onChange={handleImageChange} />
                            </label>
                            <label>
                                Trạng thái
                                <select
                                    value={facilityForm.status}
                                    onChange={(event) =>
                                        setFacilityForm((prev) => ({ ...prev, status: event.target.value }))
                                    }
                                >
                                    <option value="active">Đang hoạt động</option>
                                    <option value="maintenance">Bảo trì</option>
                                    <option value="inactive">Ngừng hoạt động</option>
                                </select>
                            </label>
                            {facilityForm.imageUrl && (
                                <div className="image-preview">
                                    <FacilityThumb imageUrl={facilityForm.imageUrl} type={facilityForm.type} />
                                    <button
                                        className="ghost"
                                        type="button"
                                        onClick={() => setFacilityForm((prev) => ({ ...prev, imageUrl: "" }))}
                                    >
                                        Xóa ảnh
                                    </button>
                                </div>
                            )}
                            {message && <div className="notice">{message}</div>}
                            <button className="pill" type="submit">
                                Thêm sân
                            </button>
                        </form>
                    </article>

                    <article className="admin-card facility-form-card">
                        <h2>Lịch bảo trì</h2>
                        <form className="form-grid" onSubmit={handleMaintenanceSubmit}>
                            <label>
                                Sân
                                <select
                                    value={maintenanceForm.facilityId}
                                    onChange={(event) =>
                                        setMaintenanceForm((prev) => ({
                                            ...prev,
                                            facilityId: event.target.value,
                                        }))
                                    }
                                    required
                                >
                                    <option value="">Chọn sân</option>
                                    {facilities.map((facility) => (
                                        <option key={facility._id} value={facility._id}>
                                            {facility.name}
                                        </option>
                                    ))}
                                </select>
                            </label>
                            <label>
                                Tiêu đề
                                <input
                                    value={maintenanceForm.title}
                                    onChange={(event) =>
                                        setMaintenanceForm((prev) => ({ ...prev, title: event.target.value }))
                                    }
                                    required
                                />
                            </label>
                            <label>
                                Thời gian bắt đầu
                                <input
                                    type="datetime-local"
                                    value={maintenanceForm.startTime}
                                    onChange={(event) =>
                                        setMaintenanceForm((prev) => ({
                                            ...prev,
                                            startTime: event.target.value,
                                        }))
                                    }
                                    required
                                />
                            </label>
                            <label>
                                Thời gian kết thúc
                                <input
                                    type="datetime-local"
                                    value={maintenanceForm.endTime}
                                    onChange={(event) =>
                                        setMaintenanceForm((prev) => ({
                                            ...prev,
                                            endTime: event.target.value,
                                        }))
                                    }
                                    required
                                />
                            </label>
                            <label>
                                Ghi chú
                                <input
                                    value={maintenanceForm.notes}
                                    onChange={(event) =>
                                        setMaintenanceForm((prev) => ({ ...prev, notes: event.target.value }))
                                    }
                                />
                            </label>
                            <button className="pill" type="submit">
                                Lên lịch
                            </button>
                        </form>
                        <div className="maintenance-list">
                            {maintenance.map((item) => (
                                <div className="maintenance-item" key={item._id}>
                                    <strong>{item.title}</strong>
                                    <span>{new Date(item.startTime).toLocaleString("vi-VN")}</span>
                                    <em>{statusLabels[item.status] || item.status}</em>
                                </div>
                            ))}
                        </div>
                    </article>
                </div>

                {selectedFacility && (
                    <div className="modal-backdrop" role="presentation" onMouseDown={closeDetail}>
                        <div className="facility-detail-modal" role="dialog" aria-modal="true" onMouseDown={(event) => event.stopPropagation()}>
                            <div className="modal-head">
                                <div>
                                    <h2>Chi tiết sân</h2>
                                    <p>{selectedFacility.name}</p>
                                </div>
                                <button className="modal-close" type="button" onClick={closeDetail}>
                                    ×
                                </button>
                            </div>

                            <form className="detail-layout" onSubmit={handleFacilityUpdate}>
                                <div className="detail-media">
                                    <FacilityThumb imageUrl={editForm.imageUrl} type={editForm.type} />
                                    <label className="file-button">
                                        Đổi ảnh
                                        <input type="file" accept="image/*" onChange={handleEditImageChange} />
                                    </label>
                                    {editForm.imageUrl && (
                                        <button
                                            className="ghost"
                                            type="button"
                                            onClick={() => setEditForm((prev) => ({ ...prev, imageUrl: "" }))}
                                        >
                                            Xóa ảnh
                                        </button>
                                    )}
                                </div>

                                <div className="detail-form-grid">
                                    <label>
                                        Tên sân
                                        <input
                                            value={editForm.name}
                                            onChange={(event) =>
                                                setEditForm((prev) => ({ ...prev, name: event.target.value }))
                                            }
                                            required
                                        />
                                    </label>
                                    <label>
                                        Khu vực
                                        <select
                                            value={editForm.zone}
                                            onChange={(event) =>
                                                setEditForm((prev) => ({ ...prev, zone: event.target.value }))
                                            }
                                            required
                                        >
                                            <option value="Trong nhà">Trong nhà</option>
                                            <option value="Ngoài trời">Ngoài trời</option>
                                        </select>
                                    </label>
                                    <label className="form-wide">
                                        Vị trí / địa chỉ
                                        <textarea
                                            value={editForm.address}
                                            onChange={(event) =>
                                                setEditForm((prev) => ({ ...prev, address: event.target.value }))
                                            }
                                            placeholder="Ví dụ: Nhà thi đấu TVU, 126 Nguyễn Thiện Thành, TP. Trà Vinh"
                                            rows={2}
                                        />
                                    </label>
                                    <label>
                                        Loại sân
                                        <select
                                            value={editForm.type}
                                            onChange={(event) =>
                                                setEditForm((prev) => ({ ...prev, type: event.target.value }))
                                            }
                                            required
                                        >
                                            <option value="Bóng chuyền">Bóng chuyền</option>
                                            <option value="Cầu lông">Cầu lông</option>
                                            <option value="Pickleball">Pickleball</option>
                                            <option value="Bóng rổ">Bóng rổ</option>
                                            <option value="Bóng đá nhân tạo">Bóng đá nhân tạo</option>
                                        </select>
                                    </label>
                                    <label>
                                        Sức chứa
                                        <input
                                            type="number"
                                            value={editForm.capacity}
                                            onChange={(event) =>
                                                setEditForm((prev) => ({ ...prev, capacity: event.target.value }))
                                            }
                                        />
                                    </label>
                                    <label>
                                        Giá mỗi giờ
                                        <input
                                            type="number"
                                            value={editForm.pricePerHour}
                                            onChange={(event) =>
                                                setEditForm((prev) => ({ ...prev, pricePerHour: event.target.value }))
                                            }
                                        />
                                    </label>
                                    <label>
                                        Trạng thái
                                        <select
                                            value={editForm.status}
                                            onChange={(event) =>
                                                setEditForm((prev) => ({ ...prev, status: event.target.value }))
                                            }
                                        >
                                            <option value="active">Đang hoạt động</option>
                                            <option value="maintenance">Bảo trì</option>
                                            <option value="inactive">Ngừng hoạt động</option>
                                        </select>
                                    </label>
                                </div>

                                <div className="detail-maintenance">
                                    <h3>Lịch bảo trì của sân</h3>
                                    {selectedMaintenance.length === 0 ? (
                                        <p className="muted">Sân này chưa có lịch bảo trì.</p>
                                    ) : (
                                        selectedMaintenance.map((item) => (
                                            <div className="maintenance-item" key={item._id}>
                                                <strong>{item.title}</strong>
                                                <span>{new Date(item.startTime).toLocaleString("vi-VN")}</span>
                                                <em>{statusLabels[item.status] || item.status}</em>
                                            </div>
                                        ))
                                    )}
                                </div>

                                {detailMessage && <div className="notice">{detailMessage}</div>}

                                <div className="modal-actions">
                                    {isAdmin && (
                                        <button className="ghost danger" type="button" onClick={handleFacilityDelete}>
                                            Xóa sân
                                        </button>
                                    )}
                                    <button className="ghost" type="button" onClick={closeDetail}>
                                        Đóng
                                    </button>
                                    <button className="pill" type="submit">
                                        Cập nhật sân
                                    </button>
                                </div>
                            </form>
                        </div>
                    </div>
                )}
            </section>
        </RoleGate>
    );
}
