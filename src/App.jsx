
import AddProjectForm from "./components/AddProjectForm";
import SearchBar from "./components/SearchBar";
import Header from "./components/Header";
import ProjectList from "./components/ProjectList";
import { useState } from "react";
import "./styles.css";

 function App() {
  const [projects, setProjects] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");

  const handleAddProject = (project) => {
    setProjects((prev) => [...prev, { id: crypto.randomUUID(), ...project }]);
  };

  const filteredProjects = projects.filter(
    (p) =>
      p.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      p.description.toLowerCase().includes(searchTerm.toLowerCase()),
  );

  return (
    <div className="app">
      <header className="header">
        <h1 title>Personal Project Showcase</h1>
        <p>Manage your creative work in one place</p>
      </header>

      <main className="dashboard">
        <section className="left-panel">
          <AddProjectForm onAddProject={handleAddProject} />
          <SearchBar value={searchTerm} onChange={setSearchTerm} />
        </section>

        <section className="right-panel">
          <ProjectList projects={filteredProjects} />
        </section>
      </main>

      
    </div>
  );
}
export default App;