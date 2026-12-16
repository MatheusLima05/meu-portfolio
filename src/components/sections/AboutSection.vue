
<template>
  <section id="sobre" class="about">
    <div class="container">
      <div class="section-heading">
        <span class="section-label">Conheça minha trajetória</span>
        <h2>Sobre <span>mim</span></h2>
      </div>

      <div class="about-content">
        <div class="about-text">
          <p>
            Sou estudante de Análise e Desenvolvimento de Sistemas,
            movido pela curiosidade e pelo interesse em compreender
            como a tecnologia pode solucionar problemas do cotidiano.
          </p>

          <p>
            Tenho um perfil proativo, organizado e comprometido com
            o aprendizado contínuo. Valorizo a comunicação, o trabalho
            em equipe e a capacidade de analisar situações para
            encontrar soluções.
          </p>

          <p>
            Busco minha oportunidade profissional na área de TI,
            onde possa aplicar meus conhecimentos, desenvolver novas
            habilidades e contribuir com os desafios da equipe.
          </p>
        </div>

        <div class="about-highlights">
          <div class="highlight-card">
            <span class="highlight-number">01</span>
            <h3>Aprendizado contínuo</h3>
            <p>Interesse constante em aprender e evoluir profissionalmente.</p>
          </div>

          <div class="highlight-card">
            <span class="highlight-number">02</span>
            <h3>Resolução de problemas</h3>
            <p>Disposição para investigar situações e buscar soluções.</p>
          </div>

          <div class="highlight-card">
            <span class="highlight-number">03</span>
            <h3>Comprometimento</h3>
            <p>Responsabilidade e dedicação nas atividades e projetos.</p>
          </div>
        </div>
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
  text-transform: uppercase;
  letter-spacing: 1.5px;
}

.section-heading h2 {
  margin-top: 8px;
  font-size: clamp(2rem, 5vw, 3rem);
}

.section-heading h2 span {
  color: var(--color-primary);
}

.about-content {
  display: grid;
  grid-template-columns: 1.2fr 1fr;
  gap: 60px;
  align-items: start;
}

.about-text p {
  margin-bottom: 20px;
  color: var(--color-text-muted);
  font-size: 1.05rem;
  line-height: 1.9;
}

.about-highlights {
  display: grid;
  gap: 16px;
}

.highlight-card {
  padding: 22px;
  background: var(--color-surface);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-md);
  transition: var(--transition);
}

.highlight-card:hover {
  border-color: var(--color-primary);
  transform: translateY(-3px);
}

.highlight-number {
  color: var(--color-primary);
  font-size: 0.85rem;
  font-weight: 700;
}

.highlight-card h3 {
  margin: 8px 0;
  font-size: 1.05rem;
}

.highlight-card p {
  color: var(--color-text-muted);
  font-size: 0.9rem;
}

@media (max-width: 768px) {
  .about-content {
    grid-template-columns: 1fr;
    gap: 30px;
  }
}
</style>
