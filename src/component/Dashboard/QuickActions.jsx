// QuickActions: Shortcut buttons to the most used admin tasks.
import { Link } from "react-router-dom";
import DynamicIcon from "../reusableComponent/DynamicIcon";
import SectionHeading from "../reusableComponent/SectionHeading";
import { FadeUp, StaggerContainer, StaggerItem } from "../reusableComponent/MotionWrapper";

const QuickActions = ({ actions }) => (
  <FadeUp>
    <div className="bg-white rounded-2xl border border-border-soft shadow-xs p-5">
      <SectionHeading title="Quick Actions" />
      <StaggerContainer className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 mt-4">
        {actions.map((action) => (
          <StaggerItem key={action.label}>
            <Link
              to={action.link}
              className="flex flex-col items-center gap-2 rounded-xl border border-border-soft p-4 text-center hover:bg-primary-light transition-colors"
            >
              <span className="w-10 h-10 rounded-full bg-primary-light text-primary flex items-center justify-center">
                <DynamicIcon name={action.icon} className="w-5 h-5" />
              </span>
              <span className="text-xs font-semibold text-secondary">{action.label}</span>
            </Link>
          </StaggerItem>
        ))}
      </StaggerContainer>
    </div>
  </FadeUp>
);

export default QuickActions;
