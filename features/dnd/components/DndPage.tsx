"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { COLOUMNS } from "../data";
import Coloumn from "./Coloumn";
import { createTask, getTasks, updateTasks } from "@/features/api/api";
import { groupBy } from "lodash";
import { Tasks, TaskStatus } from "../types";
import { DndContext, DragEndEvent } from "@dnd-kit/core";
import Image from "next/image";
import bgImage from "../assets/backgroundImg1.png";

const DndPage = () => {
  const queryClient = useQueryClient();

  const {
    data: tasks = [],
    error,
    isLoading,
  } = useQuery({
    queryKey: ["tasks"],
    queryFn: getTasks,
  });

  const updateMutation = useMutation({
    mutationFn: (updatedTasks: Tasks) =>
      updateTasks(updatedTasks.id, updatedTasks),

    onMutate: async (updatedTask) => {
      await queryClient.cancelQueries({ queryKey: ["tasks"] });
      const previousData = queryClient.getQueryData<Tasks[]>(["tasks"]);

      queryClient.setQueryData<Tasks[]>(["tasks"], (oldData = []) =>
        oldData.map((task) =>
          task.id === updatedTask.id ? { ...task, ...updatedTask } : task
        )
      );
      return { previousData };
    },
    onError: (err, _variable, context) => {
      if (context?.previousData) {
        queryClient.setQueryData(["tasks"], context.previousData);
      }
    },
    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: ["tasks"] });
    },
  });

  const createMutation = useMutation({
    mutationFn: createTask,
    onMutate: async (newTask) => {
      await queryClient.cancelQueries({ queryKey: ["tasks"] });
      const previousData = queryClient.getQueryData<Tasks[]>(["tasks"]);

      const optimisticTask = {
        ...newTask,
        id: Math.random().toString(),
      };

      queryClient.setQueryData<Tasks[]>(["tasks"], (oldData = []) => [
        ...oldData,
        optimisticTask,
      ]);
      return { previousData };
    },

    onError: (err, _variable, context) => {
      if (context?.previousData) {
        queryClient.setQueryData(["tasks"], context.previousData);
      }
    },
    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: ["tasks"] });
    },
  });

 

  const groupedTasks = groupBy(tasks, "status") as Record<TaskStatus, Tasks[]>;

  function handleDragEnd(event: DragEndEvent) {
    const { active, over } = event;

    if (!over) return;

    const taskId = active.id as string;
    const newStatus = over.id as Tasks["status"];

    const task = tasks.find((element: any) => element.id === taskId);

    if (!task || task.status === newStatus) return;
    const updatedTask = { ...task, status: newStatus };
    updateMutation.mutate(updatedTask);
  }

  const handleCreateTask = (newTask: Omit<Tasks, "id">) => {
    createMutation.mutate(newTask);
  };

  return (
    <div className="p-4 relative h-screen">
      <Image
        src={bgImage}
        alt="background"
        className="w-full absolute left-0 top-0 h-full -z-10 object-cover "
      />
      <div className="flex gap-8">
        <DndContext onDragEnd={handleDragEnd}>
          {COLOUMNS.map((coloumn) => (
            <Coloumn
              key={coloumn.id}
              coloumn={coloumn}
              tasks={groupedTasks[coloumn.id] || []}
              createTask={handleCreateTask}
            />
          ))}
        </DndContext>
      </div>
    </div>
  );
};

export default DndPage;
