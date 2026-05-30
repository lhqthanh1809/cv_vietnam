import type { ContactInfo, WorkExperience, Education, AdditionalInfo, Project, SectionLabels } from "@/types/cv"

export const contactInfo: ContactInfo = {
  name: "Lê Hoàng Quốc Thanh",
  address: "04 Cầu Ao 5, Diên Điền, Khánh Hòa",
  phone: "0935826194",
  email: "lhqthanh1809@gmail.com",
  github: "https://github.com/lhqthanh1809",
}

export const summary = `Tốt nghiệp chuyên ngành Kỹ thuật Phần mềm và có kinh nghiệm làm việc thực tế trong môi trường doanh nghiệp. Bên cạnh kỹ năng phát triển phần mềm, đã có cơ hội tham gia triển khai hệ thống, hỗ trợ người dùng. Có kiến thức nền tảng về mạng máy tính, hệ điều hành và hạ tầng CNTT. Hiện mong muốn phát triển sự nghiệp theo hướng IT Officer, từng bước nâng cao chuyên môn về vận hành hệ thống, hỗ trợ kỹ thuật và quản trị hạ tầng công nghệ thông tin.`

export const workExperience = [
{
  company: "CÔNG TY TNHH TỰ ĐỘNG HÓA MENT",
  period: "09/2025 - 05/2026",
  positions: [
    {
    title: "Lập trình viên Full-stack",
    period: "09/2025 - 05/2026",
    responsibilities: [
      "Phân tích yêu cầu nghiệp vụ từ khách hàng trong lĩnh vực sản xuất và đề xuất giải pháp phần mềm phù hợp",
      "Phát triển và bảo trì các ứng dụng hỗ trợ hoạt động sản xuất, góp phần tối ưu hóa quy trình vận hành",
      "Thiết kế và xây dựng các báo cáo quản lý, hỗ trợ giám sát hoạt động và ra quyết định",
      "Tham gia triển khai hệ thống phần mềm, hướng dẫn người dùng và hỗ trợ vận hành sau triển khai",
      "Tiếp nhận, phân tích và xử lý các vấn đề phát sinh trong quá trình sử dụng phần mềm, đồng thời thực hiện cải tiến theo nhu cầu thực tế của khách hàng"
    ]
  }
  ]
},
{
  company: "CÔNG TY TNHH CÔNG NGHỆ VÀ TRUYỀN THÔNG CAPLIGO",
  period: "11/2023 - 01/2025",
  positions: [
    {
    title: "Lập trình viên Backend",
    period: "10/2024 - 01/2025",
    responsibilities: [
      "Tham gia bảo trì và phát triển hệ thống backend cho dự án phần mềm thương mại quy mô lớn sử dụng Laravel",
      "Xây dựng tính năng mới và tối ưu các chức năng hiện có nhằm nâng cao hiệu năng và khả năng mở rộng của hệ thống",
      "Phối hợp với các thành viên trong nhóm để phân tích yêu cầu và triển khai giải pháp phần mềm phù hợp"
    ]
  },
  {
    title: "Cộng tác viên phát triển phần mềm",
    period: "03/2024 - 09/2024",
    responsibilities: [
      "Thu thập và phân tích dữ liệu phục vụ cho quá trình phát triển dự án",
      "Tham gia phát triển các dự án phần mềm quy mô nhỏ và vừa",
      "Hỗ trợ quản lý tiến độ công việc, đảm bảo chất lượng và thời gian bàn giao sản phẩm",
      "Thiết kế giao diện người dùng với trọng tâm là tính thân thiện và trải nghiệm sử dụng"
    ]
    },
    {
      title: "Thực tập sinh phát triển phần mềm",
      period: "11/2023 - 02/2024",
      responsibilities: [
        "Thực hiện sửa lỗi và tối ưu mã nguồn nhằm nâng cao độ ổn định và hiệu suất hệ thống",
        "Hỗ trợ phát triển và bảo trì các chức năng sử dụng WordPress và PHP",
        "Tham gia kiểm thử và xử lý các vấn đề kỹ thuật trong quá trình phát triển phần mềm"
      ]
    }
  ]
  }
];


export const education: Education = {
  institution: "TRƯỜNG ĐẠI HỌC NHA TRANG",
  period: "10/2021 - 06/2025",
  major: "Chuyên ngành Kỹ thuật phần mềm",
  gpa: "Duy trì kết quả học tập ổn định với GPA 3.02",
}

