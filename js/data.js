/**
 * PORTFOLIO & CV DATA CONFIGURATION
 * ---------------------------------
 * Updated with SUOS THEANSEA's initial details.
 * Remaining [Placeholder] values can be filled in anytime.
 */
window.PORTFOLIO_DATA = {
  meta: {
    pageTitle: "SUOS THEANSEA | IT Supporter"
  },

  hero: {
    name: "SUOS THEANSEA",
    khmerName: "សួស ធៀនសៀ",
    monogram: "ST",
    brandSubtitle: "IT Supporter · AEU",
    role: "IT Supporter · Network Maintenance",
    tagline: "Software Installation · Tech Support · Network & Web Systems",
    bio: "Hello! I’m an IT Supporter at the General Department of National Treasury. I specialize in software installation and providing tech support. I’m passionate about technology, web development, and cybersecurity.",
    bioHighlight: "General Department of National Treasury",
    highlights: [
      { iconClass: "fas fa-briefcase", label: "GDNT", detail: "IT Supporter" },
      { iconClass: "fas fa-graduation-cap", label: "AEU", detail: "Computer Science" },
      { iconClass: "fas fa-location-dot", label: "Phnom Penh", detail: "Cambodia" }
    ],
    // Transparent portrait cutout for the split emerald hero; falls back to profileImage if missing.
    profileCutout: "assets/profile-cutout.png",
    profileImage: "assets/profile.jpg",
    backgroundImage: "assets/background.jpg",
    primaryActions: [
      {
        label: "View My Portfolio",
        iconClass: "fas fa-briefcase",
        href: "#cv",
        external: false
      },
      {
        label: "Download CV",
        iconClass: "fas fa-file-arrow-down",
        href: "#placeholder-cv-link",
        external: true
      },
      {
        label: "Contact Me",
        iconClass: "fas fa-envelope",
        href: "#contact",
        external: false
      }
    ],
    socialLinks: [
      {
        label: "Certificate",
        iconClass: "fas fa-award",
        href: "#certifications",
        external: false,
        featured: true
      },
      {
        label: "Facebook Page",
        iconClass: "fab fa-facebook",
        href: "https://www.facebook.com/share/1KijxLFyyA/?mibextid=wwXIfr",
        external: true
      },
      {
        label: "Facebook",
        iconClass: "fab fa-facebook-f",
        href: "https://www.facebook.com/share/1Fbi41GJUE/?mibextid=wwXIfr",
        external: true
      },
      {
        label: "TikTok",
        iconClass: "fab fa-tiktok",
        href: "https://www.tiktok.com/@theansea10?_r=1&_t=ZS-9CQbjT4MCkH",
        external: true
      },
      {
        label: "YouTube",
        iconClass: "fab fa-youtube",
        href: "https://www.youtube.com/@SuosTheansea",
        external: true
      },
      {
        label: "Telegram",
        iconClass: "fab fa-telegram-plane",
        href: "https://t.me/Suos_Theansea",
        external: true
      },
      {
        label: "LinkedIn",
        iconClass: "fab fa-linkedin-in",
        href: "#placeholder-linkedin",
        external: true
      }
    ]
  },

  cvSections: [
    {
      id: "profile",
      type: "paragraph",
      title: "Profile",
      text: "[Placeholder Profile Summary: Describe your educational background, years of experience, core strengths, and languages spoken.]"
    },
    {
      id: "objective",
      type: "paragraph",
      title: "Career Objective",
      text: "To apply the IT knowledge and skills gained during my university studies to real-world challenges. I strive to gain hands-on experience, strengthen my technical abilities, and contribute to solving organizational IT problems. Additionally, I aim to grow professionally while earning an income to support my everyday life."
    },
    {
      id: "experience",
      type: "details",
      detailClass: "work-details",
      title: "Work Experience",
      items: [
        {
          heading: "[Job Title 1 – Organization Name]",
          meta: "[Start Date – Present | City, Country]",
          bullets: [
            "[Responsibility or achievement placeholder #1]",
            "[Responsibility or achievement placeholder #2]",
            "[Responsibility or achievement placeholder #3]"
          ]
        },
        {
          heading: "[Role / Activity 2 – Event or Organization]",
          meta: "[Date | Location]",
          bullets: [
            "[Key contribution or task placeholder #1]",
            "[Key contribution or task placeholder #2]"
          ]
        }
      ]
    },
    {
      id: "education",
      type: "details",
      detailClass: "education-details",
      title: "Education",
      items: [
        {
          heading: "Bachelor's Degree in Computer Science (In Progress)",
          meta: "Asia Euro University (AEU) - Since 2025",
          bullets: []
        },
        {
          heading: "High School Diploma",
          meta: "Kandal Province, Cambodia - Completed in 2025",
          bullets: []
        }
      ]
    },
    {
      id: "certifications",
      type: "certifications",
      title: "Certifications",
      items: [
        {
          name: "[Certification Title]",
          issuer: "[Issuing Organization]",
          description: "[Short description of the skills covered by this certification.]",
          linkLabel: "View Certificate",
          linkUrl: "#placeholder-certificate-url"
        }
      ]
    },
    {
      id: "tech-skills",
      type: "list",
      title: "Technical Skills",
      items: [
        "Windows Installation & Software Setup",
        "Hardware Diagnostics & Repair",
        "Printer Setup & Problem Solving",
        "Microsoft Office (Word, Excel, PowerPoint)",
        "Adobe Photoshop (Basic to Intermediate Design)",
        "IT Support & Help Desk Assistance",
        "Basic Command Line (CMD) Usage",
        "Basic Router Configuration"
      ]
    },
    {
      id: "soft-skills",
      type: "list",
      title: "Soft Skills",
      items: [
        "Problem Solving",
        "Team Collaboration",
        "Communication",
        "Time Management",
        "Willingness to Learn New Technologies"
      ]
    },
    {
      id: "interests",
      type: "list",
      title: "Interests",
      items: [
        "Graphic design and visual editing with Adobe Photoshop",
        "Exploring new IT tools, hardware, and AI productivity apps",
        "Troubleshooting computer issues and helping others with tech",
        "Following tech news, tutorials, and industry updates"
      ]
    },
    {
      id: "languages",
      type: "languages",
      title: "Languages",
      items: [
        {
          name: "KHMER",
          levelText: "Native",
          percent: 100
        },
        {
          name: "ENGLISH",
          levelText: "Intermediate",
          percent: 60
        }
      ]
    }
  ],

  contact: {
    title: "Get In Touch",
    links: [
      {
        label: "Call: 098387791",
        iconClass: "fas fa-phone",
        href: "tel:098387791",
        external: false
      },
      {
        label: "Mail: suostheansea@gmail.com",
        iconClass: "fas fa-envelope",
        href: "mailto:suostheansea@gmail.com",
        external: false
      },
      {
        label: "Telegram: @Suos_Theansea",
        iconClass: "fab fa-telegram-plane",
        href: "https://t.me/Suos_Theansea",
        external: true
      }
    ],
    location: "Location: No.283G, Street N/A, Toul Thanan, Sangkat Toul Sangke 2, Khan Russeykeo, Phnom Penh, Cambodia"
  },

  footer: {
    text: "© 2025 SUOS THEANSEA | General Department of National Treasury"
  }
};
