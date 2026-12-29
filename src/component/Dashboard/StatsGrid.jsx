// StatsGrid: The row of number cards at the top of the Dashboard.
import StatCard from "../reusableComponent/StatCard";
import { StaggerContainer } from "../reusableComponent/MotionWrapper";

const StatsGrid = ({ cards, counts }) => (
  <StaggerContainer className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
    {cards.map((card) => (
      <StatCard
        key={card.key}
        label={card.label}
        icon={card.icon}
        link={card.link}
        color={card.color}
        value={counts[card.key] || 0}
      />
    ))}
  </StaggerContainer>
);

export default StatsGrid;
