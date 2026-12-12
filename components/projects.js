/* Projects */
class ProjectsComponent {
    constructor(config) {
        this.config = config;
    }

    render() {
        const { projects } = this.config;

        return `
            <section id="projects" class="section">
                <h2 class="section-title">Projects</h2>

                <div class="project-list">
                    ${projects.map(project => this.renderProjectCard(project)).join('')}
                </div>
            </section>
        `;
    }

    renderProjectCard(project) {
        const categoryColors = {
            embedded: 'var(--accent-blue)',
            ai: 'var(--accent-purple)'
        };

        const categoryIcons = {
            embedded: 'fas fa-microchip',
            ai: 'fas fa-brain'
        };

        const color = categoryColors[project.category] || 'var(--accent-blue)';

        return `
            <a class="project-card"
               href="${project.link || '#'}"
               target="_blank"
               rel="noopener"
               style="border-left-color: ${color};">

                <div class="project-icon" style="background: ${color};">
                    <i class="${categoryIcons[project.category] || 'fas fa-code'}"></i>
                </div>

                <div class="project-body">
                    <div class="project-head">
                        <h3 style="color: ${color};">${project.title}</h3>
                        <span class="project-tag" style="color: ${color}; border-color: ${color};">${project.category}</span>
                    </div>

                    <p>${project.description}</p>

                    <div class="project-tech">
                        ${project.technologies.map(tech => `<span>${tech}</span>`).join('')}
                    </div>
                </div>

                <i class="fas fa-arrow-right project-arrow"></i>
            </a>
        `;
    }
}

if (typeof window !== 'undefined') {
    window.ProjectsComponent = ProjectsComponent;
}
