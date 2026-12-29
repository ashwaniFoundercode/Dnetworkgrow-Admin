// Reusable user cell: circular avatar + name + second line (email or ID)
// Props: avatar, name, subtext, className
import Avatar from "../avatar";

export default function UserCell({
  avatar = "",
  name = "",
  subtext = "",
  className = "",
}) {
  return (
    <div className={`flex items-center gap-2.5 min-w-0 ${className}`}>
      <Avatar src={avatar} name={name} size="md" />
      <div className="min-w-0">
        <p className="text-[13px] font-semibold text-heading leading-tight truncate">
          {name}
        </p>
        {subtext ? (
          <p className="text-[11.5px] text-muted leading-tight truncate mt-0.5">
            {subtext}
          </p>
        ) : null}
      </div>
    </div>
  );
}
