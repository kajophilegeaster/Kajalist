import { Trash } from "lucide-react";

type priority = 'Urgente' | 'moyenne' | 'basse';

type Todo = {
    id: number;
    text: string;
    priority: priority
}

type props = {
    todo: Todo
    onDelete: () => void
    isSelected: boolean
    onToggleSelect: (id: number) => void
}


const TodoItem = ({ todo, onDelete, isSelected, onToggleSelect }: props) => {
    return (
        <li className="p-3">
            <div className="flex justify-between items-center">
                <div className="flex items-center gap-2">
                    <input type="checkbox" className="checkbox checkbox-primary checkbox-sm"
                        checked={isSelected}
                        onChange={()=>onToggleSelect(todo.id)}
                    />

                    <span className="text-md font-bold">
                        <span>{todo.text}</span>
                    </span>
                    <span className={`badge badge-small badge-soft 
                       ${todo.priority === "Urgente" ?
                            "badge-error"
                            : todo.priority === "moyenne" ?
                                "badge-warning"
                                : "badge-success"}`}
                    >
                        {todo.priority}
                    </span>
                </div>

                <button onClick={onDelete} className="btn btn-sm btn-error btn-soft">
                    <Trash className="w-4 h-4" />
                </button>
            </div>

        </li>
    )
}
export default TodoItem;