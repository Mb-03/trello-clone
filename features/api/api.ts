import { Tasks } from "../dnd/types";

export const getTasks = async () => {
  const res = await fetch("https://69287451b35b4ffc5015bd98.mockapi.io/Tasks");
  if (!res.ok) throw new Error("Failed to fetch");

  return res.json();
};

export const updateTasks = async (taskId: string, updates: Partial<Tasks>) => {
  const res = await fetch(
    `https://69287451b35b4ffc5015bd98.mockapi.io/Tasks/${taskId}`,
    {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(updates),
    }
  );

  if (!res.ok) throw new Error("Failed to Update");
  return res.json();
};

export const createTask = async (
  newTask: Omit<Tasks, "id">
): Promise<Tasks> => {
  const res = await fetch("https://69287451b35b4ffc5015bd98.mockapi.io/Tasks", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(newTask),
  });
  if (!res.ok) throw new Error("Failed to Create a new Task");
  return res.json();
};

export const deleteTask = async (taskId: string) => {
  const res = await fetch(
    `https://69287451b35b4ffc5015bd98.mockapi.io/Tasks/${taskId}`,
    {
      method: "DELETE",
    }
  );

  if (!res.ok) throw new Error("Failed to Create a new Task");
  return res.json();
};
