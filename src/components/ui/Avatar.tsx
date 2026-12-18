import { useState } from "react";

type Props = {
  firstName: string;
  lastName?: string;
  imageUrl?: string;
  size?: number; // px
};

const getInitials = (firstName: string, lastName?: string) =>
  `${firstName.charAt(0)}${lastName?.charAt(0) ?? ""}`.toUpperCase();

const colors = [
  "bg-blue-500/20 text-blue-300",
  "bg-emerald-500/20 text-emerald-300",
  "bg-amber-500/20 text-amber-300",
  "bg-rose-500/20 text-rose-300",
  "bg-violet-500/20 text-violet-300",
  "bg-cyan-500/20 text-cyan-300",
  "bg-orange-500/20 text-orange-300",
  "bg-pink-500/20 text-pink-300",
];

// same name always gets the same colour, so it doesn't change on every render
const getColor = (name: string) => {
  let hash = 0;
  for (const ch of name) hash = (hash * 31 + ch.charCodeAt(0)) | 0;
  return colors[Math.abs(hash) % colors.length];
};

export const Avatar = ({ firstName, lastName, imageUrl, size = 32 }: Props) => {
  // falls back to initials if the image URL is broken
  const [failed, setFailed] = useState(false);
  const name = lastName ? `${firstName} ${lastName}` : firstName;

  if (imageUrl && !failed) {
    return (
      <img
        src={imageUrl}
        alt={name}
        width={size}
        height={size}
        onError={() => setFailed(true)}
        className="shrink-0 rounded-full object-cover"
        style={{ width: size, height: size }}
      />
    );
  }

  return (
    <div
      aria-label={name}
      className={`grid shrink-0 place-items-center rounded-full text-[11px] font-semibold ${getColor(name)}`}
      style={{ width: size, height: size }}
    >
      {getInitials(firstName, lastName)}
    </div>
  );
};
