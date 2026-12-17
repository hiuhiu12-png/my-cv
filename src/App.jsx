import { useState, useEffect } from "react";

const DEFAULT_SECTIONS = [
  {
    id: "profile",
    icon: "👤",
    title: "Thông tin cá nhân",
    summary: "Nguyễn Bảo Hiếu • Ứng viên thực tập",
    items: [
      { id: "p1", label: "Họ và tên", content: "Nguyễn Bảo Hiếu" },
      { id: "p2", label: "Ngày sinh", content: "06/12/2003" },
      { id: "p3", label: "Vị trí ứng tuyển", content: "Ứng viên thực tập — Ngành Quản trị Tài chính số" },
      { id: "p4", label: "Số điện thoại", content: "0368721142" },
      { id: "p5", label: "Email", content: "nguyenbaohieu53@gmail.com" },
      { id: "p6", label: "Địa điểm", content: "An Khê, Đà Nẵng, Việt Nam" },
    ],
  },
  {
    id: "education",
    icon: "🎓",
    title: "Trường học & Học vấn",
    summary: "Đại học Việt – Hàn (VKU) • 2023 – 2027",
    items: [
      {
        id: "e1",
        label: "Trường đại học",
        content: "Trường Đại học Công nghệ Thông tin và Truyền thông Việt – Hàn (VKU)",
      },
      { id: "e2", label: "Chuyên ngành", content: "Quản trị Tài chính số" },
      { id: "e3", label: "Trình độ hiện tại", content: "Sinh viên năm 4" },
      { id: "e4", label: "Thời gian đào tạo", content: "2023 – 2027 | Dự kiến tốt nghiệp: 2027" },
    ],
  },
  {
    id: "objective",
    icon: "🎯",
    title: "Mục tiêu & Định hướng",
    summary: "Vận hành doanh nghiệp, phát triển kinh doanh & sản phẩm",
    items: [
      {
        id: "o1",
        label: "Mục tiêu nghề nghiệp",
        content:
          "Tìm kiếm cơ hội thực tập trong môi trường doanh nghiệp chuyên nghiệp để vận dụng kiến thức đã học, tích lũy kinh nghiệm thực tế và phát triển năng lực chuyên môn.",
      },
      {
        id: "o2",
        label: "Lĩnh vực quan tâm",
        content: "Vận hành doanh nghiệp, phát triển kinh doanh và quản lý sản phẩm.",
      },
      {
        id: "o3",
        label: "Định hướng phát triển",
        content:
          "Mong muốn được trải nghiệm và phát triển ở các công việc liên quan đến vận hành, hỗ trợ kinh doanh, điều phối dự án hoặc hỗ trợ sản phẩm. Sẵn sàng học hỏi quy trình mới và thích nghi với yêu cầu công việc.",
      },
    ],
  },
  {
    id: "skills",
    icon: "🛠️",
    title: "Kỹ năng chuyên môn",
    summary: "Tin học văn phòng, Thiết kế, Quản lý công việc",
    items: [
      {
        id: "s1",
        label: "Tin học văn phòng",
        content: "Microsoft Word, Microsoft Excel, Microsoft PowerPoint.",
      },
      {
        id: "s2",
        label: "Thiết kế & Nội dung",
        content: "Canva (thiết kế hình ảnh, tài liệu), CapCut (chỉnh sửa video), viết lách, biên tập và trình bày nội dung.",
      },
      {
        id: "s3",
        label: "Quản lý công việc",
        content: "Notion — ghi chú, sắp xếp và tổ chức thông tin.",
      },
    ],
  },
  {
    id: "strengths",
    icon: "⭐",
    title: "Ưu điểm & Thế mạnh",
    summary: "Tổng hợp thông tin, lập kế hoạch, làm việc nhóm",
    items: [
      { id: "st1", label: "Xử lý thông tin", content: "Thu thập, tổng hợp và xử lý thông tin phục vụ học tập, công việc." },
      { id: "st2", label: "Tổ chức công việc", content: "Lập kế hoạch, sắp xếp và tổ chức công việc rõ ràng." },
      { id: "st3", label: "Trình bày nội dung", content: "Soạn thảo văn bản, xây dựng nội dung và trình bày thông tin mạch lạc." },
      { id: "st4", label: "Tinh thần học hỏi", content: "Phối hợp làm việc nhóm tốt, chủ động học hỏi và tiếp thu kiến thức mới." },
    ],
  },
  {
    id: "certs",
    icon: "📜",
    title: "Chứng chỉ & Ngoại ngữ",
    summary: "Ứng dụng CNTT cơ bản • Tiếng Anh cơ bản",
    items: [
      { id: "c1", label: "Ngoại ngữ — Tiếng Anh", content: "Đọc hiểu tài liệu tiếng Anh cơ bản." },
      { id: "c2", label: "Chứng chỉ", content: "Ứng dụng Công nghệ thông tin cơ bản." },
    ],
  },
  {
    id: "hobbies",
    icon: "🎨",
    title: "Sở thích cá nhân",
    summary: "Sáng tạo nội dung, thiết kế & ghi chép",
    items: [
      { id: "h1", label: "Sáng tạo nội dung", content: "Thiết kế hình ảnh với Canva và chỉnh sửa video bằng CapCut." },
      { id: "h2", label: "Ghi chép & sắp xếp", content: "Xây dựng không gian làm việc, ghi chú gọn gàng trên Notion." },
    ],
  },
  {
    id: "achievements",
    icon: "🏆",
    title: "Thành tựu & Dự án",
    summary: "Nơi cập nhật các cột mốc mới sau này",
    items: [
      {
        id: "a1",
        label: "Hướng dẫn cập nhật",
        content: "Bấm nút 'Chỉnh sửa' ở góc trên bên phải để thêm các dự án, giải thưởng hoặc hoạt động mới của bạn vào đây!",
      },
    ],
  },
];

