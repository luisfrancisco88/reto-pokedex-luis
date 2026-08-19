import { TYPE_COLORS } from "@poke/shared";

type TypeBadgeProps = {
  type: string;
};

export function TypeBadge({ type }: TypeBadgeProps) {
  const background = TYPE_COLORS[type] ?? "#888888";

  return (
    <span
      className="rounded-full px-3 py-1 text-xs font-semibold uppercase tracking-wide text-white"
      style={{ background }}
    >
      {type}
    </span>
  );
}
