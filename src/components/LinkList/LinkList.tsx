import type { GuideLink } from "../../data/regionGuides";
import { ExternalLink } from "../ExternalLink/ExternalLink";
import "./LinkList.css";

export const LinkList = ({ links }: { links: GuideLink[] }) => (
  <ul className="link-list">
    {links.map((link) => (
      <li key={link.url + link.label} className="link-list__item">
        <ExternalLink url={link.url}>{link.label}</ExternalLink>
        {link.note && <span className="link-list__note">{link.note}</span>}
      </li>
    ))}
  </ul>
);
