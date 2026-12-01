import { Card } from "../../components/Card/Card";
import { LinkList } from "../../components/LinkList/LinkList";
import type { RegionGuide } from "../../data/regionGuides";
import "./RegionGuideCard.css";

interface RegionGuideCardProps {
  guide: RegionGuide;
  ideaCount: number;
}

export const RegionGuideCard = ({ guide, ideaCount }: RegionGuideCardProps) => (
  <Card>
    <h2 className="region-guide__title">{guide.place}</h2>
    <p className="region-guide__tagline">{guide.tagline}</p>
    <p className="region-guide__about">{guide.about}</p>
    <h3 className="region-guide__heading">Good to know</h3>
    <ul className="region-guide__tips">
      {guide.goodToKnow.map((tip) => (
        <li key={tip}>{tip}</li>
      ))}
    </ul>
    <h3 className="region-guide__heading">Read more</h3>
    <LinkList links={guide.links} />
    {ideaCount > 0 && (
      <p className="region-guide__ideas">
        {ideaCount} idea{ideaCount === 1 ? "" : "s"} saved here in the Ideas tab
      </p>
    )}
  </Card>
);
