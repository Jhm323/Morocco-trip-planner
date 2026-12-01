import type { Dispatch } from "react";
import { Card } from "../../components/Card/Card";
import { totalBudget } from "../../lib/budget";
import { addBudgetItem } from "../../state/actionCreators";
import type { TripAction } from "../../state/tripActions";
import type { BudgetItem } from "../../types";
import { AddBudgetItemForm } from "./AddBudgetItemForm";
import { BudgetRow } from "./BudgetRow";
import { BudgetSummary } from "./BudgetSummary";
import "./BudgetView.css";

interface BudgetViewProps {
  items: BudgetItem[];
  target: number;
  dispatch: Dispatch<TripAction>;
}

export const BudgetView = ({ items, target, dispatch }: BudgetViewProps) => (
  <section>
    <BudgetSummary
      total={totalBudget(items)}
      target={target}
      onTargetChange={(amount) => dispatch({ type: "budget/setTarget", amount })}
    />
    <Card>
      <ul className="budget-view__list">
        {items.map((item) => (
          <BudgetRow
            key={item.id}
            item={item}
            onAmountChange={(amount) => dispatch({ type: "budget/setAmount", id: item.id, amount })}
            onRemove={() => dispatch({ type: "budget/remove", id: item.id })}
          />
        ))}
      </ul>
      <AddBudgetItemForm onAdd={(label, amount) => dispatch(addBudgetItem(label, amount))} />
    </Card>
  </section>
);
