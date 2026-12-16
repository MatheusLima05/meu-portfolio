
<script setup lang="ts">
const contacts = [
  {
    title: 'E-mail',
    value: 'franciscomatheus511@gmail.com',
    description: 'Entre em contato por e-mail.',
    href: 'mailto:franciscomatheus511@gmail.com',
    label: 'Enviar e-mail',
  },
  {
    title: 'WhatsApp',
    value: '(71) 99363-9434',
    description: 'Disponível para conversas profissionais.',
    href: 'https://wa.me/5571993639434',
    label: 'Enviar mensagem',
  },
  {
    title: 'LinkedIn',
    value: 'Meu perfil profissional',
    description: 'Conecte-se comigo profissionalmente.',
    href: 'https://www.linkedin.com/in/francisco-santos-108a0b442',
    label: 'Visitar perfil',
  },
]
</script>

<template>
  <section id="contato" class="contact">
    <div class="container">
      <div class="section-heading">
        <span class="section-label">Vamos conversar?</span>
        <h2>Entre em <span>contato</span></h2>
        <p>
          Estou aberto a oportunidades profissionais, novos desafios
          e conexões na área de tecnologia.
        </p>
      </div>

      <div class="contact-grid">
        <article
          v-for="contact in contacts"
          :key="contact.title"
          class="contact-card"
        >
          <h3>{{ contact.title }}</h3>
          <p class="contact-value">{{ contact.value }}</p>
          <p class="contact-description">{{ contact.description }}</p>

          <a
            :href="contact.href"
            target="_blank"
            rel="noopener noreferrer"
            class="contact-link"
          >
            {{ contact.label }} ↗
          </a>
        </article>
      </div>

      <div class="contact-footer">
        <p>Matheus Lima · Portfólio 2026</p>
        <a
          href="https://github.com/Matheuslima05"
          target="_blank"
          rel="noopener noreferrer"
        >
          GitHub ↗
        </a>
      </div>
    </div>
  </section>
</template>

<style scoped>
.section-heading {
  margin-bottom: 48px;
  text-align: center;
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
  max-width: 600px;
  margin: 12px auto 0;
  color: var(--color-text-muted);
}

.contact-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 20px;
}

.contact-card {
  padding: 28px;
  background: var(--color-surface);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-lg);
  transition: var(--transition);
}

.contact-card:hover {
  border-color: var(--color-primary);
  transform: translateY(-4px);
}

.contact-card h3 {
  font-size: 1.15rem;
}

.contact-value {
  margin-top: 18px;
  color: var(--color-text);
  font-weight: 600;
  overflow-wrap: anywhere;
}

.contact-description {
  min-height: 48px;
  margin-top: 8px;
  color: var(--color-text-muted);
  font-size: 0.85rem;
}

.contact-link {
  display: inline-block;
  margin-top: 24px;
  color: var(--color-primary);
  font-size: 0.9rem;
  font-weight: 600;
}

.contact-link:hover {
  color: var(--color-text);
}

.contact-footer {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 16px;
  margin-top: 80px;
  padding-top: 24px;
  border-top: 1px solid var(--color-border);
  color: var(--color-text-muted);
  font-size: 0.85rem;
}

.contact-footer a {
  color: var(--color-primary);
  font-weight: 600;
}

@media (max-width: 768px) {
  .contact-grid {
    grid-template-columns: 1fr;
  }

  .contact-card {
    padding: 24px;
  }

  .contact-footer {
    margin-top: 50px;
  }
}
</style>
