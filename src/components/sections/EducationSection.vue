<script setup lang="ts">
import { education } from '../../data/education'
</script>

<template>
  <section id="formacao" class="education">
    <div class="container">
      <div class="section-heading">
        <span class="section-label">Minha trajetória acadêmica</span>
        <h2>Formação <span>acadêmica</span></h2>
        <p>
          Minha formação e desenvolvimento na área de tecnologia.
        </p>
      </div>

      <div class="education-list">
        <article
          v-for="item in education"
          :key="item.course"
          class="education-card"
        >
          <div class="education-icon">01</div>

          <div class="education-info">
            <span class="education-status">{{ item.status }}</span>

            <h3>{{ item.course }}</h3>
            <h4>{{ item.institution }}</h4>

            <p class="education-degree">{{ item.degree }}</p>

            <div class="education-details">
              <span>{{ item.start }} — {{ item.end }}</span>
              <span>{{ item.currentSemester }}</span>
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

.education-card {
  display: flex;
  align-items: flex-start;
  gap: 24px;
  padding: 32px;
  background: var(--color-surface);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-lg);
  transition: var(--transition);
}

.education-card:hover {
  border-color: var(--color-primary);
  transform: translateY(-3px);
}

.education-icon {
  display: grid;
  place-items: center;
  flex-shrink: 0;
  width: 52px;
  height: 52px;
  color: var(--color-primary);
  background: rgba(1, 84, 179, 0.2);
  border-radius: var(--radius-md);
  font-weight: 700;
}

.education-info {
  flex: 1;
}

.education-status {
  color: #4ade80;
  font-size: 0.8rem;
  font-weight: 600;
}

.education-info h3 {
  margin-top: 10px;
  font-size: 1.3rem;
}

.education-info h4 {
  margin-top: 5px;
  color: var(--color-primary);
  font-size: 1rem;
  font-weight: 600;
}

.education-degree {
  margin-top: 12px;
  color: var(--color-text-muted);
  font-size: 0.9rem;
}

.education-details {
  display: flex;
  flex-wrap: wrap;
  gap: 12px 24px;
  margin-top: 20px;
  color: var(--color-text-muted);
  font-size: 0.85rem;
}

@media (max-width: 600px) {
  .education-card {
    gap: 16px;
    padding: 22px;
  }

  .education-icon {
    width: 42px;
    height: 42px;
  }

  .education-info h3 {
    font-size: 1.1rem;
  }
}
</style>
