import type { BudgetItem, TodoItem } from "../types";

export const seedBudget = (): BudgetItem[] => [
  { id: "b-flights", label: "Flights ($900 × 2)", amount: 1800 },
  { id: "b-hotels", label: "Hotels ($120 × 12)", amount: 1440 },
  { id: "b-food", label: "Food ($30 × 24)", amount: 720 },
  { id: "b-excursion", label: "High Atlas excursion ($150 pp)", amount: 300 },
  { id: "b-trains", label: "Trains", amount: 200 },
  { id: "b-food-tour", label: "Marrakech food tour ($65 pp)", amount: 130 },
  { id: "b-hammam", label: "Couples hammam ($50 pp)", amount: 100 },
  { id: "b-other-tour", label: "Fes tour ($50 pp)", amount: 100 },
  { id: "b-coast", label: "Atlantic coast add-on (estimate)", amount: 450 },
  { id: "b-tips", label: "Tips and shopping", amount: 500 },
];

type TodoInput = [task: string, when: string, notes: string, done?: boolean];

const group = (name: string, items: TodoInput[]): TodoItem[] =>
  items.map(([task, when, notes, done = false], index) => ({
    id: `${name}-${index}`.toLowerCase().replace(/[^a-z0-9]+/g, "-"),
    group: name,
    task,
    when,
    notes,
    done,
  }));

export const seedTodos = (): TodoItem[] => [
  ...group("Decisions", [
    ["Pick the route: High Atlas", "Sept–Oct 2026", "Chosen.", true],
    [
      "Atlantic coast add-on: extend 2 nights or replace Casablanca?",
      "Sept–Oct 2026",
      "You said yes to the coast. Still need to pick how.",
    ],
    ["Lock the dates: Apr 3 – Apr 17", "Sept–Oct 2026", "Check Ramadan and Eid dates; prices and hours change around them.", true],
    ["Set a total budget", "Sept–Oct 2026", "Set at $7,000.", true],
  ]),
  ...group("Paperwork and early to-dos", [
    ["Check both passports", "Now", "Confirm entry rules on travel.state.gov.", true],
    ["Set Google Flights alerts to RAK", "Now", "Compare routing through other hubs."],
    ["Shortlist tour operators for the Atlas tour", "Oct–Nov 2026", "Private vs group, inclusions, refund terms."],
    ["Check cards for no foreign transaction fees", "Oct–Nov 2026", "Bring a backup card."],
  ]),
  ...group("Book 4–6 months out", [
    ["Book flights (~$900 pp)", "Oct 2026 – Jan 2027", "Often overnight; check connections."],
    ["Book riads: Marrakech ×2, Fes, Casablanca hotel", "Oct 2026 – Jan 2027", "Mention any special occasion. Flexible cancellation."],
    ["Book the High Atlas excursion", "Oct 2026 – Jan 2027", "Confirm lodging, meals, vehicle."],
    ["Buy travel insurance", "Days after booking flights", "Medical, evacuation, cancellation."],
  ]),
  ...group("Book 2–3 months out", [
    ["Book food tour, hammam and Fes tour", "Feb–Mar 2027", "$65, $50 and $50 pp."],
    ["Book ONCF trains", "When sales open", "First class."],
    ["Arrange airport transfers", "Feb–Mar 2027", "Ask each riad."],
    ["Travel clinic; refill prescriptions", "Feb–Mar 2027", "Motion sickness meds for mountain roads."],
    ["Enroll in STEP", "Feb–Mar 2027", "Free State Dept registration."],
  ]),
  ...group("One month out", [
    ["Set up eSIM and offline maps", "Late Mar 2027", "Test before you leave."],
    ["Notify banks and card companies", "Late Mar 2027", ""],
    ["Copy passports and confirmations offline", "Late Mar 2027", "Email copies to yourselves."],
    ["Pack layers, scarf, walking shoes, sunscreen, adapters, power bank", "Late Mar 2027", "Warm layer for the Atlas."],
    ["Learn a few Arabic and French phrases", "Apr 2027", "Shukran, merci, bonjour."],
    ["Confirm all bookings and transfer contacts", "Early Apr 2027", "Send each riad your arrival time."],
  ]),
  ...group("Final week", [
    ["Check in online; download boarding passes", "24 hrs before", ""],
    ["Meds and valuables in the carry-on", "Final week", ""],
    ["Withdraw dirhams at an ATM on arrival", "Day 2", "You generally can't get them at home."],
  ]),
];
