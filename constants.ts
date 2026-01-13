
import { Translation, NavItem } from './types';

export const NAV_ITEMS: NavItem[] = [
  { id: 'about', label: { en: 'About', vi: 'Giới thiệu' } },
  { id: 'experience', label: { en: 'Experience', vi: 'Kinh nghiệm' } },
  { id: 'projects', label: { en: 'Projects', vi: 'Dự án' } },
];

export const CONTENT: Translation = {
  hero: {
    name: {
      en: "Steven Nguyen",
      vi: "Thọ Nguyễn"
    },
    title: {
      en: "Full-stack Developer & WordPress Specialist",
      vi: "Chuyên gia WordPress & Lập trình viên Full-stack"
    },
    slogan: {
      en: "Building high-quality web experiences with a focus on clean code and performance.",
      vi: "Xây dựng trải nghiệm web chất lượng cao với sự tập trung vào mã sạch và hiệu suất."
    },
    avatar: "https://res.cloudinary.com/dlwpm8ivh/image/upload/v1768307326/474164566_2061290304324154_3411299684634645498_n_1_adpwmp.png"
  },
  about: {
    title: "About",
    content: [
      "I'm Steven (Thọ), a web developer dedicated to creating intuitive and efficient digital solutions. My expertise lies in bridging the gap between sophisticated WordPress development and modern full-stack architectures.",
      "With a strong background in WordPress and ACF, I specialize in building flexible, client-friendly content management systems. My current focus is expanding these capabilities into headless environments and high-performance React applications.",
      "I believe in minimalism—not just in design, but in code. Simple, readable, and well-architected solutions are the foundation of every project I take on."
    ],
    techStack: ["JavaScript", "TypeScript", "React", "Next.js", "PHP", "WordPress & ACF", "Tailwind CSS", "Node.js", "Docker", "Nginx", "Linux Administration", "CI/CD", "DevOps"]
  },
  experience: {
    title: "Experience",
    items: [
      {
        company: "Tekup JSC",
        role: { en: "WordPress Engineer / DevOps Engineer", vi: "Wordpress Engineer / Devops Engineer" },
        period: "2025 — PRESENT",
        tech: ["WordPress", "DevOps", "Nginx", "Linux", "CI/CD", "Docker"],
        description: {
          en: [
            "Serving as Technical Leader for WordPress projects catering to European clients.",
            "Maintaining and troubleshooting complex infrastructure and server-level issues.",
            "Deploying production environments for diverse global clients.",
            "Designing and building comprehensive DevOps and infrastructure automation systems."
          ],
          vi: [
            "Technical leader cho các dự án WordPress dành cho khách hàng Châu Âu.",
            "Bảo trì và xử lý các lỗi liên quan đến hạ tầng và hệ thống server.",
            "Triển khai môi trường production cho các khách hàng.",
            "Thiết kế hệ thống hạ tầng DevOps và xây dựng hạ tầng tự động hóa."
          ]
        }
      },
      {
        company: "Rizerssoft.ltd",
        role: { en: "Fullstack Developer / Project Manager", vi: "Fullstack Developer / Project Manager" },
        period: "2023 — 2025",
        tech: ["React", "Node.js", "PHP", "Server Admin", "Automation"],
        description: {
          en: [
            "Led developer teams to successful completion of complex client projects.",
            "Managed, maintained, and resolved system-critical server issues.",
            "Developed custom automation modules to streamline software development workflows."
          ],
          vi: [
            "Dẫn dắt đội ngũ lập trình viên hoàn thành các dự án cho khách hàng doanh nghiệp.",
            "Bảo trì và xử lý các lỗi liên quan đến hệ thống server.",
            "Xây dựng các module tự động hóa cho quy trình phát triển phần mềm."
          ]
        }
      }
    ]
  },
  projects: {
    title: "Projects",
    items: [
      {
        id: "leparcours-ckl",
        title: "LeParcoursCKL – Health Coaching",
        isComingSoon: true,
        description: {
          en: "Personalized weight loss platform with dynamic journey generation and coach-client workflows.",
          vi: "Nền tảng health-tech dành cho huấn luyện giảm cân với thuật toán khởi tạo lộ trình và quy trình phê duyệt."
        },
        tech: ["WordPress", "ACF Pro", "Stripe API", "PHP"],
        image: "https://res.cloudinary.com/dlwpm8ivh/image/upload/v1767623998/ckl_mnar77.jpg",
        gallery: [
          "https://res.cloudinary.com/dlwpm8ivh/image/upload/v1767623998/ckl1_gmggyk.jpg",
          "https://res.cloudinary.com/dlwpm8ivh/image/upload/v1767623998/ckl2_i49kxh.jpg",
          "https://res.cloudinary.com/dlwpm8ivh/image/upload/v1767623998/ckl3_qm2p1u.jpg"
        ],
        details: {
          overview: {
            en: "LeParcoursCKL is a highly personalized weight loss journey management application. It combines smart algorithms with in-depth consultation from coaches, managing the entire customer lifecycle from biometric input to daily tracking and payments.",
            vi: "LeParcoursCKL là một ứng dụng quản lý hành trình giảm cân cá nhân hóa cao. Hệ thống kết hợp giữa thuật toán thông minh và tư vấn chuyên sâu, quản lý toàn bộ vòng đời khách hàng từ nhập liệu chỉ số đến theo dõi lộ trình và thanh toán."
          },
          features: {
            en: [
              "Dynamic Journey Generation algorithm based on health indices.",
              "Coach Approval Workflow for personalized plan verification.",
              "Secure global payments via Stripe integration.",
              "Dedicated Client & Coach Portals for progress tracking."
            ],
            vi: [
              "Thuật toán khởi tạo hành trình (Dynamic Journey Generation) dựa trên chỉ số sức khỏe.",
              "Hệ thống duyệt quy trình (Coach Approval Workflow) giữa Người dùng và Coach.",
              "Tích hợp thanh toán quốc tế Stripe an toàn.",
              "Dashboard phân quyền (Client & Coach Portal) để quản lý lộ trình và bài tập."
            ]
          },
          technicalSolutions: {
            en: [
              "Developed custom PHP business logic modules instead of standard plugins.",
              "Implemented strict health data security protocols.",
              "Optimized UX with multi-step onboarding flows."
            ],
            vi: [
              "Xử lý Logic nghiệp vụ trên WordPress thông qua các module PHP tùy chỉnh.",
              "Bảo mật dữ liệu sức khỏe người dùng nghiêm ngặt.",
              "Tối ưu hóa UX với quy trình Multi-step Onboarding."
            ]
          },
          results: {
            en: [
              "Transformed traditional CMS into a full Health-tech service platform.",
              "Systematized coach workflows for higher efficiency.",
              "Created a closed business model: Lead -> Plan -> Pay -> Service."
            ],
            vi: [
              "Chuyển đổi CMS truyền thống thành nền tảng Health-tech hoàn chỉnh.",
              "Hệ thống hóa quy trình làm việc của Coach, tăng hiệu suất quản lý.",
              "Tạo mô hình kinh doanh khép kín trực tiếp trên website."
            ]
          }
        }
      },
      {
        id: "fw-group",
        title: "FW Group – F&B Management",
        description: {
          en: "Multi-brand F&B ecosystem management platform with real-time promotions and mobile integration.",
          vi: "Nền tảng quản lý hệ sinh thái F&B đa thương hiệu với mô-đun khuyến mãi và tích hợp App di động."
        },
        tech: ["Next.js", "Payload CMS", "PostgreSQL", "Tailwind"],
        image: "https://res.cloudinary.com/dlwpm8ivh/image/upload/v1767624028/fwgroup_reotl6.jpg",
        gallery: [
          "https://res.cloudinary.com/dlwpm8ivh/image/upload/v1767624028/fwgroup1_scwpen.jpg",
          "https://res.cloudinary.com/dlwpm8ivh/image/upload/v1767624027/fwgroup2_qfwz7c.jpg",
          "https://res.cloudinary.com/dlwpm8ivh/image/upload/v1767624028/fwgroup3_e5gnj5.jpg",
          "https://res.cloudinary.com/dlwpm8ivh/image/upload/v1767624029/fwgroup4_jrvwoq.jpg",
          "https://res.cloudinary.com/dlwpm8ivh/image/upload/v1767624029/fwgroup5_fcs0px.jpg"
        ],
        demoUrl: "https://fwgroup.vn/",
        details: {
          overview: {
            en: "A central management and promotion platform for FW Group, connecting customers with various restaurant chains like Tokyo Grill, Oc Beo, etc. It provides real-time promotions and digital membership integration.",
            vi: "Nền tảng quản lý và quảng bá trung tâm cho FW Group, kết nối khách hàng với các chuỗi nhà hàng (Tokyo Grill, Ốc Béo...). Cung cấp thông tin khuyến mãi thời gian thực và tích hợp thành viên số."
          },
          features: {
            en: [
              "Multi-brand System managed through Payload CMS.",
              "Dynamic Promotions & News module for marketing campaigns.",
              "O2O (Online-to-Offline) Mobile App integration via QR codes.",
              "Comprehensive Membership Policy system."
            ],
            vi: [
              "Hệ thống quản lý đa thương hiệu (Multi-brand System) qua Payload CMS.",
              "Mô-đun Khuyến mãi & Tin tức động linh hoạt.",
              "Tích hợp hệ sinh thái App (Mobile Integration) hỗ trợ chiến lược O2O.",
              "Hệ thống thành viên & Chính sách minh bạch."
            ]
          },
          technicalSolutions: {
            en: [
              "Built complex relational data structures in PostgreSQL.",
              "Achieved high performance and SEO for multiple sub-brands using Next.js.",
              "Integrated secure contact and Lead Gen systems."
            ],
            vi: [
              "Xây dựng cấu trúc dữ liệu quan hệ phức tạp trên PostgreSQL.",
              "Tối ưu tốc độ và SEO vượt trội nhờ Next.js.",
              "Hệ thống liên hệ & Lead Gen tích hợp an toàn."
            ]
          },
          results: {
            en: [
              "Primary marketing tool driving bookings across all brands.",
              "User-friendly Admin Dashboard allowing daily updates in minutes.",
              "Seamless customer journey from online discovery to physical restaurant."
            ],
            vi: [
              "Website trở thành công cụ marketing chủ lực cho toàn hệ thống.",
              "Dashboard Admin thân thiện, cập nhật khuyến mãi chỉ trong vài phút.",
              "Trải nghiệm khách hàng liền mạch từ online đến tại chỗ."
            ]
          }
        }
      },
      {
        id: "pension-hohenau",
        title: "Pension Hohenau – Hospitality",
        description: {
          en: "Modern hospitality platform for a 300-year-old Austrian guest house.",
          vi: "Nền tảng du lịch hiện đại cho nhà khách 300 năm tuổi tại Áo."
        },
        tech: ["Next.js", "Payload CMS", "PostgreSQL"],
        image: "https://res.cloudinary.com/dlwpm8ivh/image/upload/v1767624088/pension_yjgk4k.jpg",
        gallery: [
          "https://res.cloudinary.com/dlwpm8ivh/image/upload/v1767624087/pension1_mypwj6.jpg",
          "https://res.cloudinary.com/dlwpm8ivh/image/upload/v1767624092/pension2_mzpxcg.jpg",
          "https://res.cloudinary.com/dlwpm8ivh/image/upload/v1767624089/pension3_ofndzl.jpg",
          "https://res.cloudinary.com/dlwpm8ivh/image/upload/v1767624090/pension4_nic8ih.jpg",
          "https://res.cloudinary.com/dlwpm8ivh/image/upload/v1767624091/pension5_fgdp0j.jpg"
        ],
        demoUrl: "https://pension-hohenau.at/",
        details: {
          overview: {
            en: "Pension Hohenau is a luxury guest house located in the Austrian Alps with over 300 years of history. The project required a modern digital identity that honors its heritage while providing a high-performance booking experience for international travelers.",
            vi: "Pension Hohenau là một nhà khách cao cấp tọa lạc tại vùng núi Alps (Áo) với lịch sử hơn 300 năm. Dự án yêu cầu một bản sắc kỹ thuật số hiện đại, tôn vinh các giá trị di sản trong khi vẫn cung cấp trải nghiệm đặt phòng hiệu suất cao cho khách du lịch quốc tế."
          },
          features: {
            en: [
              "Multi-language support for German, English, and French travelers.",
              "Direct Room Inquiry system integrated with local management.",
              "Dynamic Area Guide showcasing seasonal alpine activities.",
              "High-resolution image galleries optimized for mobile devices."
            ],
            vi: [
              "Hỗ trợ đa ngôn ngữ cho khách du lịch Đức, Anh và Pháp.",
              "Hệ thống yêu cầu đặt phòng (Room Inquiry) trực tiếp tích hợp quản lý nội bộ.",
              "Hướng dẫn khu vực (Area Guide) động hiển thị các hoạt động theo mùa tại Alps.",
              "Thư viện hình ảnh độ phân giải cao được tối ưu hóa cho thiết bị di động."
            ]
          },
          technicalSolutions: {
            en: [
              "Headless architecture using Payload CMS for lightning-fast content updates.",
              "Next.js Static Site Generation (SSG) for superior SEO and performance.",
              "Custom CSS grid layouts to create a magazine-style visual aesthetic."
            ],
            vi: [
              "Kiến trúc Headless sử dụng Payload CMS để cập nhật nội dung cực nhanh.",
              "Sử dụng Next.js SSG để tối ưu SEO vượt trội và hiệu suất tải trang.",
              "Layout CSS Grid tùy chỉnh tạo nên thẩm mỹ thị giác kiểu tạp chí (magazine-style)."
            ]
          },
          results: {
            en: [
              "Achieved Lighthouse performance scores of 95+ across all metrics.",
              "Significantly increased organic search traffic within the European tourism market.",
              "Reduced reliance on third-party booking platforms by boosting direct inquiries."
            ],
            vi: [
              "Đạt điểm hiệu suất Lighthouse trên 95 cho tất cả các chỉ số.",
              "Tăng đáng kể lượng truy cập tìm kiếm tự nhiên trong thị trường du lịch Châu Âu.",
              "Giảm sự phụ thuộc vào các nền tảng đặt phòng bên thứ ba bằng cách tăng lượt yêu cầu trực tiếp."
            ]
          }
        }
      },
      {
        id: "befi-conseils",
        title: "Befi Conseils – Consulting",
        description: {
          en: "Corporate consulting and audit website for a French firm.",
          vi: "Website tư vấn và kiểm toán chuyên nghiệp cho công ty tại Pháp."
        },
        tech: ["WordPress", "PHP", "ACF Pro"],
        image: "https://res.cloudinary.com/dlwpm8ivh/image/upload/v1767624058/befi_anep8y.jpg",
        gallery: [
          "https://res.cloudinary.com/dlwpm8ivh/image/upload/v1767624060/befi1_bxinol.jpg",
          "https://res.cloudinary.com/dlwpm8ivh/image/upload/v1767624059/befi2_ylzkho.jpg",
          "https://res.cloudinary.com/dlwpm8ivh/image/upload/v1767624060/befi3_gsp3w6.jpg",
          "https://res.cloudinary.com/dlwpm8ivh/image/upload/v1767624061/befi4_lpxyiy.jpg",
          "https://res.cloudinary.com/dlwpm8ivh/image/upload/v1767624062/befi5_gutqb2.jpg",
          "https://res.cloudinary.com/dlwpm8ivh/image/upload/v1767624062/befi6_ijjehr.jpg"
        ],
        demoUrl: "https://www.beficonseils.com/",
        details: {
          overview: {
            en: "Befi Conseils is a specialized French firm providing audit and management consulting services. The goal was to build a clean, authoritative web presence that facilitates document sharing and client communication while adhering to professional industry standards.",
            vi: "Befi Conseils là một công ty chuyên biệt tại Pháp cung cấp dịch vụ kiểm toán và tư vấn quản lý. Mục tiêu là xây dựng một trang web uy tín, tinh tế, hỗ trợ chia sẻ tài liệu và giao tiếp với khách hàng trong khi vẫn tuân thủ các tiêu chuẩn chuyên môn của ngành."
          },
          features: {
            en: [
              "Structured service catalog with dedicated modules for different audit sectors.",
              "Secure document request system for client onboarding.",
              "Professional resource blog and regulatory news updates.",
              "Custom team management module with expert profiles."
            ],
            vi: [
              "Danh mục dịch vụ có cấu trúc với các module riêng biệt cho các lĩnh vực kiểm toán.",
              "Hệ thống yêu cầu tài liệu an toàn cho quy trình tiếp nhận khách hàng.",
              "Blog tài liệu chuyên môn và cập nhật tin tức pháp lý.",
              "Module quản lý đội ngũ chuyên gia tùy chỉnh."
            ]
          },
          technicalSolutions: {
            en: [
              "Built a 100% custom WordPress theme without bloated pre-built builders.",
              "Leveraged ACF Pro to create a highly flexible block-based editing experience for the staff.",
              "Implemented strict caching and security headers for enterprise-grade protection."
            ],
            vi: [
              "Xây dựng Theme WordPress tùy chỉnh 100% không sử dụng các trình Builder cồng kềnh.",
              "Tận dụng ACF Pro để tạo trải nghiệm chỉnh sửa linh hoạt dựa trên block cho nhân viên.",
              "Triển khai bộ nhớ đệm nghiêm ngặt và các header bảo mật cấp doanh nghiệp."
            ]
          },
          results: {
            en: [
              "Modernized the brand's image to reflect their high-end consulting status.",
              "Automated client information requests, saving the team hours of administrative work.",
              "Achieved exceptional stability and zero-downtime performance on global servers."
            ],
            vi: [
              "Hiện đại hóa hình ảnh thương hiệu để phản ánh vị thế tư vấn cao cấp.",
              "Tự động hóa các yêu cầu thông tin khách hàng, tiết kiệm nhiều giờ làm việc hành chính.",
              "Đạt được sự ổn định tuyệt đối và hiệu suất không gián đoạn trên các máy chủ toàn cầu."
            ]
          }
        }
      }
    ]
  },
  aiAssistant: {
    title: "Steven's Assistant",
    placeholder: "Ask about Steven's background...",
    intro: "Hello! I'm an AI assistant here to tell you more about Steven (Thọ) Nguyen. How can I assist you?"
  }
};
