// SectionHeading: Displays a section title with a short maroon accent underline.
const SectionHeading = ({ title, subtitle, align = "left", className = "" }) => {
  const alignClass = align === "center" ? "text-center mx-auto" : "text-left";
  const barAlign = align === "center" ? "mx-auto" : "";

  return (
    <div className={`${alignClass} ${className}`}>
      <h2 className="text-lg md:text-xl font-bold text-secondary">{title}</h2>
      <div className={`w-12 h-1 bg-primary rounded-full mt-1.5 ${barAlign}`} />
      {subtitle && <p className="text-sm text-text-muted mt-2 max-w-2xl">{subtitle}</p>}
    </div>
  );
};

export default SectionHeading;