// Đọc URL hash dạng #sectionId hoặc #sectionId/itemId
function parseHash() {
  const raw = window.location.hash.replace("#", "");
  if (!raw) return { sectionId: "profile", itemId: null };
  const [sectionId, itemId] = raw.split("/");
  return { sectionId: sectionId || "profile", itemId: itemId || null };
}

export default function App() {
  const [sections, setSections] = useState(() => {
    const saved = localStorage.getItem("hieu_sidebar_cv_v3");
    return saved ? JSON.parse(saved) : DEFAULT_SECTIONS;
  });

  const initialRoute = parseHash();
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [activeId, setActiveId] = useState(initialRoute.sectionId);
  const [activeItemId, setActiveItemId] = useState(initialRoute.itemId);
  const [isLoading, setIsLoading] = useState(false);

  const [isEditing, setIsEditing] = useState(false);
  const [newSec, setNewSec] = useState({ icon: "📌", title: "", summary: "" });
  const [newItem, setNewItem] = useState({ label: "", content: "" });

  // Lưu dữ liệu vào trình duyệt
  useEffect(() => {
    localStorage.setItem("hieu_sidebar_cv_v3", JSON.stringify(sections));
  }, [sections]);

  // Đồng bộ với nút Quay lại / Đi tới của trình duyệt bên ngoài
  useEffect(() => {
    const handleHashChange = () => {
      const route = parseHash();
      setActiveId(route.sectionId);
      setActiveItemId(route.itemId);
    };
    window.addEventListener("hashchange", handleHashChange);
    return () => window.removeEventListener("hashchange", handleHashChange);
  }, []);

  const activeSection = sections.find((s) => s.id === activeId) || sections[0];
  const activeItem = activeItemId
    ? activeSection.items.find((i) => i.id === activeItemId) || null
    : null;

  // Chuyển mục lớn
  const handleSelectSection = (id) => {
    setIsLoading(true);
    window.location.hash = id;
    setTimeout(() => {
      setActiveId(id);
      setActiveItemId(null);
      setIsLoading(false);
    }, 220);
  };

  // Mở trang riêng chỉ chứa thông tin chi tiết của mục nhỏ
  const handleOpenItemDetail = (itemId) => {
    setIsLoading(true);
    window.location.hash = `${activeSection.id}/${itemId}`;
    setTimeout(() => {
      setActiveItemId(itemId);
      setIsLoading(false);
    }, 260);
  };

  const handleAddSection = () => {
    if (!newSec.title.trim()) return;
    const id = "sec_" + Date.now();
    setSections((prev) => [
      ...prev,
      {
        id,
        icon: newSec.icon || "📌",
        title: newSec.title.trim(),
        summary: newSec.summary.trim() || "Thông tin chi tiết",
        items: [],
      },
    ]);
    setNewSec({ icon: "📌", title: "", summary: "" });
    handleSelectSection(id);
  };

  const handleDeleteSection = (id, e) => {
    e.stopPropagation();
    if (sections.length <= 1) {
      alert("Cần giữ lại ít nhất 1 mục lớn!");
      return;
    }
    if (window.confirm("Xóa mục lớn này?")) {
      const remaining = sections.filter((s) => s.id !== id);
      setSections(remaining);
      if (activeSection?.id === id) {
        handleSelectSection(remaining[0].id);
      }
    }
  };

  const handleAddItem = () => {
    if (!newItem.label.trim() && !newItem.content.trim()) return;
    const newId = "it_" + Date.now();
    setSections((prev) =>
      prev.map((sec) =>
        sec.id === activeSection.id
          ? {
              ...sec,
              items: [
                ...sec.items,
                {
                  id: newId,
                  label: newItem.label.trim() || "Mục thông tin",
                  content: newItem.content.trim(),
                },
              ],
            }
          : sec
      )
    );
    setNewItem({ label: "", content: "" });
  };

  const handleDeleteItem = (itemId, e) => {
    e.stopPropagation();
    setSections((prev) =>
      prev.map((sec) =>
        sec.id === activeSection.id
          ? { ...sec, items: sec.items.filter((i) => i.id !== itemId) }
          : sec
      )
    );
    if (activeItemId === itemId) {
      window.location.hash = activeSection.id;
      setActiveItemId(null);
    }
  };

  const handleUpdateItem = (itemId, field, value) => {
    setSections((prev) =>
      prev.map((sec) =>
        sec.id === activeSection.id
          ? {
              ...sec,
              items: sec.items.map((i) => (i.id === itemId ? { ...i, [field]: value } : i)),
            }
          : sec
      )
    );
  };

  const handleUpdateSectionMeta = (field, value) => {
    setSections((prev) =>
      prev.map((sec) => (sec.id === activeSection.id ? { ...sec, [field]: value } : sec))
    );
  };

  const handleReset = () => {
    if (window.confirm("Khôi phục lại toàn bộ nội dung CV ban đầu?")) {
      setSections(DEFAULT_SECTIONS);
      handleSelectSection("profile");
    }
  };

  return (
    <div style={styles.appShell}>
      {/* Reset CSS toàn trang để bỏ sạch viền đen 2 bên */}
      <style>{`
        *, *::before, *::after {
          box-sizing: border-box;
        }
        html, body, #root {
          margin: 0 !important;
          padding: 0 !important;
          width: 100% !important;
          max-width: 100% !important;
          min-height: 100vh !important;
          background: #f8fafc !important;
          border: none !important;
        }
        @keyframes spin {
          to { transform: rotate(360deg); }
        }
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(6px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>

      {/* Thanh Header trên cùng */}
      <header style={styles.header}>
        <div style={styles.headerLeft}>
          <button
            onClick={() => setSidebarOpen(!sidebarOpen)}
            style={styles.menuToggleBtn}
            title={sidebarOpen ? "Ẩn menu bên trái" : "Mở menu bên trái"}
          >
            ☰
          </button>

          <div
            style={{ ...styles.brand, cursor: "pointer" }}
            onClick={() => handleSelectSection("profile")}
          >
            <span style={styles.brandBadge}>BH</span>
            <div>
              <div style={styles.brandName}>Nguyễn Bảo Hiếu</div>
              <div style={styles.brandSub}>Quản trị Tài chính số • VKU</div>
            </div>
          </div>
        </div>

        <div style={{ display: "flex", gap: "8px", alignItems: "center" }}>
          <button
            onClick={() => setIsEditing(!isEditing)}
            style={isEditing ? styles.btnPrimary : styles.btnOutline}
          >
            {isEditing ? "✓ Lưu & Xong" : "✎ Chỉnh sửa"}
          </button>
          {isEditing && (
            <button onClick={handleReset} style={styles.btnDangerOutline}>
              Khôi phục
            </button>
          )}
        </div>
      </header>

      {/* Phần thân: tràn kín 100% chiều rộng */}
      <div style={styles.body}>
        {/* Menu bên trái */}
        {sidebarOpen && (
          <aside style={styles.sidebar}>
            <div style={styles.sidebarLabel}>DANH MỤC HỒ SƠ</div>
            <div style={styles.menuList}>
              {sections.map((sec) => {
                const isActive = activeSection?.id === sec.id;
                return (
                  <div
                    key={sec.id}
                    onClick={() => handleSelectSection(sec.id)}
                    style={{
                      ...styles.menuItem,
                      ...(isActive ? styles.menuItemActive : {}),
                    }}
                  >
                    <span
                      style={{
                        ...styles.menuIconWrap,
                        background: isActive ? "#dbeafe" : "#f1f5f9",
                      }}
                    >
                      {sec.icon}
                    </span>
                    <span style={styles.menuItemText}>{sec.title}</span>
                    {isEditing && (
                      <button
                        onClick={(e) => handleDeleteSection(sec.id, e)}
                        style={styles.miniDel}
                        title="Xóa mục"
                      >
                        ×
                      </button>
                    )}
                  </div>
                );
              })}
            </div>

            {isEditing && (
              <div style={styles.addSecBox}>
                <div style={{ fontSize: "12px", fontWeight: 700, color: "#1d4ed8", marginBottom: "8px" }}>
                  + Thêm mục lớn
                </div>
                <div style={{ display: "flex", gap: "6px", marginBottom: "6px" }}>
                  <input
                    style={{ ...styles.input, width: "44px", textAlign: "center", padding: "6px" }}
                    value={newSec.icon}
                    onChange={(e) => setNewSec({ ...newSec, icon: e.target.value })}
                    placeholder="Icon"
                  />
                  <input
                    style={{ ...styles.input, flex: 1, padding: "6px 8px" }}
                    value={newSec.title}
                    onChange={(e) => setNewSec({ ...newSec, title: e.target.value })}
                    placeholder="Tên mục mới..."
                  />
                </div>
                <button
                  onClick={handleAddSection}
                  style={{ ...styles.btnPrimary, width: "100%", padding: "7px" }}
                >
                  Thêm vào menu
                </button>
              </div>
            )}
          </aside>
        )}

        {/* Khu vực nội dung bên phải */}
        <main style={styles.contentArea}>
          {isLoading ? (
            <div style={styles.loadingWrap}>
              <div style={styles.spinner} />
              <div style={{ color: "#2563eb", fontWeight: 600, fontSize: "14px" }}>
                Đang mở thông tin...
              </div>
            </div>
          ) : activeItem ? (
            /* === TRANG MỚI: CHỈ HIỂN THỊ THÔNG TIN CHI TIẾT CỦA 1 MỤC NHỎ === */
            <div style={{ ...styles.contentContainer, animation: "fadeIn 0.25s ease" }}>
              <div style={styles.detailCard}>
                <div style={styles.detailBadge}>
                  {activeSection.icon} {activeSection.title}
                </div>

                {isEditing ? (
                  <div style={{ display: "flex", flexDirection: "column", gap: "12px", marginTop: "12px" }}>
                    <input
                      style={{ ...styles.input, fontSize: "20px", fontWeight: 700 }}
                      value={activeItem.label}
                      onChange={(e) => handleUpdateItem(activeItem.id, "label", e.target.value)}
                      placeholder="Tiêu đề mục nhỏ"
                    />
                    <textarea
                      style={{ ...styles.input, minHeight: "140px", fontSize: "15.5px", lineHeight: 1.65 }}
                      value={activeItem.content}
                      onChange={(e) => handleUpdateItem(activeItem.id, "content", e.target.value)}
                      placeholder="Nội dung chi tiết..."
                    />
                    <button
                      onClick={(e) => handleDeleteItem(activeItem.id, e)}
                      style={{ ...styles.btnDangerOutline, alignSelf: "flex-start" }}
                    >
                      Xóa mục này
                    </button>
                  </div>
                ) : (
                  <>
                    <h1 style={styles.detailTitle}>{activeItem.label}</h1>
                    <div style={styles.detailDivider} />
                    <p style={styles.detailContent}>{activeItem.content}</p>
                  </>
                )}
              </div>
            </div>
          ) : (
            /* === TRANG DANH SÁCH MỤC NHỎ (XẾP TỪ TRÊN XUỐNG, CHỈ HIỆN TIÊU ĐỀ) === */
            <div style={{ ...styles.contentContainer, animation: "fadeIn 0.25s ease" }}>
              <div style={styles.heroCard}>
                {isEditing ? (
                  <div style={{ display: "flex", flexDirection: "column", gap: "10px", width: "100%" }}>
                    <div style={{ display: "flex", gap: "10px" }}>
                      <input
                        style={{ ...styles.input, width: "60px", textAlign: "center", fontSize: "20px" }}
                        value={activeSection.icon}
                        onChange={(e) => handleUpdateSectionMeta("icon", e.target.value)}
                      />
                      <input
                        style={{ ...styles.input, flex: 1, fontSize: "20px", fontWeight: 700 }}
                        value={activeSection.title}
                        onChange={(e) => handleUpdateSectionMeta("title", e.target.value)}
                      />
                    </div>
                    <input
                      style={styles.input}
                      value={activeSection.summary}
                      onChange={(e) => handleUpdateSectionMeta("summary", e.target.value)}
                      placeholder="Mô tả ngắn..."
                    />
                  </div>
                ) : (
                  <div style={{ display: "flex", alignItems: "center", gap: "18px" }}>
                    <div style={styles.heroIcon}>{activeSection.icon}</div>
                    <div>
                      <div style={styles.heroPill}>
                        {activeSection.items.length} mục chi tiết • Bấm để mở trang
                      </div>
                      <h1 style={styles.heroTitle}>{activeSection.title}</h1>
                      <p style={styles.heroSummary}>{activeSection.summary}</p>
                    </div>
                  </div>
                )}
              </div>

              {/* Danh sách xếp từ trên xuống, chỉ ghi tiêu đề — bấm vào mở trang mới */}
              <div style={styles.listStack}>
                {activeSection.items.map((item, idx) => (
                  <div
                    key={item.id}
                    onClick={() => !isEditing && handleOpenItemDetail(item.id)}
                    style={styles.listRow}
                  >
                    <div style={{ display: "flex", alignItems: "center", gap: "14px", flex: 1 }}>
                      <span style={styles.indexBadge}>
                        {String(idx + 1).padStart(2, "0")}
                      </span>
                      {isEditing ? (
                        <input
                          style={{ ...styles.input, flex: 1, fontWeight: 700 }}
                          value={item.label}
                          onChange={(e) => handleUpdateItem(item.id, "label", e.target.value)}
                          placeholder="Tiêu đề mục nhỏ"
                        />
                      ) : (
                        <span style={styles.rowTitle}>{item.label}</span>
                      )}
                    </div>

                    {isEditing ? (
                      <div style={{ display: "flex", gap: "6px" }}>
                        <button
                          onClick={() => handleOpenItemDetail(item.id)}
                          style={styles.btnOutline}
                        >
                          Sửa nội dung
                        </button>
                        <button
                          onClick={(e) => handleDeleteItem(item.id, e)}
                          style={styles.btnDangerSmall}
                        >
                          Xóa
                        </button>
                      </div>
                    ) : (
                      <span style={styles.openArrow}>→</span>
                    )}
                  </div>
                ))}
              </div>

              {/* Form thêm mục nhỏ mới */}
              {isEditing && (
                <div style={styles.addItemBox}>
                  <div style={{ fontSize: "14px", fontWeight: 700, color: "#1d4ed8", marginBottom: "10px" }}>
                    + Thêm mục nhỏ vào "{activeSection.title}"
                  </div>
                  <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
                    <input
                      style={styles.input}
                      value={newItem.label}
                      onChange={(e) => setNewItem({ ...newItem, label: e.target.value })}
                      placeholder="Tên mục nhỏ (vd: Giải thưởng, Dự án mới...)"
                    />
                    <textarea
                      style={{ ...styles.input, minHeight: "70px" }}
                      value={newItem.content}
                      onChange={(e) => setNewItem({ ...newItem, content: e.target.value })}
                      placeholder="Nội dung giới thiệu chi tiết..."
                    />
                    <button
                      onClick={handleAddItem}
                      style={{ ...styles.btnPrimary, alignSelf: "flex-start" }}
                    >
                      + Thêm mục nhỏ
                    </button>
                  </div>
                </div>
              )}
            </div>
          )}
        </main>
      </div>
    </div>
  );
}

const styles = {
  appShell: {
    width: "100%",
    minHeight: "100vh",
    display: "flex",
    flexDirection: "column",
    background: "linear-gradient(180deg, #eff6ff 0%, #f8fafc 45%, #eef2ff 100%)",
    fontFamily: "system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif",
    color: "#0f172a",
  },
  header: {
    height: "68px",
    width: "100%",
    background: "rgba(255, 255, 255, 0.92)",
    backdropFilter: "blur(10px)",
    borderBottom: "1px solid #dbeafe",
    padding: "0 24px",
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    position: "sticky",
    top: 0,
    zIndex: 20,
    boxShadow: "0 4px 20px rgba(37, 99, 235, 0.06)",
  },
  headerLeft: {
    display: "flex",
    alignItems: "center",
    gap: "14px",
  },
  menuToggleBtn: {
    width: "40px",
    height: "40px",
    borderRadius: "12px",
    border: "1px solid #bfdbfe",
    background: "linear-gradient(135deg, #eff6ff, #dbeafe)",
    color: "#1d4ed8",
    fontSize: "20px",
    cursor: "pointer",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    lineHeight: 1,
    boxShadow: "0 2px 6px rgba(37, 99, 235, 0.12)",
  },
  brand: {
    display: "flex",
    alignItems: "center",
    gap: "10px",
  },
  brandBadge: {
    width: "36px",
    height: "36px",
    borderRadius: "11px",
    background: "linear-gradient(135deg, #2563eb, #1e40af)",
    color: "#ffffff",
    fontSize: "13px",
    fontWeight: 800,
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    boxShadow: "0 4px 12px rgba(37, 99, 235, 0.3)",
  },
  brandName: {
    fontWeight: 800,
    fontSize: "15.5px",
    color: "#0f172a",
    lineHeight: 1.2,
  },
  brandSub: {
    fontSize: "11.5px",
    color: "#64748b",
    fontWeight: 500,
  },
  body: {
    flex: 1,
    width: "100%",
    display: "flex",
    minHeight: "calc(100vh - 68px)",
  },
  sidebar: {
    width: "276px",
    minWidth: "276px",
    background: "#ffffff",
    borderRight: "1px solid #dbeafe",
    padding: "22px 14px",
    display: "flex",
    flexDirection: "column",
    gap: "12px",
    boxShadow: "4px 0 20px rgba(37, 99, 235, 0.04)",
  },
  sidebarLabel: {
    fontSize: "11px",
    fontWeight: 800,
    letterSpacing: "1px",
    color: "#2563eb",
    padding: "0 10px",
    marginBottom: "2px",
  },
  menuList: {
    display: "flex",
    flexDirection: "column",
    gap: "6px",
  },
  menuItem: {
    display: "flex",
    alignItems: "center",
    gap: "10px",
    padding: "10px 12px",
    borderRadius: "12px",
    cursor: "pointer",
    color: "#334155",
    fontSize: "14px",
    fontWeight: 500,
    border: "1px solid transparent",
    transition: "all 0.15s ease",
  },
  menuItemActive: {
    background: "linear-gradient(135deg, #eff6ff, #dbeafe)",
    color: "#1e40af",
    fontWeight: 700,
    border: "1px solid #93c5fd",
    boxShadow: "0 4px 12px rgba(37, 99, 235, 0.1)",
  },
  menuIconWrap: {
    width: "32px",
    height: "32px",
    borderRadius: "9px",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontSize: "16px",
    flexShrink: 0,
  },
  menuItemText: {
    flex: 1,
    whiteSpace: "nowrap",
    overflow: "hidden",
    textOverflow: "ellipsis",
  },
  miniDel: {
    background: "#fee2e2",
    color: "#dc2626",
    border: "none",
    borderRadius: "6px",
    width: "22px",
    height: "22px",
    cursor: "pointer",
    fontSize: "14px",
    lineHeight: 1,
  },
  addSecBox: {
    marginTop: "10px",
    background: "#eff6ff",
    border: "1px dashed #60a5fa",
    borderRadius: "12px",
    padding: "12px",
  },
  contentArea: {
    flex: 1,
    padding: "32px 32px 60px",
    display: "flex",
    justifyContent: "center",
  },
  contentContainer: {
    width: "100%",
    maxWidth: "820px",
  },
  loadingWrap: {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    minHeight: "320px",
    gap: "12px",
  },
  spinner: {
    width: "34px",
    height: "34px",
    borderRadius: "50%",
    border: "3px solid #dbeafe",
    borderTopColor: "#2563eb",
    animation: "spin 0.7s linear infinite",
  },
  heroCard: {
    background: "linear-gradient(135deg, #1d4ed8 0%, #2563eb 55%, #3b82f6 100%)",
    color: "#ffffff",
    borderRadius: "20px",
    padding: "28px 30px",
    marginBottom: "24px",
    boxShadow: "0 14px 30px rgba(37, 99, 235, 0.22)",
  },
  heroIcon: {
    width: "66px",
    height: "66px",
    borderRadius: "18px",
    background: "rgba(255, 255, 255, 0.2)",
    border: "1px solid rgba(255, 255, 255, 0.35)",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontSize: "32px",
    flexShrink: 0,
    backdropFilter: "blur(6px)",
  },
  heroPill: {
    display: "inline-block",
    fontSize: "11.5px",
    fontWeight: 600,
    background: "rgba(255, 255, 255, 0.2)",
    padding: "4px 10px",
    borderRadius: "999px",
    marginBottom: "8px",
    color: "#eff6ff",
  },
  heroTitle: {
    margin: 0,
    fontSize: "26px",
    fontWeight: 800,
    color: "#ffffff",
  },
  heroSummary: {
    margin: "5px 0 0",
    fontSize: "14px",
    color: "#dbeafe",
  },
  listStack: {
    display: "flex",
    flexDirection: "column",
    gap: "12px",
  },
  listRow: {
    background: "#ffffff",
    border: "1px solid #dbeafe",
    borderRadius: "14px",
    padding: "18px 22px",
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    gap: "12px",
    cursor: "pointer",
    boxShadow: "0 4px 14px rgba(37, 99, 235, 0.05)",
    transition: "all 0.15s ease",
  },
  indexBadge: {
    width: "32px",
    height: "32px",
    borderRadius: "9px",
    background: "linear-gradient(135deg, #eff6ff, #dbeafe)",
    color: "#1d4ed8",
    fontSize: "12px",
    fontWeight: 800,
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    flexShrink: 0,
  },
  rowTitle: {
    fontSize: "16px",
    fontWeight: 700,
    color: "#0f172a",
  },
  openArrow: {
    width: "32px",
    height: "32px",
    borderRadius: "50%",
    background: "#eff6ff",
    color: "#2563eb",
    fontSize: "16px",
    fontWeight: 700,
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    flexShrink: 0,
  },
  detailCard: {
    background: "#ffffff",
    border: "1px solid #bfdbfe",
    borderRadius: "20px",
    padding: "36px 38px",
    boxShadow: "0 14px 34px rgba(37, 99, 235, 0.1)",
  },
  detailBadge: {
    display: "inline-flex",
    alignItems: "center",
    gap: "6px",
    fontSize: "12.5px",
    fontWeight: 700,
    color: "#1d4ed8",
    background: "#eff6ff",
    padding: "6px 14px",
    borderRadius: "999px",
    border: "1px solid #bfdbfe",
  },
  detailTitle: {
    margin: "18px 0 0",
    fontSize: "28px",
    fontWeight: 800,
    color: "#0f172a",
    lineHeight: 1.3,
  },
  detailDivider: {
    height: "3px",
    width: "64px",
    borderRadius: "99px",
    background: "linear-gradient(90deg, #2563eb, #60a5fa)",
    margin: "18px 0 22px",
  },
  detailContent: {
    margin: 0,
    fontSize: "16.5px",
    lineHeight: 1.8,
    color: "#334155",
    whiteSpace: "pre-line",
  },
  addItemBox: {
    marginTop: "20px",
    background: "#eff6ff",
    border: "1px dashed #60a5fa",
    borderRadius: "14px",
    padding: "18px",
  },
  input: {
    padding: "9px 12px",
    borderRadius: "8px",
    border: "1px solid #cbd5e1",
    fontSize: "14px",
    fontFamily: "inherit",
    outline: "none",
    background: "#ffffff",
    color: "#0f172a",
  },
  btnPrimary: {
    background: "linear-gradient(135deg, #2563eb, #1d4ed8)",
    color: "#ffffff",
    border: "none",
    borderRadius: "10px",
    padding: "9px 16px",
    fontSize: "13.5px",
    fontWeight: 600,
    cursor: "pointer",
    boxShadow: "0 4px 10px rgba(37, 99, 235, 0.25)",
  },
  btnOutline: {
    background: "#ffffff",
    color: "#1d4ed8",
    border: "1px solid #bfdbfe",
    borderRadius: "10px",
    padding: "8px 15px",
    fontSize: "13.5px",
    fontWeight: 600,
    cursor: "pointer",
  },
  btnDangerOutline: {
    background: "#ffffff",
    color: "#dc2626",
    border: "1px solid #fca5a5",
    borderRadius: "10px",
    padding: "8px 12px",
    fontSize: "13px",
    cursor: "pointer",
  },
  btnDangerSmall: {
    background: "#fee2e2",
    color: "#b91c1c",
    border: "none",
    borderRadius: "6px",
    padding: "5px 10px",
    fontSize: "12px",
    cursor: "pointer",
    fontWeight: 600,
  },
};