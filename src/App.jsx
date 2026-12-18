import React, { useState, useEffect } from "react";
import {
  Home,
  GraduationCap,
  Target,
  User,
  ArrowRight,
  Edit3,
  Save,
  Sparkles,
  Mail,
  Phone,
  MapPin,
  Calendar,
  Wrench,
  Star,
  Award,
  Palette,
  Trophy,
  Settings,
  Plus,
  Trash2,
  Check,
  RotateCcw,
  LogIn,
  LogOut,
  Lock,
} from "lucide-react";
import { doc, getDoc, setDoc } from "firebase/firestore";
import {
  onAuthStateChanged,
  signInWithEmailAndPassword,
  signOut,
} from "firebase/auth";
import { db, auth } from "./firebase";

const DEFAULT_DATA = {
  greeting: "Chào ngày mới",
  name: "Nguyễn Bảo Hiếu",
  role: "Ứng viên thực tập • Ngành Quản trị Tài chính số",
  tagline:
    "Sinh viên năm 4 VKU đam mê vận hành doanh nghiệp, phát triển kinh doanh và quản lý sản phẩm.",
  birthDate: "06/12/2003",
  phone: "0368721142",
  email: "nguyenbaohieu53@gmail.com",
  location: "An Khê, Đà Nẵng, Việt Nam",
  completion: 85,
  yearStudy: "Năm 4",
  education: {
    school: "Trường Đại học Công nghệ Thông tin và Truyền thông Việt – Hàn (VKU)",
    major: "Quản trị Tài chính số",
    level: "Sinh viên năm 4",
    time: "2023 – 2027 | Dự kiến tốt nghiệp: 2027",
  },
  objectives: [
    {
      label: "Mục tiêu nghề nghiệp",
      content:
        "Tìm kiếm cơ hội thực tập trong môi trường doanh nghiệp chuyên nghiệp để vận dụng kiến thức đã học, tích lũy kinh nghiệm thực tế và phát triển năng lực chuyên môn.",
    },
    {
      label: "Lĩnh vực quan tâm",
      content: "Vận hành doanh nghiệp, phát triển kinh doanh và quản lý sản phẩm.",
    },
    {
      label: "Định hướng phát triển",
      content:
        "Mong muốn được trải nghiệm và phát triển ở các công việc liên quan đến vận hành, hỗ trợ kinh doanh, điều phối dự án hoặc hỗ trợ sản phẩm. Sẵn sàng học hỏi quy trình mới và thích nghi với yêu cầu công việc.",
    },
  ],
  skills: [
    {
      name: "Tin học văn phòng",
      short: "Office",
      level: 85,
      detail: "Microsoft Word, Microsoft Excel, Microsoft PowerPoint.",
    },
    {
      name: "Canva",
      short: "Canva",
      level: 88,
      detail: "Thiết kế hình ảnh, tài liệu truyền thông trực quan.",
    },
    {
      name: "CapCut",
      short: "CapCut",
      level: 82,
      detail: "Chỉnh sửa video, biên tập nội dung ngắn.",
    },
    {
      name: "Notion",
      short: "Notion",
      level: 92,
      detail: "Ghi chú, sắp xếp và tổ chức thông tin công việc.",
    },
    {
      name: "Viết & biên tập",
      short: "Content",
      level: 86,
      detail: "Viết lách, biên tập và trình bày nội dung mạch lạc.",
    },
    {
      name: "Làm việc nhóm",
      short: "Team",
      level: 90,
      detail: "Phối hợp làm việc nhóm tốt, chủ động học hỏi.",
    },
  ],
  strengths: [
    {
      label: "Xử lý thông tin",
      content: "Thu thập, tổng hợp và xử lý thông tin phục vụ học tập, công việc.",
    },
    {
      label: "Tổ chức công việc",
      content: "Lập kế hoạch, sắp xếp và tổ chức công việc rõ ràng.",
    },
    {
      label: "Trình bày nội dung",
      content: "Soạn thảo văn bản, xây dựng nội dung và trình bày thông tin mạch lạc.",
    },
    {
      label: "Tinh thần học hỏi",
      content: "Phối hợp làm việc nhóm tốt, chủ động học hỏi và tiếp thu kiến thức mới.",
    },
  ],
  certs: [
    { label: "Ngoại ngữ — Tiếng Anh", content: "Đọc hiểu tài liệu tiếng Anh cơ bản." },
    { label: "Chứng chỉ", content: "Ứng dụng Công nghệ thông tin cơ bản." },
  ],
  hobbies: [
    {
      label: "Sáng tạo nội dung",
      content: "Thiết kế hình ảnh với Canva và chỉnh sửa video bằng CapCut.",
    },
    {
      label: "Ghi chép & sắp xếp",
      content: "Xây dựng không gian làm việc, ghi chú gọn gàng trên Notion.",
    },
  ],
  achievements: [
    {
      label: "Nơi cập nhật cột mốc mới",
      content:
        "Bấm nút 'Chỉnh sửa' để thêm các dự án, giải thưởng hoặc hoạt động mới của bạn vào đây!",
    },
  ],
};

