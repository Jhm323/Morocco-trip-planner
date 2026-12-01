import type { ReactNode } from "react";
import "./Card.css";

interface CardProps {
  children: ReactNode;
  muted?: boolean;
}

export const Card = ({ children, muted = false }: CardProps) => (
  <article className={`card${muted ? " card--muted" : ""}`}>{children}</article>
);
