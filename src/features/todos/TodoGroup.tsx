import { Card } from "../../components/Card/Card";
import { countProgress } from "../../lib/progress";
import type { TodoItem } from "../../types";
import { TodoRow } from "./TodoRow";
import "./TodoGroup.css";

interface TodoGroupProps {
  name: string;
  todos: TodoItem[];
  onToggle: (id: string, done: boolean) => void;
}

export const TodoGroup = ({ name, todos, onToggle }: TodoGroupProps) => {
  const { done, total } = countProgress(todos, (todo) => todo.done);
  return (
    <Card>
      <h2 className="todo-group__title">
        {name}
        <span className="todo-group__count">
          {done}/{total}
        </span>
      </h2>
      <ul className="todo-group__list">
        {todos.map((todo) => (
          <TodoRow key={todo.id} todo={todo} onToggle={() => onToggle(todo.id, !todo.done)} />
        ))}
      </ul>
    </Card>
  );
};
