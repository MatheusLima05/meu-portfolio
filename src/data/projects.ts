
export interface Project {
  title: string
  description: string
  technologies: string[]
  github: string
  demo?: string
  type: 'Individual' | 'Colaborativo'
}

export const projects: Project[] = [
  {
    title: 'Calculadora Python',
    description:
      'Aplicação desenvolvida em Python com interface gráfica em Tkinter, oferecendo operações matemáticas básicas e científicas.',
    technologies: ['Python', 'Tkinter'],
    github: 'https://github.com/Matheuslima05/calculadora-python',
    type: 'Individual',
  },
  {
    title: 'Frades',
    description:
      'Projeto acadêmico de desenvolvimento web que simula o site de uma empresa do setor imobiliário e de investimentos.',
    technologies: ['HTML', 'CSS', 'JavaScript'],
    github: 'https://github.com/Matheuslima05/frades',
    demo: 'https://matheuslima05.github.io/frades/',
    type: 'Individual',
  },
  {
    title: 'Sistema de Barbearia',
    description:
      'Projeto colaborativo de desenvolvimento de um sistema para barbearia, com interface web e integração com banco de dados.',
    technologies: ['Vue 3', 'TypeScript', 'Java', 'Spring Boot', 'PostgreSQL'],
    github: 'https://github.com/DevCoutiinho/app-barbearia',
    type: 'Colaborativo',
  },
]
