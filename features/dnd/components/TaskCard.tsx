"use client";

import { useDraggable } from "@dnd-kit/core";
import { TaskCardProps } from "../types";
import { deleteTask } from "@/features/api/api";
import { useMutation, useQueryClient } from "@tanstack/react-query";

const TaskCard = ({ task }: TaskCardProps) => {
  const queryClient = useQueryClient();

  const { mutate } = useMutation({
    mutationFn: deleteTask,
    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: ["tasks"] });
    },
  });

  const { attributes, listeners, setNodeRef, transform } = useDraggable({
    id: task.id,
  });

  const style = transform
    ? { transform: `translate(${transform.x}px, ${transform.y}px)` }
    : undefined;

  return (
    <div className="relative">
      <div
        ref={setNodeRef}
        {...attributes}
        {...listeners}
        style={style}
        className="rounded-lg bg-white p-4 shadow-sm hover:shadow-md border relative"
      >
        <h3 className="font-medium text-black">{task.title}</h3>
        <p className="mt-2 text-neutral-400 text-sm">{task.description}</p>
      </div>
      <button
        className="absolute right-4 top-3 cursor-pointer"
        onClick={() => mutate(task.id)}
      >
        ❌
      </button>
    </div>
  );
};

export default TaskCard;
