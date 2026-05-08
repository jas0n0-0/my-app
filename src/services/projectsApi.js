const BASE_URL = "http://localhost:3001/projects";

async function getProjects() {
  const res = await fetch(BASE_URL);
  if (!res.ok) throw new Error("Failed to fetch projects");
  return res.json();
}

async function getProjectById(id) {
  const res = await fetch(`${BASE_URL}/${id}`);
  if (!res.ok) throw new Error("Project not found");
  return res.json();
}

async function addProject(project) {
  const res = await fetch(BASE_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      ...project,
      id: Date.now().toString(),
    }),
  });
  if (!res.ok) throw new Error("Failed to add project");
  return res.json();
}

async function updateProject(id, updates) {
  const res = await fetch(`${BASE_URL}/${id}`, {
    method: "PATCH",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(updates),
  });
  if (!res.ok) throw new Error("Failed to update project");
  return res.json();
}

async function deleteProject(id) {
  const res = await fetch(`${BASE_URL}/${id}`, { method: "DELETE" });
  if (!res.ok) throw new Error("Failed to delete project");
  return true;
}

export default getProjects;
export default getProjectById;
export default addProject;
export default updateProject;
export default deleteProject;