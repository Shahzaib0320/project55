import ProjectCard from '../../components/ProjectCard'

const Projects = () => {
  const projects = [
    {
      title: 'Portfolio Website',
      description: 'Personal portfolio built with Next.js and Tailwind.',
    },
    {
      title: 'E-commerce UI',
      description: 'Frontend-only e-commerce site using React.',
    },
    {
      title: 'Blog Layout',
      description: 'Responsive blog design using Tailwind.',
    },
  ]

  return (
    <div>
      <h2 className="text-3xl font-bold mb-6 text-center">My Projects</h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {projects.map((project, i) => (
          <ProjectCard
            key={i}
            title={project.title}
            description={project.description}
          />
        ))}
      </div>
    </div>
  )
}

export default Projects
