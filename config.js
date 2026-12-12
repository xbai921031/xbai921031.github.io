/* Configurations */
window.siteConfig = {
    /* Personal info */
    personalInfo: {
        name: "Baymin丶",
        title: "Embedded Software Engineer",
        email: "573793689@qq.com",
        location: "Shenzhen, China",
        avatar: "assets/images/avatar.jpg"
    },

    /* Social media links */
    socialLinks: [
        { name: "GitHub", icon: "fab fa-github", url: "https://github.com/xbai921031" },
        { name: "YouTube", icon: "fab fa-youtube", url: "https://www.youtube.com/@xbai1031" },
        { name: "Bilibili", icon: "fab fa-bilibili", url: "https://space.bilibili.com/335383519" }
    ],

    /* About */
    about: {
        paragraphs: [
            "Automotive software engineer by day, diving into AI theory by night. Ravenclaw with a 🐈."
        ],
        expertise: [
            {
                icon: "fas fa-microchip",
                color: "var(--accent-blue)",
                title: "Embedded Systems",
                description: "Embedded software development in automotive industry"
            },
            {
                icon: "fas fa-brain",
                color: "var(--accent-purple)",
                title: "Edge AI",
                description: "Running inference on microcontrollers"
            }
        ]
    },

    /* Projects */
    projects: [
        {
            id: 1,
            title: "wizarding-desk",
            category: "embedded",
            description: "A Harry Potter-style desk assistant on ESP32-S3: an AI agent you can chat with over IM, coming alive on a small LCD.",
            technologies: ["C", "FreeRTOS", "ESP32-S3", "u8g2"],
            link: "https://github.com/xbai921031/wizarding-desk",
            featured: true
        }
    ],

    /* Footer */
    footer: {
        copyright: "© 2026 Baymin丶. All rights reserved."
    }
};