const CV_DOC_REF = doc(db, "cv", "main");

function getPageFromHash() {
  const hash = window.location.hash.replace("#", "");
  const valid = ["home", "profile", "skills", "objective", "achievements", "settings"];
  return valid.includes(hash) ? hash : "home";
}

export default function App() {
  const [data, setData] = useState(DEFAULT_DATA);
  const [page, setPage] = useState(() => getPageFromHash());
  const [isLoading, setIsLoading] = useState(true);
  const [isEditing, setIsEditing] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [savedNotice, setSavedNotice] = useState("");

  // Trạng thái đăng nhập Admin
  const [user, setUser] = useState(null);
  const [loginEmail, setLoginEmail] = useState("nguyenbaohieu53@gmail.com");
  const [loginPassword, setLoginPassword] = useState("");
  const [loginError, setLoginError] = useState("");
  const [loggingIn, setLoggingIn] = useState(false);

  // Theo dõi trạng thái đăng nhập Firebase Auth
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
      if (!currentUser) {
        setIsEditing(false);
      }
    });
    return () => unsubscribe();
  }, []);

  // Tải dữ liệu CV từ Cloud Firestore khi mở trang
  useEffect(() => {
    async function loadCV() {
      try {
        const snap = await getDoc(CV_DOC_REF);
        if (snap.exists()) {
          setData({ ...DEFAULT_DATA, ...snap.data() });
        }
      } catch (err) {
        console.error("Lỗi tải dữ liệu từ Firestore:", err);
      } finally {
        setIsLoading(false);
      }
    }
    loadCV();
  }, []);

  useEffect(() => {
    const onHashChange = () => {
      const next = getPageFromHash();
      setIsLoading(true);
      setTimeout(() => {
        setPage(next);
        setIsLoading(false);
      }, 180);
    };
    window.addEventListener("hashchange", onHashChange);
    return () => window.removeEventListener("hashchange", onHashChange);
  }, []);

  const showToast = (msg) => {
    setSavedNotice(msg);
    setTimeout(() => setSavedNotice(""), 2500);
  };

  const navigateTo = (targetPage) => {
    if (targetPage === page) return;
    setIsLoading(true);
    window.location.hash = targetPage === "home" ? "" : targetPage;
    setTimeout(() => {
      setPage(targetPage);
      setIsLoading(false);
    }, 220);
  };

  const saveToFirestore = async (nextData = data) => {
    if (!user) return;
    setIsSaving(true);
    try {
      await setDoc(CV_DOC_REF, nextData);
      setIsEditing(false);
      showToast("Đã lưu lên Firebase!");
    } catch (err) {
      console.error("Lỗi lưu Firestore:", err);
      alert("Không thể lưu dữ liệu. Hãy kiểm tra quyền (Rules) trên Firestore.");
    } finally {
      setIsSaving(false);
    }
  };

  const handleSave = () => {
    saveToFirestore(data);
  };

  const resetDefault = async () => {
    if (!user) return;
    if (window.confirm("Khôi phục lại toàn bộ dữ liệu CV ban đầu trên Firebase?")) {
      setData(DEFAULT_DATA);
      await saveToFirestore(DEFAULT_DATA);
    }
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoginError("");
    setLoggingIn(true);
    try {
      await signInWithEmailAndPassword(auth, loginEmail.trim(), loginPassword);
      setLoginPassword("");
      showToast("Đã đăng nhập Admin!");
    } catch (err) {
      console.error(err);
      setLoginError("Email hoặc mật khẩu chưa đúng.");
    } finally {
      setLoggingIn(false);
    }
  };

  const handleLogout = async () => {
    await signOut(auth);
    setIsEditing(false);
    showToast("Đã đăng xuất!");
  };

  const updateSkill = (index, field, value) => {
    const next = [...data.skills];
    next[index] = {
      ...next[index],
      [field]: field === "level" ? Math.max(0, Math.min(100, Number(value) || 0)) : value,
    };
    setData({ ...data, skills: next });
  };

  const addAchievement = () => {
    setData({
      ...data,
      achievements: [
        { label: "Thành tựu / Dự án mới", content: "Mô tả ngắn về cột mốc của bạn..." },
        ...data.achievements,
      ],
    });
    setIsEditing(true);
  };

  const removeAchievement = (idx) => {
    setData({
      ...data,
      achievements: data.achievements.filter((_, i) => i !== idx),
    });
  };

  return (
    <div className="min-h-screen w-full relative overflow-x-hidden flex items-center justify-center p-4 md:p-8">
      {/* Khai báo font chữ chuẩn tiếng Việt */}
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@500;600;700&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap');
        body {
          font-family: 'Plus Jakarta Sans', sans-serif !important;
          color: #4A6580;
        }
        .font-display {
          font-family: 'Playfair Display', serif !important;
        }
      `}</style>

      {/* Bong bóng nước loang 3D nền */}
      <div
        className="pointer-events-none fixed -top-16 -right-12 w-64 h-64 rounded-full opacity-80"
        style={{
          background:
            "radial-gradient(circle at 30% 30%, rgba(255,255,255,0.92), rgba(147,210,246,0.45) 55%, rgba(106,158,255,0.35) 100%)",
          boxShadow: "inset -10px -10px 25px rgba(106,158,255,0.22), 0 20px 40px rgba(110,175,230,0.25)",
        }}
      />
      <div
        className="pointer-events-none fixed bottom-6 -left-16 w-72 h-72 rounded-full opacity-75"
        style={{
          background:
            "radial-gradient(circle at 35% 25%, rgba(255,255,255,0.95), rgba(185,228,250,0.45) 55%, rgba(98,223,224,0.35) 100%)",
          boxShadow: "inset -12px -12px 30px rgba(98,223,224,0.2), 0 20px 45px rgba(110,175,230,0.2)",
        }}
      />
      <div
        className="pointer-events-none fixed bottom-16 right-16 w-14 h-14 rounded-full opacity-80"
        style={{
          background:
            "radial-gradient(circle at 30% 30%, rgba(255,255,255,0.95), rgba(147,210,246,0.5) 70%)",
        }}
      />

      {savedNotice && (
        <div className="fixed top-5 right-5 z-50 glass-card px-4 py-2 rounded-full flex items-center gap-2 text-sm font-semibold text-[#1A344D]">
          <Check size={16} className="text-[#62DFE0]" />
          {savedNotice}
        </div>
      )}

      {/* KHUNG KÍNH CHÍNH (Glass Shell Bento) */}
      <div className="glass-shell w-full max-w-5xl rounded-[32px] p-6 md:p-10 relative z-10 min-h-[580px] flex flex-col justify-between">
        {isLoading ? (
          <div className="flex-1 flex flex-col items-center justify-center gap-3 min-h-[420px]">
            <div className="w-10 h-10 rounded-full border-4 border-white/60 border-t-[#6A9EFF] animate-spin" />
            <div className="text-sm font-semibold text-[#1A344D]">Đang mở thông tin...</div>
          </div>
        ) : page === "home" ? (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 flex-1">
            {/* CỘT TRÁI */}
            <div className="lg:col-span-5 flex flex-col justify-between py-2">
              <div className="space-y-4">
                <div className="flex items-center justify-between gap-2">
                  <div className="inline-flex items-center gap-1.5 text-sm font-medium text-[#4A6580]">
                    <span>{data.greeting}</span>
                    <Sparkles size={15} className="text-amber-400" />
                  </div>
                  {user && (
                    <EditToggleButton
                      isEditing={isEditing}
                      setIsEditing={setIsEditing}
                      onSave={handleSave}
                      isSaving={isSaving}
                    />
                  )}
                </div>
                {isEditing ? (
                  <div className="space-y-3">
                    <input
                      value={data.name}
                      onChange={(e) => setData({ ...data, name: e.target.value })}
                      className="w-full glass-card rounded-2xl px-4 py-2 font-display text-2xl text-[#1A344D] outline-none"
                    />
                    <input
                      value={data.role}
                      onChange={(e) => setData({ ...data, role: e.target.value })}
                      className="w-full glass-card rounded-xl px-4 py-2 text-sm text-[#4A6580] outline-none"
                    />
                    <textarea
                      rows={3}
                      value={data.tagline}
                      onChange={(e) => setData({ ...data, tagline: e.target.value })}
                      className="w-full glass-card rounded-xl px-4 py-2 text-sm text-[#4A6580] outline-none resize-none"
                    />
                  </div>
                ) : (
                  <>
                    <h1 className="font-display text-4xl md:text-[44px] font-semibold leading-[1.18] tracking-tight text-[#1A344D]">
                      Xin chào,
                      <br />
                      {data.name}
                    </h1>
                    <p className="text-sm font-semibold text-[#6A9EFF]">{data.role}</p>
                    <p className="text-sm md:text-[15px] text-[#4A6580] leading-relaxed max-w-xs">
                      {data.tagline}
                    </p>
                  </>
                )}
                {!isEditing && (
                  <div className="space-y-1.5 pt-2 text-xs text-[#4A6580]">
                    <div className="flex items-center gap-2">
                      <GraduationCap size={14} className="text-[#6A9EFF]" />
                      <span>Đại học Việt – Hàn (VKU) • 2023 – 2027</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <MapPin size={14} className="text-[#6A9EFF]" />
                      <span>{data.location}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Mail size={14} className="text-[#6A9EFF]" />
                      <span>{data.email}</span>
                    </div>
                  </div>
                )}
              </div>
              <NavDock page={page} navigateTo={navigateTo} />
            </div>

            {/* CỘT PHẢI: CÁC THẺ BENTO */}
            <div className="lg:col-span-7 flex flex-col gap-5">
              <div
                onClick={() => !isEditing && navigateTo("profile")}
                className="glass-card glass-card-hover rounded-3xl p-5 cursor-pointer"
              >
                <div className="flex items-center justify-between mb-4">
                  <h2 className="text-sm font-semibold text-[#1A344D]">Hành trình của tôi</h2>
                  <span className="text-xs text-[#6A9EFF] font-medium flex items-center gap-1">
                    Xem hồ sơ <ArrowRight size={13} />
                  </span>
                </div>
                <div className="grid grid-cols-3 gap-3 items-center">
                  <div className="flex items-center gap-3">
                    <div
                      className="w-16 h-16 rounded-full flex items-center justify-center shrink-0"
                      style={{
                        background: `conic-gradient(#6A9EFF 0% ${data.completion / 2}%, #62DFE0 ${data.completion}%, rgba(255,255,255,0.6) ${data.completion}% 100%)`,
                      }}
                    >
                      <div className="w-11 h-11 rounded-full bg-[#EAF6FC] flex items-center justify-center text-xs font-bold text-[#1A344D]">
                        {data.completion}%
                      </div>
                    </div>
                    <div className="hidden sm:block">
                      <div className="text-lg font-bold text-[#1A344D] leading-tight">
                        {data.completion}%
                      </div>
                      <div className="text-[11px] text-[#4A6580]">sẵn sàng</div>
                    </div>
                  </div>
                  <div className="glass-card rounded-2xl py-3 px-3 text-center">
                    <div className="text-base md:text-lg font-bold text-[#1A344D]">
                      {data.yearStudy}
                    </div>
                    <div className="text-[11px] text-[#4A6580]">VKU</div>
                  </div>
                  <div className="glass-card rounded-2xl py-3 px-3 text-center">
                    <div className="text-base md:text-lg font-bold text-[#1A344D]">
                      {data.skills.length}
                    </div>
                    <div className="text-[11px] text-[#4A6580]">kỹ năng</div>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-12 gap-5 flex-1">
                <div
                  onClick={() => !isEditing && navigateTo("skills")}
                  className="md:col-span-7 glass-card glass-card-hover rounded-3xl p-5 flex flex-col justify-between cursor-pointer"
                >
                  <div className="flex items-center justify-between mb-3">
                    <h2 className="text-sm font-semibold text-[#1A344D]">Kỹ năng & Thế mạnh</h2>
                    <span className="text-[11px] text-[#6A9EFF] font-medium">Chi tiết →</span>
                  </div>
                  <svg viewBox="0 0 260 60" className="w-full h-14 overflow-visible mb-2">
                    <defs>
                      <linearGradient id="waveGrad" x1="0" y1="0" x2="1" y2="0">
                        <stop offset="0%" stopColor="#6A9EFF" />
                        <stop offset="100%" stopColor="#62DFE0" />
                      </linearGradient>
                      <linearGradient id="areaGrad" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#62DFE0" stopOpacity="0.35" />
                        <stop offset="100%" stopColor="#6A9EFF" stopOpacity="0" />
                      </linearGradient>
                    </defs>
                    <path
                      d="M 0 46 Q 45 14, 90 34 T 180 16 T 260 20 L 260 60 L 0 60 Z"
                      fill="url(#areaGrad)"
                    />
                    <path
                      d="M 0 46 Q 45 14, 90 34 T 180 16 T 260 20"
                      fill="none"
                      stroke="url(#waveGrad)"
                      strokeWidth="3"
                      strokeLinecap="round"
                    />
                  </svg>
                  <div className="flex items-end justify-between gap-2 h-24 pt-2">
                    {data.skills.slice(0, 6).map((skill, idx) => (
                      <div key={idx} className="flex-1 flex flex-col items-center gap-1.5 h-full justify-end">
                        <div
                          className="w-full max-w-[18px] rounded-full bar-gradient transition-all duration-500"
                          style={{ height: `${Math.max(18, skill.level)}%` }}
                          title={`${skill.name}: ${skill.level}%`}
                        />
                        <span className="text-[10px] text-[#4A6580] truncate w-full text-center">
                          {skill.short || skill.name}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="md:col-span-5 flex flex-col justify-between gap-3">
                  <div
                    onClick={() => navigateTo("objective")}
                    className="glass-card glass-card-hover rounded-3xl p-4 cursor-pointer flex-1 flex flex-col justify-center"
                  >
                    <div className="text-xs font-semibold text-[#1A344D] mb-1">
                      Mục tiêu & Định hướng
                    </div>
                    <div className="text-[12px] font-semibold text-[#6A9EFF] mb-1">
                      {data.objectives[1]?.content}
                    </div>
                    <div className="text-[11px] text-[#4A6580] line-clamp-2">
                      {data.objectives[0]?.content}
                    </div>
                  </div>
                  <button
                    onClick={() => navigateTo("achievements")}
                    className="btn-gradient w-full py-3 rounded-2xl text-sm font-semibold transition-transform active:scale-95 hover:opacity-95"
                  >
                    Khám phá
                  </button>
                  <button
                    onClick={() => navigateTo("settings")}
                    className="glass-card w-full py-2.5 rounded-2xl text-sm font-semibold text-[#1A344D] flex items-center justify-center gap-2 hover:bg-white/80 transition"
                  >
                    <Settings size={16} /> Cài đặt
                  </button>
                </div>
              </div>
            </div>
          </div>
        ) : page === "profile" ? (
          <SubPage
            title="Hồ sơ cá nhân & Học vấn"
            page={page}
            navigateTo={navigateTo}
            action={
              user && (
                <EditToggleButton
                  isEditing={isEditing}
                  setIsEditing={setIsEditing}
                  onSave={handleSave}
                  isSaving={isSaving}
                />
              )
            }
          >
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="glass-card rounded-3xl p-6 space-y-3">
                <h3 className="font-display text-xl text-[#1A344D] mb-2">Thông tin cá nhân</h3>
                <InfoRow icon={<User size={16} />} label="Họ và tên" value={data.name} isEditing={isEditing} onChange={(v) => setData({ ...data, name: v })} />
                <InfoRow icon={<Calendar size={16} />} label="Ngày sinh" value={data.birthDate} isEditing={isEditing} onChange={(v) => setData({ ...data, birthDate: v })} />
                <InfoRow icon={<Phone size={16} />} label="Số điện thoại" value={data.phone} isEditing={isEditing} onChange={(v) => setData({ ...data, phone: v })} />
                <InfoRow icon={<Mail size={16} />} label="Email" value={data.email} isEditing={isEditing} onChange={(v) => setData({ ...data, email: v })} />
                <InfoRow icon={<MapPin size={16} />} label="Địa điểm" value={data.location} isEditing={isEditing} onChange={(v) => setData({ ...data, location: v })} />
              </div>

              <div className="space-y-5">
                <div className="glass-card rounded-3xl p-6 space-y-3">
                  <h3 className="font-display text-xl text-[#1A344D] flex items-center gap-2">
                    <GraduationCap size={20} className="text-[#6A9EFF]" />
                    Trường học & Học vấn
                  </h3>
                  {isEditing ? (
                    <div className="space-y-2">
                      <input
                        value={data.education.school}
                        onChange={(e) => setData({ ...data, education: { ...data.education, school: e.target.value } })}
                        className="w-full bg-white/70 rounded-xl px-3 py-2 text-sm font-semibold text-[#1A344D] outline-none"
                      />
                      <input
                        value={data.education.major}
                        onChange={(e) => setData({ ...data, education: { ...data.education, major: e.target.value } })}
                        className="w-full bg-white/70 rounded-xl px-3 py-2 text-sm text-[#6A9EFF] font-medium outline-none"
                      />
                      <div className="grid grid-cols-2 gap-2">
                        <input
                          value={data.education.level}
                          onChange={(e) => setData({ ...data, education: { ...data.education, level: e.target.value } })}
                          className="bg-white/70 rounded-xl px-3 py-2 text-xs text-[#4A6580] outline-none"
                        />
                        <input
                          value={data.education.time}
                          onChange={(e) => setData({ ...data, education: { ...data.education, time: e.target.value } })}
                          className="bg-white/70 rounded-xl px-3 py-2 text-xs text-[#4A6580] outline-none"
                        />
                      </div>
                    </div>
                  ) : (
                    <div className="space-y-1.5 text-sm">
                      <div className="font-semibold text-[#1A344D] leading-snug">
                        {data.education.school}
                      </div>
                      <div className="text-[#6A9EFF] font-semibold">
                        Chuyên ngành: {data.education.major}
                      </div>
                      <div className="text-xs text-[#4A6580]">{data.education.level}</div>
                      <div className="text-xs text-[#4A6580]">{data.education.time}</div>
                    </div>
                  )}
                </div>

                <div className="glass-card rounded-3xl p-6 space-y-2.5">
                  <h3 className="font-display text-lg text-[#1A344D] flex items-center gap-2">
                    <Award size={18} className="text-[#62DFE0]" />
                    Chứng chỉ & Ngoại ngữ
                  </h3>
                  {data.certs.map((c, idx) => (
                    <div key={idx} className="bg-white/55 rounded-xl p-3 text-xs border border-white/80">
                      <div className="font-semibold text-[#1A344D]">{c.label}</div>
                      <div className="text-[#4A6580] mt-0.5">{c.content}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </SubPage>
        ) : page === "skills" ? (
          <SubPage
            title="Kỹ năng, Thế mạnh & Sở thích"
            page={page}
            navigateTo={navigateTo}
            action={
              user && (
                <EditToggleButton
                  isEditing={isEditing}
                  setIsEditing={setIsEditing}
                  onSave={handleSave}
                  isSaving={isSaving}
                />
              )
            }
          >
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="glass-card rounded-3xl p-6 space-y-4">
                <h3 className="font-display text-xl text-[#1A344D]">Kỹ năng chuyên môn</h3>
                <div className="space-y-4">
                  {data.skills.map((skill, idx) => (
                    <div key={idx} className="space-y-1.5">
                      <div className="flex items-center justify-between gap-2">
                        {isEditing ? (
                          <>
                            <input
                              value={skill.name}
                              onChange={(e) => updateSkill(idx, "name", e.target.value)}
                              className="bg-white/75 rounded-lg px-2.5 py-1 text-xs font-semibold text-[#1A344D] outline-none flex-1"
                            />
                            <input
                              type="number"
                              min="0"
                              max="100"
                              value={skill.level}
                              onChange={(e) => updateSkill(idx, "level", e.target.value)}
                              className="bg-white/75 rounded-lg px-2 py-1 text-xs font-bold text-[#6A9EFF] outline-none w-16 text-center"
                            />
                          </>
                        ) : (
                          <>
                            <span className="text-sm font-semibold text-[#1A344D]">
                              {skill.name}
                            </span>
                            <span className="text-xs font-bold text-[#6A9EFF]">
                              {skill.level}%
                            </span>
                          </>
                        )}
                      </div>
                      <div className="w-full h-2.5 rounded-full bg-white/70 overflow-hidden p-[1px]">
                        <div
                          className="h-full rounded-full transition-all duration-500"
                          style={{
                            width: `${skill.level}%`,
                            background: "linear-gradient(90deg, #6A9EFF 0%, #62DFE0 100%)",
                          }}
                        />
                      </div>
                      {isEditing ? (
                        <input
                          value={skill.detail || ""}
                          onChange={(e) => updateSkill(idx, "detail", e.target.value)}
                          className="w-full bg-white/60 rounded-lg px-2.5 py-1 text-[11px] text-[#4A6580] outline-none"
                          placeholder="Mô tả kỹ năng..."
                        />
                      ) : (
                        skill.detail && (
                          <div className="text-xs text-[#4A6580] leading-relaxed">
                            {skill.detail}
                          </div>
                        )
                      )}
                    </div>
                  ))}
                </div>
              </div>

              <div className="space-y-5">
                <div className="glass-card rounded-3xl p-6 space-y-3">
                  <h3 className="font-display text-xl text-[#1A344D] flex items-center gap-2">
                    <Star size={19} className="text-[#6A9EFF]" />
                    Ưu điểm & Thế mạnh
                  </h3>
                  {data.strengths.map((st, idx) => (
                    <div key={idx} className="bg-white/55 rounded-2xl p-3.5 border border-white/80">
                      <div className="text-xs font-bold text-[#1A344D]">{st.label}</div>
                      <div className="text-xs text-[#4A6580] mt-1 leading-relaxed">
                        {st.content}
                      </div>
                    </div>
                  ))}
                </div>

                <div className="glass-card rounded-3xl p-6 space-y-3">
                  <h3 className="font-display text-lg text-[#1A344D] flex items-center gap-2">
                    <Palette size={18} className="text-[#62DFE0]" />
                    Sở thích cá nhân
                  </h3>
                  {data.hobbies.map((h, idx) => (
                    <div key={idx} className="bg-white/55 rounded-xl p-3 text-xs border border-white/80">
                      <span className="font-semibold text-[#1A344D]">{h.label}: </span>
                      <span className="text-[#4A6580]">{h.content}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </SubPage>
        ) : page === "objective" ? (
          <SubPage
            title="Mục tiêu & Định hướng"
            page={page}
            navigateTo={navigateTo}
            action={
              user && (
                <EditToggleButton
                  isEditing={isEditing}
                  setIsEditing={setIsEditing}
                  onSave={handleSave}
                  isSaving={isSaving}
                />
              )
            }
          >
            <div className="grid grid-cols-1 gap-4">
              {data.objectives.map((obj, idx) => (
                <div key={idx} className="glass-card rounded-3xl p-6 space-y-2.5">
                  <div className="inline-block text-[11px] font-semibold px-3 py-1 rounded-full bg-white/85 text-[#6A9EFF]">
                    0{idx + 1} • {obj.label}
                  </div>
                  {isEditing ? (
                    <textarea
                      rows={3}
                      value={obj.content}
                      onChange={(e) => {
                        const next = [...data.objectives];
                        next[idx] = { ...next[idx], content: e.target.value };
                        setData({ ...data, objectives: next });
                      }}
                      className="w-full bg-white/60 rounded-2xl p-3 text-sm md:text-[15px] leading-relaxed text-[#4A6580] outline-none resize-none"
                    />
                  ) : (
                    <p className="text-sm md:text-[15.5px] leading-relaxed text-[#4A6580]">
                      {obj.content}
                    </p>
                  )}
                </div>
              ))}
            </div>
          </SubPage>
        ) : page === "achievements" ? (
          <SubPage
            title="Thành tựu & Dự án"
            page={page}
            navigateTo={navigateTo}
            action={
              user && (
                <div className="flex items-center gap-2">
                  <EditToggleButton
                    isEditing={isEditing}
                    setIsEditing={setIsEditing}
                    onSave={handleSave}
                    isSaving={isSaving}
                  />
                  <button
                    onClick={addAchievement}
                    className="btn-gradient px-4 py-2 rounded-xl text-xs font-semibold flex items-center gap-1.5"
                  >
                    <Plus size={15} /> Thêm mới
                  </button>
                </div>
              )
            }
          >
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {data.achievements.map((item, idx) => (
                <div key={idx} className="glass-card rounded-3xl p-5 flex flex-col gap-3">
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex items-center gap-2 flex-1">
                      <Trophy size={16} className="text-[#6A9EFF] shrink-0" />
                      {isEditing ? (
                        <input
                          value={item.label}
                          onChange={(e) => {
                            const next = [...data.achievements];
                            next[idx] = { ...next[idx], label: e.target.value };
                            setData({ ...data, achievements: next });
                          }}
                          className="bg-white/70 rounded-lg px-2 py-1 font-semibold text-[#1A344D] text-sm outline-none w-full"
                        />
                      ) : (
                        <span className="font-semibold text-[#1A344D] text-base">
                          {item.label}
                        </span>
                      )}
                    </div>
                    {isEditing && (
                      <button
                        onClick={() => removeAchievement(idx)}
                        className="text-slate-400 hover:text-rose-500 transition"
                        title="Xóa"
                      >
                        <Trash2 size={15} />
                      </button>
                    )}
                  </div>
                  {isEditing ? (
                    <textarea
                      rows={3}
                      value={item.content}
                      onChange={(e) => {
                        const next = [...data.achievements];
                        next[idx] = { ...next[idx], content: e.target.value };
                        setData({ ...data, achievements: next });
                      }}
                      className="w-full bg-white/55 rounded-2xl p-3 text-xs md:text-sm text-[#4A6580] outline-none resize-none leading-relaxed"
                    />
                  ) : (
                    <p className="text-xs md:text-sm text-[#4A6580] leading-relaxed">
                      {item.content}
                    </p>
                  )}
                </div>
              ))}
            </div>
          </SubPage>
        ) : (
          <SubPage title="Cài đặt & Quản trị" page={page} navigateTo={navigateTo}>
            {!user ? (
              <form
                onSubmit={handleLogin}
                className="glass-card rounded-3xl p-6 max-w-md space-y-4"
              >
                <div className="flex items-center gap-2 text-[#1A344D] font-semibold">
                  <Lock size={18} className="text-[#6A9EFF]" />
                  Đăng nhập Admin để chỉnh sửa CV
                </div>
                <div className="space-y-1.5">
                  <label className="text-xs font-medium text-[#4A6580]">Email</label>
                  <input
                    type="email"
                    required
                    value={loginEmail}
                    onChange={(e) => setLoginEmail(e.target.value)}
                    className="w-full bg-white/70 rounded-xl px-4 py-2 text-sm text-[#1A344D] outline-none"
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="text-xs font-medium text-[#4A6580]">Mật khẩu</label>
                  <input
                    type="password"
                    required
                    value={loginPassword}
                    onChange={(e) => setLoginPassword(e.target.value)}
                    placeholder="Nhập mật khẩu Firebase..."
                    className="w-full bg-white/70 rounded-xl px-4 py-2 text-sm text-[#1A344D] outline-none"
                  />
                </div>
                {loginError && (
                  <div className="text-xs font-medium text-rose-500">{loginError}</div>
                )}
                <button
                  type="submit"
                  disabled={loggingIn}
                  className="btn-gradient w-full py-2.5 rounded-2xl text-sm font-semibold flex items-center justify-center gap-2 disabled:opacity-60"
                >
                  <LogIn size={16} />
                  {loggingIn ? "Đang đăng nhập..." : "Đăng nhập"}
                </button>
              </form>
            ) : (
              <div className="glass-card rounded-3xl p-6 max-w-lg space-y-5">
                <div className="flex items-center justify-between gap-2 pb-3 border-b border-white/60">
                  <div className="text-xs text-[#4A6580]">
                    Đang đăng nhập:{" "}
                    <span className="font-semibold text-[#1A344D]">{user.email}</span>
                  </div>
                  <button
                    onClick={handleLogout}
                    className="text-xs font-semibold text-rose-500 flex items-center gap-1 hover:underline"
                  >
                    <LogOut size={14} /> Đăng xuất
                  </button>
                </div>

                <div className="space-y-2">
                  <label className="text-xs font-semibold text-[#1A344D]">
                    Mức độ sẵn sàng (%)
                  </label>
                  <input
                    type="number"
                    min="0"
                    max="100"
                    value={data.completion}
                    onChange={(e) =>
                      setData({
                        ...data,
                        completion: Math.max(0, Math.min(100, Number(e.target.value) || 0)),
                      })
                    }
                    className="w-full bg-white/65 rounded-xl px-4 py-2 text-sm text-[#1A344D] outline-none"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-semibold text-[#1A344D]">Trình độ hiển thị</label>
                  <input
                    value={data.yearStudy}
                    onChange={(e) => setData({ ...data, yearStudy: e.target.value })}
                    className="w-full bg-white/65 rounded-xl px-4 py-2 text-sm text-[#1A344D] outline-none"
                  />
                </div>
                <button
                  onClick={handleSave}
                  disabled={isSaving}
                  className="btn-gradient w-full py-2.5 rounded-2xl text-sm font-semibold flex items-center justify-center gap-2 disabled:opacity-60"
                >
                  <Save size={15} /> {isSaving ? "Đang lưu..." : "Lưu thay đổi lên Firebase"}
                </button>
                <button
                  onClick={resetDefault}
                  className="w-full py-2.5 rounded-2xl bg-white/75 hover:bg-white text-sm font-semibold text-rose-500 flex items-center justify-center gap-2 transition"
                >
                  <RotateCcw size={15} /> Khôi phục dữ liệu mặc định
                </button>
              </div>
            )}
          </SubPage>
        )}
      </div>
    </div>
  );
}

function NavDock({ page, navigateTo }) {
  return (
    <div className="glass-card rounded-2xl p-2 flex items-center justify-around mt-8 w-full max-w-[270px]">
      <NavIcon active={page === "home"} onClick={() => navigateTo("home")} title="Trang chủ">
        <Home size={19} />
      </NavIcon>
      <NavIcon active={page === "skills"} onClick={() => navigateTo("skills")} title="Kỹ năng & Thế mạnh">
        <Wrench size={19} />
      </NavIcon>
      <NavIcon active={page === "objective"} onClick={() => navigateTo("objective")} title="Mục tiêu & Định hướng">
        <Target size={19} />
      </NavIcon>
      <NavIcon active={page === "profile"} onClick={() => navigateTo("profile")} title="Hồ sơ & Học vấn">
        <User size={19} />
      </NavIcon>
    </div>
  );
}

function NavIcon({ active, onClick, title, children }) {
  return (
    <button
      onClick={onClick}
      title={title}
      className={`p-2.5 rounded-xl transition-all ${
        active
          ? "bg-gradient-to-tr from-[#6A9EFF] to-[#62DFE0] text-white shadow-md"
          : "text-[#4A6580] hover:bg-white/70 hover:text-[#1A344D]"
      }`}
    >
      {children}
    </button>
  );
}

function EditToggleButton({ isEditing, setIsEditing, onSave, isSaving }) {
  return isEditing ? (
    <button
      onClick={onSave}
      disabled={isSaving}
      className="btn-gradient px-4 py-2 rounded-xl text-xs font-semibold flex items-center gap-1.5 disabled:opacity-60"
    >
      <Save size={15} /> {isSaving ? "Đang lưu..." : "Lưu"}
    </button>
  ) : (
    <button
      onClick={() => setIsEditing(true)}
      className="glass-card px-4 py-2 rounded-xl text-xs font-semibold text-[#1A344D] flex items-center gap-1.5 hover:bg-white/80 transition"
    >
      <Edit3 size={15} /> Chỉnh sửa
    </button>
  );
}

function SubPage({ title, page, navigateTo, action, children }) {
  return (
    <div className="flex flex-col justify-between gap-6 flex-1">
      <div className="space-y-6">
        <div className="flex items-center justify-between gap-4 flex-wrap">
          <h1 className="font-display text-2xl md:text-3xl font-semibold text-[#1A344D]">
            {title}
          </h1>
          {action}
        </div>
        <div>{children}</div>
      </div>
      <NavDock page={page} navigateTo={navigateTo} />
    </div>
  );
}

function InfoRow({ icon, label, value, isEditing, onChange }) {
  return (
    <div className="flex items-center gap-3 bg-white/55 rounded-xl px-3.5 py-2.5 border border-white/80">
      <span className="text-[#6A9EFF] shrink-0">{icon}</span>
      <div className="flex-1 min-w-0">
        <div className="text-[10px] font-medium text-[#4A6580] uppercase tracking-wider">
          {label}
        </div>
        {isEditing ? (
          <input
            value={value}
            onChange={(e) => onChange(e.target.value)}
            className="bg-transparent text-xs md:text-sm font-medium text-[#1A344D] outline-none w-full"
          />
        ) : (
          <div className="text-xs md:text-sm font-semibold text-[#1A344D] truncate">
            {value}
          </div>
        )}
      </div>
    </div>
  );
}
