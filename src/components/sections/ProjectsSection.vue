
<script setup lang="ts">
import { projects } from '../../data/projects'
</script>

<template>
  <section id="projetos" class="projects">
    <div class="container">
      <div class="section-heading">
        <span class="section-label">Meu trabalho</span>
        <h2>Meus <span>projetos</span></h2>
        <p>
          Alguns projetos que desenvolvi durante meus estudos
          e minha jornada de aprendizado em tecnologia.
        </p>
      </div>

      <div class="projects-grid">
        <article
          v-for="project in projects"
          :key="project.title"
          class="project-card"
        >
          <div class="project-header">
            <span class="project-type">{{ project.type }}</span>
            <span class="project-number">
              {{ String(projects.indexOf(project) + 1).padStart(2, '0') }}
            </span>
          </div>

          <h3>{{ project.title }}</h3>

          <p class="project-description">
            {{ project.description }}
          </p>

          <div class="technologies">
            <span
              v-for="technology in project.technologies"
              :key="technology"
            >
              {{ technology }}
            </span>
          </div>

          <div class="project-links">
            <a
              :href="project.github"
              target="_blank"
              rel="noopener noreferrer"
              class="project-link"
            >
              Código-fonte <span>↗</span>
            </a>

            <a
              v-if="project.demo"
              :href="project.demo"
              target="_blank"
              rel="noopener noreferrer"
              class="project-link demo-link"
            >
              Ver demonstração <span>↗</span>
            </a>
          </div>
        </article>
      </div>

      <div class="github-link">
        <a
          href="https://github.com/Matheuslima05"
          target="_blank"
          rel="noopener noreferrer"
        >
          Ver todos os projetos no GitHub ↗
        </a>
      </div>
    </div>
  </section>
</template>

<style scoped>
.section-heading {
  margin-bottom: 48px;
}

.section-label {
  color: var(--color-primary);
  font-size: 0.85rem;
  font-weight: 600;
  letter-spacing: 1.5px;
  text-transform: uppercase;
}

.section-heading h2 {
  margin-top: 8px;
  font-size: clamp(2rem, 5vw, 3rem);
}

.section-heading h2 span {
  color: var(--color-primary);
}

.section-heading > p {
  margin-top: 12px;
  color: var(--color-text-muted);
}

.projects-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 24px;
}

.project-card {
  display: flex;
  flex-direction: column;
  min-height: 300px;
  padding: 28px;
  background: var(--color-surface);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-lg);
  transition: var(--transition);
}

.project-card:hover {
  border-color: var(--color-primary);
  transform: translateY(-4px);
}

.project-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.project-type {
  padding: 5px 10px;
  color: var(--color-primary);
  background: rgba(59, 130, 246, 0.12);
  border-radius: 20px;
  font-size: 0.75rem;
  font-weight: 600;
}

.project-number {
  color: var(--color-text-muted);
  font-size: 0.85rem;
  font-weight: 700;
}

.project-card h3 {
  margin-top: 24px;
  font-size: 1.35rem;
}

.project-description {
  margin-top: 12px;
  color: var(--color-text-muted);
  font-size: 0.92rem;
  line-height: 1.7;
}

.technologies {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-top: 22px;
}

.technologies span {
  padding: 6px 10px;
  color: var(--color-text-muted);
  background: var(--color-surface-light);
  border-radius: 6px;
  font-size: 0.75rem;
}

.project-links {
  display: flex;
  flex-wrap: wrap;
  gap: 20px;
  margin-top: auto;
  padding-top: 28px;
}

.project-link {
  color: var(--color-text);
  font-size: 0.85rem;
  font-weight: 600;
  transition: var(--transition);
}

.project-link span {
  color: var(--color-primary);
}

.project-link:hover {
  color: var(--color-primary);
}

.demo-link {
  color: var(--color-primary);
}

.github-link {
  margin-top: 40px;
  text-align: center;
}

.github-link a {
  color: var(--color-primary);
  font-weight: 600;
  transition: var(--transition);
}

.github-link a:hover {
  color: var(--color-text);
}

@media (max-width: 768px) {
  .projects-grid {
    grid-template-columns: 1fr;
  }

  .project-card {
    min-height: 280px;
    padding: 22px;
  }
}
</style>
