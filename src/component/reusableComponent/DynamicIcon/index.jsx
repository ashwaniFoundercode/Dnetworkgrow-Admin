// DynamicIcon: Renders any lucide-react icon from a string name (e.g. "ShieldCheck").
// Used across all data-driven components so data files stay free of JSX.
import * as Icons from "lucide-react";

const DynamicIcon = ({ name, className = "w-5 h-5", ...props }) => {
  const IconComponent = Icons[name] || Icons.CircleHelp;
  return <IconComponent className={className} {...props} />;
};

export default DynamicIcon;
