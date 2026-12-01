import type { ReactNode } from "react";
import { hostnameOf, toSafeUrl } from "../../lib/url";
import "./ExternalLink.css";

interface ExternalLinkProps {
  url: string;
  children?: ReactNode;
}

// Renders nothing for unsafe URLs; defaults the label to the site's hostname.
export const ExternalLink = ({ url, children }: ExternalLinkProps) => {
  const safe = toSafeUrl(url);
  if (!safe) return null;
  return (
    <a className="external-link" href={safe} target="_blank" rel="noopener noreferrer">
      {children ?? hostnameOf(safe)} ↗
    </a>
  );
};
