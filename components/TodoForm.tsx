"use client";

import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { addTodo, editTodo, getUsers } from "@/lib/api";
import { useTodoStore } from "@/store/useTodoStore";
import { User } from "@/types/todo";

const schema = z.object({
  name: z.string().min(1, "Name is required").max(100),
  description: z.string().min(1, "Description is required").max(1000),
  userId: z.string().min(1, "Select a user"),
  priority: z.enum(["low", "medium", "high"]),
  dueDate: z.string().optional(),
});

type FormValues = z.infer<typeof schema>;

export default function TodoForm() {
  const { isOpen, selectedTodo, closeModal } = useTodoStore();
  const [files, setFiles] = useState<FileList | null>(null);
  const [imgError, setImgError] = useState("");
  const queryClient = useQueryClient();

  const { data: usersData } = useQuery({
    queryKey: ["users"],
    queryFn: getUsers,
  });

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: {
      name: "",
      description: "",
      userId: "",
      priority: "medium",
      dueDate: "",
    },
  });

  useEffect(() => {
    if (selectedTodo) {
      reset({
        name: selectedTodo.name,
        description: selectedTodo.description,
        userId: String(selectedTodo.userId),
        priority: selectedTodo.priority,
        dueDate: selectedTodo.dueDate || "",
      });
    } else {
      reset({
        name: "",
        description: "",
        userId: "",
        priority: "medium",
        dueDate: "",
      });
    }
    setFiles(null);
    setImgError("");
  }, [selectedTodo, isOpen, reset]);

  function onDone() {
    queryClient.invalidateQueries({ queryKey: ["todos"] });
    queryClient.invalidateQueries({ queryKey: ["stats"] });
    closeModal();
  }

  const addMutation = useMutation({
    mutationFn: (formData: FormData) => addTodo(formData),
    onSuccess: onDone,
  });

  const editMutation = useMutation({
    mutationFn: (data: any) => editTodo(selectedTodo!.id, data),
    onSuccess: onDone,
  });

  function onSubmit(data: FormValues) {
    if (selectedTodo) {
      editMutation.mutate({
        name: data.name,
        description: data.description,
        userId: Number(data.userId),
        priority: data.priority,
        dueDate: data.dueDate ? data.dueDate : null,
      });
    } else {
      if (!files || files.length === 0) {
        setImgError("Please select at least 1 image");
        return;
      }

      const formData = new FormData();
      formData.append("name", data.name);
      formData.append("description", data.description);
      formData.append("userId", data.userId);
      formData.append("priority", data.priority);
      if (data.dueDate) formData.append("dueDate", data.dueDate);

      for (let i = 0; i < files.length; i++) {
        formData.append("images", files[i]);
      }

      addMutation.mutate(formData);
    }
  }

  if (!isOpen) return null;

  return (
    <div className="border p-4 mb-4 bg-white">
      <h2 className="font-bold mb-2">
        {selectedTodo ? "Edit Todo" : "Add Todo"}
      </h2>

      <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-2 max-w-md">
        <input {...register("name")} className="border p-1" placeholder="Name" />
        {errors.name && <p className="text-red-600 text-xs">{errors.name.message}</p>}

        <textarea {...register("description")} className="border p-1" rows={2} placeholder="Description" />
        {errors.description && <p className="text-red-600 text-xs">{errors.description.message}</p>}

        <select {...register("userId")} className="border p-1">
          <option value="">Select user</option>
          {usersData?.data?.map((u: User) => (
            <option key={u.id} value={u.id}>
              {u.name}
            </option>
          ))}
        </select>
        {errors.userId && <p className="text-red-600 text-xs">{errors.userId.message}</p>}

        <select {...register("priority")} className="border p-1">
          <option value="low">Low</option>
          <option value="medium">Medium</option>
          <option value="high">High</option>
        </select>

        <input type="date" {...register("dueDate")} className="border p-1" />

        {!selectedTodo && (
          <div>
            <input
              type="file"
              multiple
              accept="image/*"
              onChange={(e) => {
                setFiles(e.target.files);
                setImgError("");
              }}
              className="border p-1 w-full"
            />
            {imgError && <p className="text-red-600 text-xs">{imgError}</p>}
          </div>
        )}

        <div className="flex gap-2">
          <button type="submit" disabled={addMutation.isPending || editMutation.isPending} className="border px-3 py-1">
            {selectedTodo ? "Save" : "Add"}
          </button>
          <button type="button" onClick={closeModal} className="border px-3 py-1">
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
}