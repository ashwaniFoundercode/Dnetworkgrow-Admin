// NeedsAttention: Dashboard links to records that may need an administrator's review.
import { Link } from "react-router-dom";
import DynamicIcon from "../reusableComponent/DynamicIcon";
import SectionHeading from "../reusableComponent/SectionHeading";
import { FadeUp, StaggerContainer, StaggerItem } from "../reusableComponent/MotionWrapper";

const NeedsAttention = ({ items, loading = false }) => (
  <FadeUp>
    <section className="rounded-2xl border border-border-soft bg-white p-5 shadow-xs">
      <SectionHeading
        title="Needs Attention"
        subtitle="Items that may need a follow-up or review."
      />
      <StaggerContainer className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-5">
        {items.map((item) => (
          <StaggerItem key={item.label}>
            <Link
              to={item.link}
              className="flex h-full items-center gap-3 rounded-xl border border-border-soft p-4 transition-colors hover:border-primary/30 hover:bg-primary-light/40"
            >
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary-light text-primary">
                <DynamicIcon name={item.icon} className="h-5 w-5" />
              </span>
              <span className="min-w-0 flex-1">
                <span className="block truncate text-xs font-semibold text-secondary">
                  {item.label}
                </span>
                <span className="mt-1 block text-xs text-text-muted">
                  {loading ? "Loading..." : item.value}
                </span>
              </span>
              <DynamicIcon
                name="ChevronRight"
                className="h-4 w-4 shrink-0 text-text-muted"
                aria-hidden="true"
              />
            </Link>
          </StaggerItem>
        ))}
      </StaggerContainer>
    </section>
  </FadeUp>
);

export default NeedsAttention;
