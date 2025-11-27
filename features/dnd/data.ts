import { ColoumnType, Tasks } from "./types";

export const COLOUMNS: ColoumnType[] = [
  { id: "TODO", title: "To Do" },
  { id: "IN_PROGRESS", title: "In Progress" },
  { id: "DONE", title: "Done" },
];

export const INITIAL_TASK: Tasks[] = [
  {
    id: "0",
    title: "Edit Me!",
    description: "Create your First Card",
    status: "TODO",
  },
];
