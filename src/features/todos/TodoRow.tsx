import type { TodoItem } from "../../types";
import "./TodoRow.css";

interface TodoRowProps {
  todo: TodoItem;
  onToggle: () => void;
}

export const TodoRow = ({ todo, onToggle }: TodoRowProps) => (
  <li className={`todo-row${todo.done ? " todo-row--done" : ""}`}>
    <label className="todo-row__main">
      <input className="todo-row__check" type="checkbox" checked={todo.done} onChange={onToggle} />
      <span className="todo-row__text">
        <span className="todo-row__task">{todo.task}</span>
        <span className="todo-row__meta">
          {todo.when}
          {todo.notes && ` · ${todo.notes}`}
        </span>
      </span>
    </label>
  </li>
);
