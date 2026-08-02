 function ProjectCard({ project }) {
  return (
    <div className="bg-white p-1rem border-1-6px border-solid border-red rounded-lg">
      <h3 className="m-0">{project.title}</h3>
      <p className="mt-0.3rem color-red-600">{project.description}</p>
    </div>
  )
}
export default ProjectCard;