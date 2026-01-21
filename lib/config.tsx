import * as React from "react";
import {
  GraduationCap,
  Building2,
  BookOpen,
  Users,
  Globe,
  FlaskConical,
  UserCircle,
  Lock,
  Phone,
  Mail,
  MapPin,
  FileText,
  Award,
  Briefcase,
  School,
  Library,
  HeartHandshake,
  Newspaper,
  CalendarDays,
  ClipboardList,
  Target,
  BadgeCheck,
  Building,
  Landmark,
  GlobeLock,
  BookMarked,
  Microscope,
  Handshake,
  UserCheck,
  FolderKanban,
  Cpu,
  Wrench,
  Car,
  Zap,
  Palette,
  Languages,
  Calculator,
  Shirt,
  ChefHat,
  Printer,
  Settings,
  CircuitBoard,
  Cog,
  Factory,
  Monitor,
  Layers,
  PenTool,
  BookText,
  Scale,
  Lightbulb,
  ScrollText,
  ClipboardCheck,
  BarChart3,
  ShieldCheck,
  GraduationCapIcon,
  FileCheck,
  CreditCard,
  Home,
  Bus,
  Heart,
  Stethoscope,
  Dumbbell,
  Music,
  Theater,
  Camera,
  Gamepad2,
  Trophy,
  Medal,
  Star,
  Sparkles,
  ExternalLink,
  ArrowRight,
} from "lucide-react";

// Types
export type NavSubItem = {
  href: string;
  title: string;
  description: string;
  icon?: React.ReactNode;
  external?: boolean;
};

export type NavSection = {
  title?: string;
  items: NavSubItem[];
};

export type NavItem = {
  label: any;
  trigger: string;
  href?: string;
  content: {
    main?: {
      icon: React.ReactNode;
      title: string;
      description: string;
      href: string;
    };
    sections?: NavSection[];
    items?: NavSubItem[];
  };
};

export type TopBarLink = {
  label: string;
  href: string;
  icon?: React.ReactNode;
  external?: boolean;
};

export const BLUR_FADE_DELAY = 0.15;

