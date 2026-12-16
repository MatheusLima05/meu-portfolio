
<script setup lang="ts">
import { skillCategories } from '../../data/skills'
</script>

<template>
  <section id="conhecimentos" class="skills">
    <div class="container">
      <div class="section-heading">
        <span class="section-label">O que eu conheço</span>
        <h2>Meus <span>conhecimentos</span></h2>
        <p>
          Conhecimentos desenvolvidos por meio dos estudos,
          projetos e experiências práticas.
        </p>
      </div>

      <div class="skills-grid">
        <article
          v-for="category in skillCategories"
          :key="category.title"
          class="skill-card"
        >
          <h3>{{ category.title }}</h3>
          <p class="category-description">
            {{ category.description }}
          </p>

          <div class="skill-list">
            <div
              v-for="skill in category.skills"
              :key="skill.name"
              class="skill-item"
            >
              <span>{{ skill.name }}</span>

              <span
                class="skill-level"
                :class="{
                  'level-familiar': skill.level === 'Familiaridade',
                  'level-basic': skill.level === 'Básico',
                }"
              >
                {{ skill.level }}
              </span>
            </div>
          </div>
        </article>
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

.skills-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 24px;
}

.skill-card {
  padding: 28px;
  background: var(--color-surface);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-lg);
  transition: var(--transition);
}

.skill-card:hover {
  border-color: var(--color-primary);
  transform: translateY(-4px);
}

.skill-card h3 {
  font-size: 1.25rem;
}

.category-description {
  margin-top: 8px;
  margin-bottom: 24px;
  color: var(--color-text-muted);
  font-size: 0.9rem;
}

.skill-list {
  display: grid;
  gap: 12px;
}

.skill-item {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding: 12px;
  background: var(--color-surface-light);
  border-radius: var(--radius-sm);
}

.skill-item > span:first-child {
  font-size: 0.9rem;
  font-weight: 500;
}

.skill-level {
  flex-shrink: 0;
  font-size: 0.75rem;
  font-weight: 600;
}

.level-familiar {
  color: #4ade80;
}

.level-basic {
  color: #60a5fa;
}

@media (max-width: 768px) {
  .skills-grid {
    grid-template-columns: 1fr;
  }

  .skill-card {
    padding: 22px;
  }
}
</style>
