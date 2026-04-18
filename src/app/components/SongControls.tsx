import { Play, Pause, ZoomIn, ZoomOut, Printer, Minus, Plus } from "lucide-react";

interface SongControlsProps {
  isScrolling: boolean;
  onToggleScroll: () => void;
  fontSize: number;
  onFontSizeChange: (size: number) => void;
  onTransposeUp: () => void;
  onTransposeDown: () => void;
  onPrint: () => void;
  transposeSteps: number;
}

export function SongControls({
  isScrolling,
  onToggleScroll,
  fontSize,
  onFontSizeChange,
  onTransposeUp,
  onTransposeDown,
  onPrint,
  transposeSteps,
}: SongControlsProps) {
  return (
    <div className="sticky bottom-4 z-10 mx-auto flex w-fit max-w-full flex-wrap items-center gap-2 rounded-lg border border-border bg-secondary/95 px-3 py-2 shadow-2xl backdrop-blur">
      <div className="flex items-center gap-1">
        <button
          onClick={onToggleScroll}
          className="flex items-center gap-2 rounded-lg bg-primary px-4 py-2 text-sm text-primary-foreground transition-colors hover:bg-primary/90"
        >
          {isScrolling ? <Pause className="size-4" /> : <Play className="size-4" />}
          {isScrolling ? "Stop" : "Autoscroll"}
        </button>
      </div>

      <div className="flex items-center gap-1">
        <button
          onClick={onTransposeDown}
          className="rounded-lg bg-muted p-2 text-secondary-foreground transition-colors hover:bg-card"
          title="Transpose down"
        >
          <Minus className="size-4" />
        </button>
        <span className="min-w-[3rem] text-center text-sm font-semibold">
          {transposeSteps > 0 ? `+${transposeSteps}` : transposeSteps === 0 ? "0" : transposeSteps}
        </span>
        <button
          onClick={onTransposeUp}
          className="rounded-lg bg-muted p-2 text-secondary-foreground transition-colors hover:bg-card"
          title="Transpose up"
        >
          <Plus className="size-4" />
        </button>
      </div>

      <div className="flex items-center gap-1">
        <button
          onClick={() => onFontSizeChange(Math.max(12, fontSize - 2))}
          className="rounded-lg bg-muted p-2 text-secondary-foreground transition-colors hover:bg-card"
          title="Decrease font size"
        >
          <ZoomOut className="size-4" />
        </button>
        <span className="min-w-[2.5rem] text-center text-sm font-semibold">{fontSize}px</span>
        <button
          onClick={() => onFontSizeChange(Math.min(24, fontSize + 2))}
          className="rounded-lg bg-muted p-2 text-secondary-foreground transition-colors hover:bg-card"
          title="Increase font size"
        >
          <ZoomIn className="size-4" />
        </button>
      </div>

      <button
        onClick={onPrint}
        className="flex items-center gap-2 rounded-lg bg-muted px-4 py-2 text-sm text-secondary-foreground transition-colors hover:bg-card"
      >
        <Printer className="size-4" />
        Print
      </button>
    </div>
  );
}
