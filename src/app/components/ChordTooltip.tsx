import type { CSSProperties, ReactNode } from "react";

interface ChordTooltipProps {
  chord: string;
  children: ReactNode;
  onClick?: () => void;
  className?: string;
  style?: CSSProperties;
  title?: string;
}

export function ChordTooltip({ children, onClick, className, style, title }: ChordTooltipProps) {
  return (
    <div
      className={className ? `inline-block ${className}` : "relative inline-block"}
      style={style}
    >
      <button onClick={onClick} className="cursor-pointer" title={title}>
        {children}
      </button>
    </div>
  );
}
