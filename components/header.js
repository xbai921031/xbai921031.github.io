/* Header */
class HeaderComponent {
    constructor(config) {
        this.config = config;
    }

    render() {
        const { personalInfo, socialLinks, about } = this.config;

        const avatarPath = personalInfo.avatar || '';
        const hasAvatar = avatarPath.trim() !== '';
        
        return `
            <header class="section">
                <div class="hero">
                    <!-- Identity -->
                    <div class="hero-identity panel">
                        <div class="avatar" style="
                            width: 160px;
                            height: 160px;
                            border-radius: 50%;
                            display: flex;
                            align-items: center;
                            justify-content: center;
                            position: relative;
                            overflow: hidden;
                            border: 2px solid rgba(255, 255, 255, 0.1);
                        ">
                            ${hasAvatar ? `
                                <!-- Self defined avatar -->
                                <img src="${avatarPath}" 
                                     alt="${personalInfo.name}"
                                     style="
                                        width: 100%;
                                        height: 100%;
                                        object-fit: cover;
                                     "
                                     onerror="this.style.display='none';"
                                     onload="
                                        this.style.boxShadow='0 0 20px rgba(0, 217, 255, 0.3)';
                                     ">
                            ` : `
                                <!-- Default avatar -->
                                <div style="
                                    width: 100%;
                                    height: 100%;
                                    display: flex;
                                    align-items: center;
                                    justify-content: center;
                                    background: linear-gradient(135deg, 
                                        rgba(0, 217, 255, 0.9), 
                                        rgba(157, 78, 221, 0.9)
                                    );
                                ">
                                    <i class="fas fa-user" style="
                                        font-size: 3rem; 
                                        color: white;
                                    "></i>
                                </div>
                            `}
                        </div>

                        <h1 style="
                            font-size: 2.2rem;
                            background: linear-gradient(90deg, 
                                var(--accent-blue), 
                                var(--accent-purple)
                            );
                            -webkit-background-clip: text;
                            background-clip: text;
                            color: transparent;
                            margin: 1.4rem 0 0.3rem 0;
                            font-weight: 700;
                            line-height: 1.1;
                        ">
                            ${personalInfo.name}
                        </h1>
                        <p style="
                            font-size: 1rem; 
                            color: #94a3b8; 
                            margin: 0;
                            font-weight: 300;
                        ">
                            ${personalInfo.title}
                        </p>

                        <!-- Location and Email -->
                        <div class="profile-meta">
                            <div>
                                <i class="fas fa-map-marker-alt"></i>
                                <span>${personalInfo.location}</span>
                            </div>

                            <div class="dot"></div>

                            <a href="mailto:${personalInfo.email}">
                                <i class="fas fa-envelope"></i>
                                <span>${personalInfo.email}</span>
                            </a>
                        </div>
                    </div>

                    <!-- About and Links -->
                    <div class="hero-bio panel">
                        <h2 class="hero-subtitle">About Me</h2>
                        <div class="hero-about">
                            ${about.paragraphs.map(paragraph => `
                            <p>${paragraph}</p>
                            `).join('')}
                        </div>

                        <h3 class="hero-subtitle">Expertise</h3>
                        <div class="expertise-list">
                            ${about.expertise.map(item => `
                            <div class="expertise-item">
                                <div class="expertise-icon" style="
                                    color: ${item.color};
                                    background: rgba(148, 163, 184, 0.08);
                                ">
                                    <i class="${item.icon}"></i>
                                </div>
                                <div>
                                    <h4>${item.title}</h4>
                                    <p>${item.description}</p>
                                </div>
                            </div>
                            `).join('')}
                        </div>

                        <!-- Social links -->
                        <h3 class="hero-subtitle">Links</h3>
                        <div class="profile-links">
                            ${socialLinks.map(link => `
                            <a class="profile-link" href="${link.url}" target="_blank" rel="noopener">
                                <i class="${link.icon}"></i>
                                <span>${link.name}</span>
                            </a>
                            `).join('')}
                        </div>
                    </div>
                </div>
            </header>
        `;
    }
}

/* Register components to the global scope. */
if (typeof window !== 'undefined') {
    window.HeaderComponent = HeaderComponent;
}
