import ProjectCard from "./ProjectCard";

 function ProjectList({ projects }) {
  if (projects.length === 0) {
    return <p>No projects found.</p>;
  }

  return (
    <div className="flex flex-col gap-1rem ">
      {projects.map((p) => (
        <ProjectCard key={p.id} project={p} />
      ))}
    </div>
  )
}
export default ProjectList;