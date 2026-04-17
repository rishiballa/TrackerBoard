"use client";

import { useRef, useState } from "react";
import useLocalStorage from "../Lib/UseLocalStorage";

interface Task {
  id: string;
  text: string;
  status: "todo" | "inprogress" | "done";
}

export default function Kanban() {
  const newTask = useRef<HTMLInputElement>(null);

  const [editingId, setEditingId] = useState<string | null>(null);
  const [editingText, setEditingText] = useState("");

  const { item, addItem, deleteItem, editItem } =
    useLocalStorage<Task>("tasks", []);

  function itemAdd() {
    if (newTask.current && newTask.current.value.trim() !== "") {
      const newObj: Task = {
        id: Date.now().toString(),
        text: newTask.current.value,
        status: "todo",
      };

      addItem(newObj);
      newTask.current.value = "";
    }
  }

  function moveTask(id: string, newStatus: Task["status"]) {
    editItem(id, { status: newStatus });
  }

  const columns = {
    todo: item.filter((t) => t.status === "todo"),
    inprogress: item.filter((t) => t.status === "inprogress"),
    done: item.filter((t) => t.status === "done"),
  };

  return (
    <div className="p-6 bg-gray-100 min-h-screen">
      {/* Input */}
      <div className="flex gap-3 mb-6">
        <input
          ref={newTask}
          className="p-2 border rounded w-full shadow"
          placeholder="Enter your Task"
        />
        <button
          onClick={itemAdd}
          className="bg-blue-600 text-white px-4 py-2 rounded shadow hover:bg-blue-700"
        >
          Add
        </button>
      </div>

     
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
       
        <KanbanColumn
          title="To Do"
          tasks={columns.todo}
          editingId={editingId}
          editingText={editingText}
          setEditingId={setEditingId}
          setEditingText={setEditingText}
          moveTask={moveTask}
          deleteItem={deleteItem}
          editItem={editItem}
        />


        <KanbanColumn
          title="In Progress"
          tasks={columns.inprogress}
          editingId={editingId}
          editingText={editingText}
          setEditingId={setEditingId}
          setEditingText={setEditingText}
          moveTask={moveTask}
          deleteItem={deleteItem}
          editItem={editItem}
        />

    
        <KanbanColumn
          title="Done"
          tasks={columns.done}
          editingId={editingId}
          editingText={editingText}
          setEditingId={setEditingId}
          setEditingText={setEditingText}
          moveTask={moveTask}
          deleteItem={deleteItem}
          editItem={editItem}
        />
      </div>
    </div>
  );
}



function KanbanColumn({
  title,
  tasks,
  editingId,
  editingText,
  setEditingId,
  setEditingText,
  moveTask,
  deleteItem,
  editItem,
}: any) {
  const nextStatus =
    title === "To Do"
      ? "inprogress"
      : title === "In Progress"
      ? "done"
      : null;

  return (
    <div className="bg-white rounded-lg p-4 shadow-md">
      <h2 className="text-xl font-bold mb-3">{title}</h2>

      <div className="flex flex-col gap-4">
        {tasks.map((task: any) => (
          <div
            key={task.id}
            className="bg-gray-50 p-3 rounded shadow-sm border"
          >
            {editingId === task.id ? (
              <input
                type="text"
                value={editingText}
                onChange={(e) => setEditingText(e.target.value)}
                className="border p-1 rounded w-full"
              />
            ) : (
              <p>{task.text}</p>
            )}

            <div className="flex gap-2 mt-2">
              {editingId === task.id ? (
                <button
                  onClick={() => {
                    editItem(task.id, { text: editingText });
                    setEditingId(null);
                  }}
                  className="text-white bg-green-600 px-2 py-1 rounded"
                >
                  Save
                </button>
              ) : (
                <button
                  onClick={() => {
                    setEditingId(task.id);
                    setEditingText(task.text);
                  }}
                  className="text-blue-600"
                >
                  Edit
                </button>
              )}

              {nextStatus && (
                <button
                  onClick={() => moveTask(task.id, nextStatus)}
                  className="text-purple-600"
                >
                  Move →
                </button>
              )}

              <button
                onClick={() => deleteItem(task.id)}
                className="text-red-600"
              >
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}