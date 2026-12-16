
<template>
  <section id="inicio" class="hero">
    <div class="container hero-content">
      <div class="hero-text">
        <span class="greeting">Olá, meu nome é</span>

        <h1>Matheus Lima</h1>

        <h2>Estudante de Análise e Desenvolvimento de Sistemas</h2>

        <p>
          Tenho interesse em tecnologia, desenvolvimento de software
          e suporte técnico. Estou em constante aprendizado, buscando
          desenvolver minhas habilidades e construir minha carreira
          na área de TI.
        </p>

        <div class="hero-actions">
          <a href="#projetos" class="button button-primary">
            Ver projetos
          </a>

          <a href="#contato" class="button button-outline">
            Entrar em contato
          </a>
        </div>
      </div>

      <div class="hero-visual">
        <div class="avatar">
         DEV
        </div>
        <span class="avatar-decoration"></span>
      </div>
    </div>
  </section>
</template>

<style scoped>
.hero {
  min-height: calc(100vh - var(--header-height));
  display: flex;
  align-items: center;
}

.hero-content {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 60px;
}

.hero-text {
  max-width: 650px;
}

.greeting {
  color: var(--color-primary);
  font-weight: 600;
  letter-spacing: 1px;
}

h1 {
  margin: 12px 0;
  font-size: clamp(2.8rem, 7vw, 5rem);
  line-height: 1.1;
}

h1 span {
  color: var(--color-primary);
}

h2 {
  color: var(--color-text-muted);
  font-size: clamp(1.1rem, 2vw, 1.5rem);
  font-weight: 500;
}

.hero-text p {
  max-width: 580px;
  margin-top: 24px;
  color: var(--color-text-muted);
  font-size: 1.05rem;
}

.hero-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 16px;
  margin-top: 32px;
}

.button {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: 12px 24px;
  border: 1px solid transparent;
  border-radius: var(--radius-sm);
  font-weight: 600;
  transition: var(--transition);
}

.button-primary {
  background: var(--color-primary);
  color: white;
}

.button-primary:hover {
  background: var(--color-primary-hover);
}

.button-outline {
  border-color: var(--color-border);
}

.button-outline:hover {
  border-color: var(--color-primary);
  color: var(--color-primary);
}

.hero-visual {
  position: relative;
  display: grid;
  place-items: center;
  flex-shrink: 0;
  width: 280px;
  height: 280px;
}

.avatar {
  display: grid;
  place-items: center;
  width: 220px;
  height: 220px;
  border: 2px solid var(--color-primary);
  border-radius: 50%;
  background: linear-gradient(
    135deg,
    var(--color-surface-light),
    var(--color-surface)
  );
  box-shadow: 0 0 60px var(--color-glow);
  color: var(--color-text);
  font-size: 4rem;
  font-weight: 800;
}

.avatar-decoration {
  position: absolute;
  inset: 0;
  border: 1px solid var(--color-secondary);
  border-radius: 50%;
  opacity: 0.5;
}

@media (max-width: 768px) {
  .hero {
    padding: 70px 0;
  }

  .hero-content {
    flex-direction: column-reverse;
    text-align: center;
    gap: 40px;
  }

  .hero-actions {
    justify-content: center;
  }

  .hero-visual {
    width: 200px;
    height: 200px;
  }

  .avatar {
    width: 160px;
    height: 160px;
    font-size: 3rem;
  }
}
</style>
