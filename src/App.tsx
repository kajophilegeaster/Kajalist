import { useEffect, useMemo, useState } from "react";
import TodoItem from "./TodoItem";
import { Construction } from "lucide-react";

type Priority = "Urgente" | "moyenne" | "basse";

type Todo = {
   id: number;
   text: string;
   priority: Priority;
};

function App() {
   const [input, setInput] = useState("");
   const [priority, setPriority] = useState<Priority>("moyenne");
   const [filter, setFilter] = useState<Priority | "Tous">("Tous");
   const [selectedTodos, setSelectedTodos] = useState<Set<number>>(new Set());

   const [todos, setTodos] = useState<Todo[]>(() => {
      const saved = localStorage.getItem("todos");
      return saved ? JSON.parse(saved) : [];
   });

   useEffect(() => {
      localStorage.setItem("todos", JSON.stringify(todos));
   }, [todos]);

   function addTodo() {
      if (!input.trim()) return;

      const newTodo: Todo = {
         id: Date.now(),
         text: input.trim(),
         priority,
      };

      setTodos((prev) => [newTodo, ...prev]);
      setInput("");
      setPriority("moyenne");
   }

   function deleteTodo(id: number) {
      setTodos((prev) => prev.filter((todo) => todo.id !== id));
      setSelectedTodos((prev) => {
         const copy = new Set(prev);
         copy.delete(id);
         return copy;
      });
   }

   function toggleSelectTodos(id: number) {
      setSelectedTodos((prev) => {
         const copy = new Set(prev);
         copy.has(id) ? copy.delete(id) : copy.add(id);
         return copy;
      });
   }

   function finishSelected() {
      setTodos((prev) => prev.filter((todo) => !selectedTodos.has(todo.id)));
      setSelectedTodos(new Set());
   }

   const filteredTodos = useMemo(() => {
      if (filter === "Tous") return todos;
      return todos.filter((todo) => todo.priority === filter);
   }, [filter, todos]);

   const stats = useMemo(() => {
      return {
         urgente: todos.filter((t) => t.priority === "Urgente").length,
         moyenne: todos.filter((t) => t.priority === "moyenne").length,
         basse: todos.filter((t) => t.priority === "basse").length,
         total: todos.length,
      };
   }, [todos]);

   return (
      <div className="min-h-screen flex flex-col items-center bg-base-200 p-6">
         <h1 className="text-4xl font-bold text-primary mb-6 underline">Kajalist</h1>

         <div className="w-full max-w-3xl bg-base-100 p-6 rounded-2xl shadow-xl space-y-5">

            {/* ➕ Ajout de tâche */}
            <div className="flex flex-col md:flex-row gap-3">
               <input
                  type="text"
                  className="input input-bordered w-full"
                  placeholder="Ajouter une tâche..."
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
               />

               <select
                  className="select select-bordered w-full md:w-1/3"
                  value={priority}
                  onChange={(e) => setPriority(e.target.value as Priority)}
               >
                  <option value="Urgente">Urgente</option>
                  <option value="moyenne">Moyenne</option>
                  <option value="basse">Basse</option>
               </select>

               <button onClick={addTodo} className="btn btn-primary">
                  Ajouter
               </button>
            </div>

            {/* 🎯 Filtres */}
            <div className="flex flex-wrap justify-between gap-3">
               <div className="flex flex-wrap gap-2">
                  {(["Tous", "Urgente", "moyenne", "basse"] as const).map((f) => (
                     <button
                        key={f}
                        onClick={() => setFilter(f)}
                        className={`btn btn-soft ${filter === f ? "btn-primary" : ""
                           }`}
                     >
                        {f} (
                        {f === "Tous"
                           ? stats.total
                           : stats[f as keyof typeof stats]}
                        )
                     </button>
                  ))}
               </div>

               <button
                  onClick={finishSelected}
                  className="btn btn-primary"
                  disabled={selectedTodos.size === 0}
               >
                  Finir la sélection ({selectedTodos.size})
               </button>
            </div>

            {/* ✅ Liste des tâches */}
            {filteredTodos.length > 0 ? (
               <ul className="divide-y divide-primary/20">
                  {filteredTodos.map((todo) => (
                     <li key={todo.id}>
                        <TodoItem
                           todo={todo}
                           isSelected={selectedTodos.has(todo.id)}
                           onDelete={() => deleteTodo(todo.id)}
                           onToggleSelect={toggleSelectTodos}
                        />
                     </li>
                  ))}
               </ul>
            ) : (
               <div className="flex flex-col items-center gap-2 py-8 text-center opacity-70">
                  <Construction className="w-24 h-24 text-primary" />
                  <p>Aucune tâche pour ce filtre</p>
               </div>
            )}
         </div>
         <footer className="mt-8 text-center text-sm text-base-content/50">
            <div >
               <p>Copyright © 2025 - All right reserved by Kajalist</p>
            </div>

         </footer>
      </div>
   );
}

export default App;
