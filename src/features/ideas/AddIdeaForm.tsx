import { useState, type FormEvent } from "react";
import { toSafeUrl } from "../../lib/url";
import type { NewIdea } from "../../state/tripActions";
import { PLACES, type Place, type Traveler } from "../../types";
import "./AddIdeaForm.css";

interface AddIdeaFormProps {
  addedBy: Traveler;
  onAdd: (idea: NewIdea) => void;
}

const parsePlace = (value: string): Place | undefined => PLACES.find((place) => place === value);

export const AddIdeaForm = ({ addedBy, onAdd }: AddIdeaFormProps) => {
  const [title, setTitle] = useState("");
  const [place, setPlace] = useState("");
  const [link, setLink] = useState("");

  const trimmedTitle = title.trim();
  const safeUrl = toSafeUrl(link);
  const linkInvalid = link.trim() !== "" && safeUrl === null;
  const canSubmit = trimmedTitle !== "" && !linkInvalid;

  const submit = (event: FormEvent) => {
    event.preventDefault();
    if (!canSubmit) return;
    onAdd({ title: trimmedTitle, addedBy, place: parsePlace(place), url: safeUrl ?? undefined });
    setTitle("");
    setLink("");
  };

  return (
    <form className="add-idea" onSubmit={submit}>
      <input
        className="add-idea__field"
        placeholder="Add something you'd love to do"
        value={title}
        maxLength={120}
        onChange={(event) => setTitle(event.target.value)}
      />
      <div className="add-idea__row">
        <select className="add-idea__field add-idea__field--place" value={place} onChange={(event) => setPlace(event.target.value)}>
          <option value="">Anywhere</option>
          {PLACES.map((option) => (
            <option key={option}>{option}</option>
          ))}
        </select>
        <input
          className={`add-idea__field${linkInvalid ? " add-idea__field--invalid" : ""}`}
          placeholder="Link (optional)"
          inputMode="url"
          value={link}
          onChange={(event) => setLink(event.target.value)}
        />
        <button type="submit" className="add-idea__submit" disabled={!canSubmit}>
          Add
        </button>
      </div>
    </form>
  );
};
