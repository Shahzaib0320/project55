import React from 'react'

type Props = {
  title: string
  description: string
}

const ProjectCard = ({ title, description }: Props) => {
  return (
    <div className="bg-white shadow-md rounded-md p-4 border border-gray-200 hover:shadow-lg transition">
      <h3 className="text-xl font-semibold">{title}</h3>
      <p className="text-gray-700">{description}</p>
    </div>
  )
}

export default ProjectCard
