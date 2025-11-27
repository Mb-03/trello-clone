export type Tasks = {
  id: string;
  title: string;
  description: string;
  status: string;
};

export type TaskStatus = "TODO" | "IN_PROGRESS" | "DONE";

export type ColoumnType = {
  id: TaskStatus;
  title: string;
};

export type ColoumnProps = {
  coloumn: ColoumnType;
  tasks: Tasks[];
  createTask: (task: Omit<Tasks, "id">) => void;
};

export type TaskCardProps = {
  task: Tasks;
};