export const siteConfig = {
  name: "Trường Đại học Sư phạm Kỹ thuật TP. Hồ Chí Minh",
  shortName: "HCMUTE",
  description:
    "Trường Đại học Sư phạm Kỹ thuật TP. Hồ Chí Minh - Đào tạo nguồn nhân lực chất lượng cao trong lĩnh vực kỹ thuật và công nghệ.",
  ogDescription:
    "HCMUTE - Trường Đại học hàng đầu trong đào tạo kỹ thuật và công nghệ tại Việt Nam.",
  url: "https://hcmute.edu.vn/",
  ogImage:
    "https://res.cloudinary.com/dh7w9mvrq/image/upload/v1744577513/471306834_1312910153458292_2571871794578179435_n_w28hmt.jpg",
  keywords: [
    "HCMUTE",
    "Đại học Sư phạm Kỹ thuật",
    "đại học",
    "tuyển sinh",
    "kỹ thuật",
    "công nghệ",
    "TP.HCM",
  ],

  // Top bar
  topBar: {
    contact: {
      phone: "(028) 38968641",
      email: "hcth@hcmute.edu.vn",
      address: "1 Võ Văn Ngân, P. Linh Chiểu, TP. Thủ Đức, TP.HCM",
    },
    links: [
      { label: "Liên hệ", href: "/lien-he" },
      { label: "English", href: "https://en.hcmute.edu.vn", external: true },
    ] as TopBarLink[],
  },

  // Main navigation - Stripe style with detailed sections
  header: [
    {
      trigger: "Giới thiệu",
      href: "/gioi-thieu",
      content: {
        main: {
          icon: <Landmark className="size-6 text-primary" />,
          title: "Về HCMUTE",
          description:
            "Hơn 60 năm xây dựng và phát triển, HCMUTE là trường đại học hàng đầu trong đào tạo kỹ thuật công nghệ.",
          href: "/gioi-thieu",
        },
        sections: [
          {
            title: "Tổng quan",
            items: [
              {
                href: "/gioi-thieu/lich-su",
                title: "Lịch sử phát triển",
                description: "Hành trình 60+ năm hình thành",
                icon: <BookMarked className="size-4" />,
              },
              {
                href: "/gioi-thieu/tam-nhin-su-menh",
                title: "Tầm nhìn - Sứ mệnh",
                description: "Chiến lược phát triển bền vững",
                icon: <Target className="size-4" />,
              },
              {
                href: "/gioi-thieu/gia-tri-cot-loi",
                title: "Giá trị cốt lõi",
                description: "Văn hóa và bản sắc HCMUTE",
                icon: <Heart className="size-4" />,
              },
            ],
          },
          {
            title: "Tổ chức",
            items: [
              {
                href: "/gioi-thieu/ban-giam-hieu",
                title: "Ban Giám hiệu",
                description: "Lãnh đạo nhà trường",
                icon: <UserCheck className="size-4" />,
              },
              {
                href: "/gioi-thieu/co-cau-to-chuc",
                title: "Cơ cấu tổ chức",
                description: "Sơ đồ bộ máy quản lý",
                icon: <Building className="size-4" />,
              },
              {
                href: "/gioi-thieu/hoi-dong-truong",
                title: "Hội đồng trường",
                description: "Cơ quan quản trị cao nhất",
                icon: <Users className="size-4" />,
              },
            ],
          },
          {
            title: "Thành tựu",
            items: [
              {
                href: "/gioi-thieu/thanh-tuu",
                title: "Giải thưởng & Danh hiệu",
                description: "Các thành tích nổi bật",
                icon: <Trophy className="size-4" />,
              },
              {
                href: "/gioi-thieu/kiem-dinh",
                title: "Kiểm định chất lượng",
                description: "Chứng nhận trong và ngoài nước",
                icon: <ShieldCheck className="size-4" />,
              },
              {
                href: "/gioi-thieu/xep-hang",
                title: "Xếp hạng đại học",
                description: "Vị thế trong các bảng xếp hạng",
                icon: <BarChart3 className="size-4" />,
              },
            ],
          },
        ],
      },
    },
    {
      trigger: "Khoa & Viện",
      href: "/khoa-vien",
      content: {
        sections: [
          {
            title: "Khối Kỹ thuật",
            items: [
              {
                href: "/khoa/co-khi-che-tao-may",
                title: "Cơ khí Chế tạo máy",
                description: "Chế tạo, thiết kế cơ khí",
                icon: <Cog className="size-4" />,
              },
              {
                href: "/khoa/co-khi-dong-luc",
                title: "Cơ khí Động lực",
                description: "Ô tô, động cơ, nhiệt",
                icon: <Car className="size-4" />,
              },
              {
                href: "/khoa/dien-dien-tu",
                title: "Điện - Điện tử",
                description: "Hệ thống điện, điện tử",
                icon: <Zap className="size-4" />,
              },
              {
                href: "/khoa/dien-tu-truyen-thong",
                title: "Điện tử - Truyền thông",
                description: "Viễn thông, IoT",
                icon: <CircuitBoard className="size-4" />,
              },
              {
                href: "/khoa/co-khi-may",
                title: "Cơ khí Máy",
                description: "Máy móc công nghiệp",
                icon: <Settings className="size-4" />,
              },
            ],
          },
          {
            title: "Khối Công nghệ",
            items: [
              {
                href: "/khoa/cong-nghe-thong-tin",
                title: "Công nghệ Thông tin",
                description: "CNTT, phần mềm, AI",
                icon: <Monitor className="size-4" />,
              },
              {
                href: "/khoa/cong-nghe-hoa-thuc-pham",
                title: "Công nghệ Hóa - Thực phẩm",
                description: "Hóa học, thực phẩm",
                icon: <FlaskConical className="size-4" />,
              },
              {
                href: "/khoa/in-truyen-thong",
                title: "In và Truyền thông",
                description: "In ấn, đồ họa, media",
                icon: <Printer className="size-4" />,
              },
              {
                href: "/khoa/may-thoi-trang",
                title: "Công nghệ May - Thời trang",
                description: "Thiết kế, may mặc",
                icon: <Shirt className="size-4" />,
              },
              {
                href: "/khoa/xay-dung",
                title: "Xây dựng",
                description: "Kiến trúc, xây dựng dân dụng",
                icon: <Building2 className="size-4" />,
              },
            ],
          },
          {
            title: "Khối Kinh tế & Xã hội",
            items: [
              {
                href: "/khoa/kinh-te",
                title: "Kinh tế",
                description: "Quản trị, kế toán, tài chính",
                icon: <BarChart3 className="size-4" />,
              },
              {
                href: "/khoa/ngoai-ngu",
                title: "Ngoại ngữ",
                description: "Tiếng Anh, tiếng Nhật, Hàn",
                icon: <Languages className="size-4" />,
              },
              {
                href: "/khoa/khoa-hoc-co-ban",
                title: "Khoa học Cơ bản",
                description: "Toán, Lý, Hóa cơ bản",
                icon: <Calculator className="size-4" />,
              },
              {
                href: "/khoa/su-pham-ky-thuat",
                title: "Sư phạm Kỹ thuật",
                description: "Đào tạo giáo viên kỹ thuật",
                icon: <GraduationCap className="size-4" />,
              },
              {
                href: "/khoa/chinh-tri-luat",
                title: "Chính trị - Luật",
                description: "Lý luận chính trị, pháp luật",
                icon: <Scale className="size-4" />,
              },
            ],
          },
          {
            title: "Viện & Trung tâm",
            items: [
              {
                href: "/vien/su-pham-ky-thuat",
                title: "Viện Sư phạm Kỹ thuật",
                description: "Nghiên cứu sư phạm",
                icon: <Library className="size-4" />,
              },
              {
                href: "/vien/cong-nghe-cao",
                title: "Viện Công nghệ Cao",
                description: "R&D công nghệ tiên tiến",
                icon: <Cpu className="size-4" />,
              },
              {
                href: "/trung-tam/dao-tao-quoc-te",
                title: "TT Đào tạo Quốc tế",
                description: "Chương trình liên kết",
                icon: <Globe className="size-4" />,
              },
              {
                href: "/trung-tam/ngoai-ngu-tin-hoc",
                title: "TT Ngoại ngữ - Tin học",
                description: "Chứng chỉ, đào tạo ngắn hạn",
                icon: <Languages className="size-4" />,
              },
            ],
          },
        ],
      },
    },
    {
      trigger: "Tuyển sinh",
      href: "/tuyen-sinh",
      content: {
        main: {
          icon: <GraduationCap className="size-6 text-primary" />,
          title: "Tuyển sinh 2026",
          description:
            "Đăng ký xét tuyển và tìm hiểu thông tin tuyển sinh các bậc đào tạo.",
          href: "https://tuyensinh.hcmute.edu.vn",
        },
        sections: [
          {
            title: "Bậc đào tạo",
            items: [
              {
                href: "/tuyen-sinh/dai-hoc",
                title: "Đại học chính quy",
                description: "Tuyển sinh đại học 2026",
                icon: <GraduationCap className="size-4" />,
              },
              {
                href: "/tuyen-sinh/cao-dang",
                title: "Cao đẳng",
                description: "Chương trình cao đẳng",
                icon: <BookOpen className="size-4" />,
              },
              {
                href: "/tuyen-sinh/thac-si",
                title: "Thạc sĩ",
                description: "Đào tạo sau đại học",
                icon: <Award className="size-4" />,
              },
              {
                href: "/tuyen-sinh/tien-si",
                title: "Tiến sĩ",
                description: "Nghiên cứu sinh",
                icon: <Star className="size-4" />,
              },
            ],
          },
          {
            title: "Phương thức xét tuyển",
            items: [
              {
                href: "/tuyen-sinh/xet-hoc-ba",
                title: "Xét học bạ THPT",
                description: "Xét tuyển theo học bạ",
                icon: <FileCheck className="size-4" />,
              },
              {
                href: "/tuyen-sinh/xet-diem-thi",
                title: "Xét điểm thi THPT",
                description: "Theo kết quả thi THPT",
                icon: <ClipboardCheck className="size-4" />,
              },
              {
                href: "/tuyen-sinh/danh-gia-nang-luc",
                title: "Đánh giá năng lực",
                description: "Kỳ thi ĐGNL ĐHQG",
                icon: <Target className="size-4" />,
              },
              {
                href: "/tuyen-sinh/tuyen-thang",
                title: "Tuyển thẳng",
                description: "Đối tượng ưu tiên",
                icon: <Sparkles className="size-4" />,
              },
            ],
          },
          {
            title: "Thông tin hữu ích",
            items: [
              {
                href: "/tuyen-sinh/nganh-dao-tao",
                title: "Ngành đào tạo",
                description: "50+ ngành/chuyên ngành",
                icon: <Layers className="size-4" />,
              },
              {
                href: "/tuyen-sinh/diem-chuan",
                title: "Điểm chuẩn các năm",
                description: "Thống kê điểm chuẩn",
                icon: <BarChart3 className="size-4" />,
              },
              {
                href: "/tuyen-sinh/hoc-phi",
                title: "Học phí & Chi phí",
                description: "Bảng học phí chi tiết",
                icon: <CreditCard className="size-4" />,
              },
              {
                href: "/tuyen-sinh/hoc-bong",
                title: "Học bổng tân sinh viên",
                description: "Chính sách học bổng",
                icon: <Medal className="size-4" />,
              },
            ],
          },
        ],
      },
    },
    {
      trigger: "Đào tạo",
      href: "/dao-tao",
      content: {
        main: {
          icon: <BookOpen className="size-6 text-primary" />,
          title: "Chương trình đào tạo",
          description:
            "Đào tạo đa ngành với chuẩn quốc tế, đáp ứng nhu cầu nguồn nhân lực chất lượng cao.",
          href: "/dao-tao",
        },
        sections: [
          {
            title: "Chương trình",
            items: [
              {
                href: "/dao-tao/chinh-quy",
                title: "Chính quy",
                description: "Đào tạo tập trung",
                icon: <GraduationCap className="size-4" />,
              },
              {
                href: "/dao-tao/lien-thong",
                title: "Liên thông",
                description: "Từ CĐ lên ĐH",
                icon: <ArrowRight className="size-4" />,
              },
              {
                href: "/dao-tao/vua-lam-vua-hoc",
                title: "Vừa làm vừa học",
                description: "Đào tạo không tập trung",
                icon: <Briefcase className="size-4" />,
              },
              {
                href: "/dao-tao/quoc-te",
                title: "Chương trình quốc tế",
                description: "Liên kết nước ngoài",
                icon: <Globe className="size-4" />,
              },
            ],
          },
          {
            title: "Hỗ trợ học tập",
            items: [
              {
                href: "/dao-tao/lich-hoc",
                title: "Lịch học - Lịch thi",
                description: "Thời khóa biểu",
                icon: <CalendarDays className="size-4" />,
              },
              {
                href: "/dao-tao/quy-che",
                title: "Quy chế đào tạo",
                description: "Quy định học tập",
                icon: <ScrollText className="size-4" />,
              },
              {
                href: "/dao-tao/ctdt",
                title: "Khung chương trình",
                description: "CTĐT các ngành",
                icon: <Layers className="size-4" />,
              },
              {
                href: "https://stdportal.hcmute.edu.vn",
                title: "Cổng sinh viên",
                description: "Đăng ký môn học online",
                icon: <ExternalLink className="size-4" />,
                external: true,
              },
            ],
          },
        ],
      },
    },
    {
      trigger: "Nghiên cứu",
      href: "/nghien-cuu",
      content: {
        main: {
          icon: <Microscope className="size-6 text-primary" />,
          title: "Nghiên cứu & Đổi mới",
          description:
            "Hoạt động NCKH, chuyển giao công nghệ và hợp tác với doanh nghiệp.",
          href: "/nghien-cuu",
        },
        sections: [
          {
            title: "Hoạt động NCKH",
            items: [
              {
                href: "/nghien-cuu/de-tai",
                title: "Đề tài nghiên cứu",
                description: "Cấp Nhà nước, Bộ, Trường",
                icon: <FileText className="size-4" />,
              },
              {
                href: "/nghien-cuu/cong-bo",
                title: "Công bố khoa học",
                description: "ISI, Scopus, trong nước",
                icon: <Newspaper className="size-4" />,
              },
              {
                href: "/nghien-cuu/sang-che",
                title: "Sáng chế & Giải pháp",
                description: "Bằng độc quyền sáng chế",
                icon: <Lightbulb className="size-4" />,
              },
            ],
          },
          {
            title: "Chuyển giao",
            items: [
              {
                href: "/nghien-cuu/chuyen-giao",
                title: "Chuyển giao công nghệ",
                description: "Sản phẩm thương mại hóa",
                icon: <Handshake className="size-4" />,
              },
              {
                href: "/nghien-cuu/hop-tac-dn",
                title: "Hợp tác doanh nghiệp",
                description: "R&D với đối tác",
                icon: <Building2 className="size-4" />,
              },
              {
                href: "/nghien-cuu/khoi-nghiep",
                title: "Khởi nghiệp đổi mới",
                description: "Startup, incubator",
                icon: <Sparkles className="size-4" />,
              },
            ],
          },
        ],
      },
    },
    {
      trigger: "Sinh viên",
      href: "/sinh-vien",
      content: {
        main: {
          icon: <Users className="size-6 text-primary" />,
          title: "Đời sống sinh viên",
          description:
            "Dịch vụ hỗ trợ, hoạt động ngoại khóa và cơ hội phát triển toàn diện.",
          href: "/sinh-vien",
        },
        sections: [
          {
            title: "Hỗ trợ & Dịch vụ",
            items: [
              {
                href: "/sinh-vien/hoc-bong",
                title: "Học bổng & Trợ cấp",
                description: "Chính sách hỗ trợ tài chính",
                icon: <Medal className="size-4" />,
              },
              {
                href: "/sinh-vien/ky-tuc-xa",
                title: "Ký túc xá",
                description: "Chỗ ở nội trú",
                icon: <Home className="size-4" />,
              },
              {
                href: "/sinh-vien/y-te",
                title: "Y tế & Bảo hiểm",
                description: "Chăm sóc sức khỏe SV",
                icon: <Stethoscope className="size-4" />,
              },
              {
                href: "/sinh-vien/tu-van-tam-ly",
                title: "Tư vấn tâm lý",
                description: "Hỗ trợ tâm lý học đường",
                icon: <Heart className="size-4" />,
              },
            ],
          },
          {
            title: "Việc làm",
            items: [
              {
                href: "/sinh-vien/viec-lam",
                title: "Cơ hội việc làm",
                description: "Kết nối nhà tuyển dụng",
                icon: <Briefcase className="size-4" />,
              },
              {
                href: "/sinh-vien/thuc-tap",
                title: "Thực tập doanh nghiệp",
                description: "Chương trình internship",
                icon: <Building2 className="size-4" />,
              },
              {
                href: "/sinh-vien/huong-nghiep",
                title: "Hướng nghiệp",
                description: "Tư vấn nghề nghiệp",
                icon: <Target className="size-4" />,
              },
            ],
          },
          {
            title: "Hoạt động",
            items: [
              {
                href: "/sinh-vien/clb",
                title: "Câu lạc bộ",
                description: "50+ CLB hoạt động",
                icon: <Users className="size-4" />,
              },
              {
                href: "/sinh-vien/the-thao",
                title: "Thể dục thể thao",
                description: "Sân bãi, giải đấu",
                icon: <Dumbbell className="size-4" />,
              },
              {
                href: "/sinh-vien/van-nghe",
                title: "Văn nghệ",
                description: "Nghệ thuật, âm nhạc",
                icon: <Music className="size-4" />,
              },
              {
                href: "/sinh-vien/tinh-nguyen",
                title: "Tình nguyện",
                description: "Hoạt động xã hội",
                icon: <HeartHandshake className="size-4" />,
              },
            ],
          },
        ],
      },
    },
    {
      trigger: "Hợp tác",
      href: "/hop-tac",
      content: {
        main: {
          icon: <GlobeLock className="size-6 text-primary" />,
          title: "Hợp tác & Đối ngoại",
          description: "Mở rộng quan hệ với đối tác trong nước và quốc tế.",
          href: "/hop-tac",
        },
        sections: [
          {
            title: "Quốc tế",
            items: [
              {
                href: "/hop-tac/doi-tac-quoc-te",
                title: "Đối tác quốc tế",
                description: "100+ trường đối tác",
                icon: <Globe className="size-4" />,
              },
              {
                href: "/hop-tac/trao-doi-sv",
                title: "Trao đổi sinh viên",
                description: "Exchange programs",
                icon: <Users className="size-4" />,
              },
              {
                href: "/hop-tac/du-hoc",
                title: "Du học",
                description: "Cơ hội du học",
                icon: <GraduationCap className="size-4" />,
              },
            ],
          },
          {
            title: "Doanh nghiệp",
            items: [
              {
                href: "/hop-tac/doanh-nghiep",
                title: "Hợp tác DN",
                description: "Partnership programs",
                icon: <Handshake className="size-4" />,
              },
              {
                href: "/hop-tac/tuyen-dung",
                title: "Tuyển dụng",
                description: "Career fair, recruitment",
                icon: <Briefcase className="size-4" />,
              },
              {
                href: "/hop-tac/tai-tro",
                title: "Tài trợ & Hiến tặng",
                description: "Đóng góp phát triển",
                icon: <Heart className="size-4" />,
              },
            ],
          },
        ],
      },
    },
    {
      trigger: "Tin tức",
      href: "/tin-tuc",
      content: {
        sections: [
          {
            title: "Tin tức",
            items: [
              {
                href: "/tin-tuc",
                title: "Tin mới nhất",
                description: "Cập nhật tin tức",
                icon: <Newspaper className="size-4" />,
              },
              {
                href: "/tin-tuc/su-kien",
                title: "Sự kiện",
                description: "Hội thảo, lễ kỷ niệm",
                icon: <CalendarDays className="size-4" />,
              },
              {
                href: "/tin-tuc/thong-bao",
                title: "Thông báo",
                description: "Thông báo chung",
                icon: <FileText className="size-4" />,
              },
            ],
          },
          {
            title: "Khác",
            items: [
              {
                href: "/tin-tuc/tuyen-dung",
                title: "Tuyển dụng",
                description: "Việc làm tại HCMUTE",
                icon: <Users className="size-4" />,
              },
              {
                href: "/tin-tuc/bao-chi",
                title: "Báo chí viết về HCMUTE",
                description: "Media coverage",
                icon: <Camera className="size-4" />,
              },
              {
                href: "/cuu-sinh-vien",
                title: "Cựu sinh viên",
                description: "Alumni network",
                icon: <HeartHandshake className="size-4" />,
              },
            ],
          },
        ],
      },
    },
  ] as NavItem[],
};

export type SiteConfig = typeof siteConfig;
