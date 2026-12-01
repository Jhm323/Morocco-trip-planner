import type { Idea, Traveler, TripState } from "../types";
import type { TripAction } from "./tripActions";

const updateById = <T extends { id: string }>(items: T[], id: string, update: (item: T) => T): T[] =>
  items.map((item) => (item.id === id ? update(item) : item));

const withDay = (idea: Idea, day: number | undefined): Idea => {
  const { day: _previous, ...rest } = idea;
  return day === undefined ? rest : { ...rest, day };
};

const setVote = (idea: Idea, traveler: Traveler, voted: boolean): Idea => {
  const others = idea.votes.filter((voter) => voter !== traveler);
  return { ...idea, votes: voted ? [...others, traveler] : others };
};

// Adding an item that already exists is a no-op, so replaying an event twice is harmless.
const appendUnique = <T extends { id: string }>(items: T[], item: T): T[] =>
  items.some((existing) => existing.id === item.id) ? items : [...items, item];

export const tripReducer = (state: TripState, action: TripAction): TripState => {
  switch (action.type) {
    case "day/update":
      return { ...state, days: updateById(state.days, action.id, (day) => ({ ...day, ...action.changes })) };
    case "budget/setAmount":
      return { ...state, budget: updateById(state.budget, action.id, (item) => ({ ...item, amount: action.amount })) };
    case "budget/add":
      return { ...state, budget: appendUnique(state.budget, action.item) };
    case "budget/remove":
      return { ...state, budget: state.budget.filter((item) => item.id !== action.id) };
    case "budget/setTarget":
      return { ...state, budgetTarget: action.amount };
    case "todo/setDone":
      return { ...state, todos: updateById(state.todos, action.id, (todo) => ({ ...todo, done: action.done })) };
    case "idea/add":
      return { ...state, ideas: appendUnique(state.ideas, { ...action.idea, votes: [] }) };
    case "idea/setVote":
      return {
        ...state,
        ideas: updateById(state.ideas, action.id, (idea) => setVote(idea, action.traveler, action.voted)),
      };
    case "idea/remove":
      return { ...state, ideas: state.ideas.filter((idea) => idea.id !== action.id) };
    case "idea/setLocation":
      return { ...state, ideas: updateById(state.ideas, action.id, (idea) => ({ ...idea, coords: action.coords })) };
    case "idea/schedule":
      return { ...state, ideas: updateById(state.ideas, action.id, (idea) => withDay(idea, action.day)) };
    default:
      return state;
  }
};
