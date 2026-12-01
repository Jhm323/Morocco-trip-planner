import { Card } from "../../components/Card/Card";
import { LinkList } from "../../components/LinkList/LinkList";
import type { ResourceGroup } from "../../data/resources";
import "./ResourcesCard.css";

export const ResourcesCard = ({ group }: { group: ResourceGroup }) => (
  <Card>
    <h2 className="resources-card__title">{group.title}</h2>
    <LinkList links={group.links} />
  </Card>
);
