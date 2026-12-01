import { useEffect, useRef } from "react";
import "./PlacingBanner.css";

interface PlacingBannerProps {
  title: string;
  onCancel: () => void;
}

export const PlacingBanner = ({ title, onCancel }: PlacingBannerProps) => {
  const ref = useRef<HTMLDivElement>(null);

  // Arriving from a long Ideas list leaves the page scrolled down; bring the map into view.
  useEffect(() => {
    ref.current?.scrollIntoView({ block: "start", behavior: "smooth" });
  }, [title]);

  return (
    <div ref={ref} className="placing-banner" role="status">
      <span className="placing-banner__text">
        Tap the map to pin <strong>{title}</strong>
      </span>
      <button type="button" className="placing-banner__cancel" onClick={onCancel}>
        Cancel
      </button>
    </div>
  );
};
