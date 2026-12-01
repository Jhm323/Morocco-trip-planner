import type { Dispatch } from "react";
import { ProgressBar } from "../../components/ProgressBar/ProgressBar";
import { countProgress, groupBy } from "../../lib/progress";
import type { TripAction } from "../../state/tripActions";
import type { TodoItem } from "../../types";
import { TodoGroup } from "./TodoGroup";

interface TodoViewProps {
  todos: TodoItem[];
  dispatch: Dispatch<TripAction>;
}

export const TodoView = ({ todos, dispatch }: TodoViewProps) => {
  const setDone = (id: string, done: boolean) => dispatch({ type: "todo/setDone", id, done });
  return (
    <section>
      <ProgressBar label="Tasks done" progress={countProgress(todos, (todo) => todo.done)} />
      {[...groupBy(todos, (todo) => todo.group)].map(([name, items]) => (
        <TodoGroup key={name} name={name} todos={items} onToggle={setDone} />
      ))}
    </section>
  );
};
