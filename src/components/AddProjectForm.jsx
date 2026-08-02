import { useState } from "react";

 function AddProjectForm({ onAddProject }) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title.trim() || !description.trim()) return;

    onAddProject({ title, description });
    setTitle("");
    setDescription("");
  };

  return (

    <form 
    className="add-project" onSubmit={handleSubmit}>
      <h2>Add Project</h2>

      <input
        type="text"
        placeholder="Title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />

      <textarea
        placeholder="Description"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
      />

      <button type="submit"
      className="bg-blue-500 text-white px-7 py-2 rounded-lg hover:bg-blue-600 mt-px cursor-pointer font-bold">
        Add
      </button>
    </form>
  )
}
export default AddProjectForm;