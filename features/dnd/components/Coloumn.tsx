"use client";

import { useDroppable } from "@dnd-kit/core";
import { ColoumnProps } from "../types";
import TaskCard from "./TaskCard";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { TaskForm, taskSchema } from "../schema";

const Coloumn = ({ coloumn, tasks, createTask }: ColoumnProps) => {
  const [showForm, setShowForm] = useState(false);

  const { setNodeRef } = useDroppable({
    id: coloumn.id,
  });

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<TaskForm>({
    resolver: zodResolver(taskSchema),
  });

  const onSubmit = (data: TaskForm) => {
    createTask({ ...data, status: coloumn.id });
    reset();
    setShowForm(false);
  };

  return (
    <div
      className="flex w-80 flex-col rounded-xl bg-transparent p-4 shadow-lg border border-neutral-400"
      ref={setNodeRef}
    >
      <h2 className="mb-4 text-lg font-semibold text-black">{coloumn.title}</h2>
      <div className="space-y-4">
        {tasks.map((task) => (
          <TaskCard key={task.id} task={task} />
        ))}
        {showForm ? (
          <form
            onSubmit={handleSubmit(onSubmit)}
            className="space-y-3 rounded-lg bg-neutral-100 p-4"
          >
            <input
              {...register("title")}
              placeholder="Task title"
              className="w-full rounded-md bg-neutral-200 p-2 text-black placeholder-neutral-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            {errors.title && (
              <p className="text-sm text-red-400">{errors.title.message}</p>
            )}

            <textarea
              {...register("description")}
              placeholder="Description"
              className="w-full rounded-md bg-neutral-200 p-2 text-black placeholder-neutral-400 focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none"
              rows={3}
            />
            {errors.description && (
              <p className="text-sm text-red-400">
                {errors.description.message}
              </p>
            )}

            <div className="flex gap-2">
              <button
                type="submit"
                className="flex-1 rounded bg-blue-600 px-4 py-2 text-white hover:bg-blue-500 transition"
              >
                Add Task
              </button>
              <button
                type="button"
                onClick={() => setShowForm(false)}
                className="flex-1 rounded border border-neutral-500 px-4 py-2 text-black bg-neutral-400 hover:bg-neutral-200 transition"
              >
                Cancel
              </button>
            </div>
          </form>
        ) : (
          <button
            onClick={() => setShowForm(true)}
            className="mt-2 rounded bg-neutral-300 px-4 py-2 text-sm text-black font-bold hover:bg-white hover:text-neutral-600 transition"
          >
            + Add Card
          </button>
        )}
      </div>
    </div>
  );
};

export default Coloumn;