export const personalProjects: Project[] = [
  {
    name: "Ứng dụng Chat thời gian thực",
    technologies: "Next.js, Laravel, MySQL, Pusher, Tailwind CSS",
    role: "Lập trình viên Full-stack",
    description:
      "Một ứng dụng chat trên nền tảng web được phát triển hoàn toàn bởi bản thân. Dự án bao gồm frontend sử dụng React với Next.js và backend API sử dụng Laravel. Hệ thống cung cấp các chức năng nhắn tin thời gian thực, xác thực người dùng, quản lý hồ sơ cá nhân và lưu trữ lịch sử tin nhắn, giúp người dùng giao tiếp liền mạch.",
    keyImprovements: [
      "Thiết kế tổng thể kiến trúc hệ thống và cơ sở dữ liệu từ đầu.",
      "Phát triển backend RESTful API bảo mật bằng Laravel, triển khai xác thực JWT và phân quyền theo vai trò.",
      "Xây dựng giao diện frontend bằng Next.js và React, bao gồm giao diện chat thời gian thực, đăng nhập và quản lý hồ sơ cá nhân.",
      "Tích hợp frontend với backend API, đảm bảo luồng dữ liệu ổn định và xử lý lỗi hiệu quả.",
      "Triển khai chức năng nhắn tin thời gian thực bằng Pusher hoặc các công nghệ tương tự để đảm bảo giao tiếp tức thời.",
      "Quản lý cấu hình môi trường an toàn nhằm tránh rò rỉ dữ liệu nhạy cảm.",
      "Tự xây dựng 100% mã nguồn bao gồm frontend, backend và tích hợp API."
    ],
    sourceLinks: [
      {
        label: "Frontend (Next.js)",
        url: "https://github.com/ThanhThn/chat_app-font",
      },
      {
        label: "Backend (Laravel)",
        url: "https://github.com/ThanhThn/chat_app-back",
      },
    ],
  },
  {
    name: "Ứng dụng quản lý nhà trọ sinh viên trên di động",
    technologies: "React Native, Laravel, PostgreSQL, Redis, Expo, JWT",
    role: "Lập trình viên Full-stack (Dự án cá nhân)",
    description:
      "Một hệ thống quản lý nhà trọ sinh viên trên nền tảng di động được phát triển hoàn toàn bởi bản thân. Dự án bao gồm ứng dụng cho khách thuê, ứng dụng quản trị dành cho chủ trọ và hệ thống backend API. Hệ thống hỗ trợ số hóa quy trình quản lý thuê trọ, thanh toán, phản hồi và giao tiếp thời gian thực giữa khách thuê và chủ trọ.",
    keyImprovements: [
      "Thiết kế kiến trúc hệ thống và cơ sở dữ liệu quan hệ từ đầu.",
      "Phát triển RESTful API bằng Laravel với xác thực JWT và phân quyền theo vai trò.",
      "Xây dựng ứng dụng dành cho khách thuê: tìm phòng, theo dõi hợp đồng, thanh toán qua ví nội bộ, gửi phản hồi và nhắn tin thời gian thực.",
      "Xây dựng ứng dụng dành cho chủ trọ/quản trị: quản lý phòng, dịch vụ, thiết bị, hóa đơn, hợp đồng, phản hồi khách thuê và thống kê doanh thu.",
      "Tích hợp và tối ưu giao tiếp frontend-backend thông qua API bảo mật.",
      "Tự xây dựng 100% mã nguồn bao gồm frontend, backend và tích hợp API."
    ],
    sourceLinks: [
      {
        label: "Ứng dụng Mobile (React Native)",
        url: "https://github.com/ThanhThn/DATN_font",
      },
      {
        label: "Backend API (Laravel)",
        url: "https://github.com/ThanhThn/DoAnTotNghiep",
      },
      {
        label: "Ứng dụng Admin (React Native)",
        url: "https://github.com/ThanhThn/DATN_font_admin",
      },
    ],
  },
]

export const additionalInfo: AdditionalInfo = {
  programmingLanguages:
    "Thành thạo PHP, JavaScript. Có kiến thức và khả năng làm việc với C++, SQL, Java, Python và các công cụ liên quan khác.",
  frameworks:
    "Có kinh nghiệm với Laravel (Eloquent, Artisan, Queue, Cronjob, Middleware), Tailwind và WordPress. Có kiến thức cơ bản về Next.js và React.js.",
  networking:
    "Có hiểu biết cơ bản về mạng máy tính bao gồm địa chỉ IP, chia subnet, VLAN. Thành thạo bấm dây mạng RJ45, dò dây mạng và thiết lập mạng cơ bản.",
  languages: "Tiếng Việt, Tiếng Anh.",
  certifications:
    "Chứng nhận tham gia cuộc thi MOSWCNTU2023 cấp trường.",
  awards:
    "Giải Khuyến khích cuộc thi Olympic Tin học cấp trường năm 2023.",
}

export const sectionLabels: SectionLabels = {
  summary: "TỔNG QUAN",
  workExperience: "KINH NGHIỆM LÀM VIỆC",
  education: "HỌC VẤN",
  personalProjects: "DỰ ÁN CÁ NHÂN",
  additionalInfo: "THÔNG TIN BỔ SUNG",
  technologies: "Công nghệ:",
  description: "Mô tả:",
  keyImprovements: "Đóng góp chính:",
  programmingLanguages: "Ngôn ngữ lập trình:",
  frameworks: "Framework, Thư viện và CMS:",
  networking: "Mạng máy tính:",
  languages: "Ngoại ngữ:",
  certifications: "Chứng chỉ:",
  awards: "Giải thưởng/Hoạt động:",
}