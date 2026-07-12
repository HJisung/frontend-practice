import { Avatar } from "./avatar";

export const UserProfile = ({
  picture,
  name,
  size,
}: {
  picture?: string;
  name?: string;
  size?: number;
}) => {
  return (
    <div className="flex items-center gap-2">
      <Avatar picture={picture} size={size ?? 40} />
      <span className="text-sm font-medium">{name ?? "사용자"}</span>
    </div>
  );
};
