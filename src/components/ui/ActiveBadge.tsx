import { cn } from "@/lib/utils";

interface ActiveBadgeProps {
  text: string;
  className?: string;
}

const ActiveBadge = ({ text, className }: ActiveBadgeProps) => {
  return (
    <div
      className={cn(
        "card backdrop-blur flex items-center gap-2 px-3 py-1 rounded",
        className
      )}
    >
      <span className="size-2 rounded-full bg-accent animate-pulsate" />
      <p className="text-sm leading-tight font-medium text-foreground">{text}</p>
    </div>
  );
};

export default ActiveBadge;
