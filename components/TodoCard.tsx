"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { Todo } from "@/types/todo";
import { addImages, changeStatus, deleteImage, deleteTodo } from "@/lib/api";
import { useTodoStore } from "@/store/useTodoStore";

export default function TodoCard({ todo }: { todo: Todo }) {
  const openEdit = useTodoStore((s) => s.openEdit);
  const queryClient = useQueryClient();
 

  function refresh() {
    queryClient.invalidateQueries({ queryKey: ["todos"] });
    queryClient.invalidateQueries({ queryKey: ["stats"] });
    
    
  }

  const statusMutation = useMutation({
    mutationFn: () => changeStatus(todo.id),
    onSuccess: refresh,
  });

  const deleteMutation = useMutation({
    mutationFn: () => deleteTodo(todo.id),
    onSuccess: refresh,
  });

  const addImgMutation = useMutation({
    mutationFn: (formData: FormData) => addImages(todo.id, formData),
    onSuccess: refresh,
  });

  const delImgMutation = useMutation({
    mutationFn: (imageId: number) => deleteImage(imageId),
    onSuccess: refresh,
  });

  function handleAddImages(e: React.ChangeEvent<HTMLInputElement>) {
    const files = e.target.files;
    if (!files || files.length === 0) return;

    const formData = new FormData();
    for (let i = 0; i < files.length; i++) {
      formData.append("images", files[i]);
    }
    addImgMutation.mutate(formData);
  }

  return (
    <div className="border p-3 mb-2">
      <div>
        <b className={todo.isCompleted ? "line-through" : ""}>{todo.name}</b> ({todo.priority})
      </div>

      <p>{todo.description}</p>

      <div className="text-sm mb-2">
        Owner: {todo.owner ? todo.owner.name : "No owner"} | Due: {todo.dueDate || "No date"} | {todo.isCompleted ? "Completed" : "Active"}
      </div>

      {todo.images.length > 0 && (
        <div className="flex gap-2 mb-2">
          {todo.images.map((img) => (
            <div key={img.id}>
              <img src={img.url} alt={todo.name} className="w-12 h-12 object-cover border" />
              <button onClick={() => delImgMutation.mutate(img.id)} className="border px-1 text-xs">
                x
              </button>
            </div>
          ))}
        </div>
      )}

      <div className="flex gap-2 text-sm">
        <button onClick={() => statusMutation.mutate()} className="border px-2">
          {todo.isCompleted ? "Undo" : "Done"}
        </button>

        <button onClick={() => openEdit(todo)} className="border px-2">
          Edit
        </button>

        <button onClick={() => deleteMutation.mutate()} className="border px-2">
          Delete
        </button>

        <label className="border px-2 cursor-pointer">
          + Photo
          <input type="file" multiple accept="image/*" onChange={handleAddImages} className="hidden" />
        </label>
      </div>
    </div>
  );
}