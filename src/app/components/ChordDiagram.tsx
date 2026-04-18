import { motion } from "motion/react";

interface ChordDiagramProps {
  name: string;
  positions: number[];
  fingers?: (number | null)[];
  baseFret?: number;
  compact?: boolean;
}

export function ChordDiagram({ name, positions, fingers, baseFret = 1, compact = false }: ChordDiagramProps) {
  const strings = 6;
  const frets = compact ? 4 : 5;
  const stringSpacing = compact ? 16 : 34;
  const fretSpacing = compact ? 20 : 42;
  const width = (strings - 1) * stringSpacing + 60;
  const height = frets * fretSpacing + (compact ? 42 : 72);

  const statusLabels = positions.map(pos => (pos === -1 ? "x" : pos === 0 ? "o" : String(pos)));

  return (
    <div className={`flex w-full flex-col items-center ${compact ? "max-w-28 gap-2" : "max-w-xs gap-5"}`}>
      <motion.div
        key={name}
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        className={`rounded-md bg-secondary text-center font-semibold ${compact ? "px-2 py-1 text-sm" : "px-4 py-2 text-xl"}`}
      >
        {name}
      </motion.div>

      <motion.svg
        key={`${name}-diagram`}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.3 }}
        width={width}
        height={height}
        viewBox={`0 0 ${width} ${height}`}
        className={`h-auto w-full select-none ${compact ? "max-w-28" : "max-w-[280px]"}`}
      >
        {baseFret > 1 && (
          <text
            x={10}
            y={45 + fretSpacing / 2}
            className="fill-foreground text-sm"
          >
            {compact ? baseFret : `fret ${baseFret}`}
          </text>
        )}

        {Array.from({ length: strings }).map((_, i) => (
          <line
            key={`string-${i}`}
            x1={30 + i * stringSpacing}
            y1={40}
            x2={30 + i * stringSpacing}
            y2={40 + frets * fretSpacing}
            stroke="var(--border)"
            strokeWidth={i === 0 || i === strings - 1 ? 2.5 : 1.75}
          />
        ))}

        {Array.from({ length: frets + 1 }).map((_, i) => (
          <line
            key={`fret-${i}`}
            x1={30}
            y1={40 + i * fretSpacing}
            x2={30 + (strings - 1) * stringSpacing}
            y2={40 + i * fretSpacing}
            stroke="var(--border)"
            strokeWidth={i === 0 && baseFret === 1 ? 5 : 2.25}
          />
        ))}

        {positions.map((pos, stringIndex) => {
          if (pos === -1) {
            return (
              <g key={`mute-${stringIndex}`}>
                <line
                  x1={30 + stringIndex * stringSpacing - 6}
                  y1={20}
                  x2={30 + stringIndex * stringSpacing + 6}
                  y2={32}
                  stroke="var(--muted-foreground)"
                  strokeWidth={2}
                />
                <line
                  x1={30 + stringIndex * stringSpacing + 6}
                  y1={20}
                  x2={30 + stringIndex * stringSpacing - 6}
                  y2={32}
                  stroke="var(--muted-foreground)"
                  strokeWidth={2}
                />
              </g>
            );
          }

          if (pos === 0) {
            return (
              <circle
                key={`open-${stringIndex}`}
                cx={30 + stringIndex * stringSpacing}
                cy={26}
                r={compact ? 3 : 5}
                fill="none"
                stroke="var(--muted-foreground)"
                strokeWidth={2}
              />
            );
          }

          const fretPosition = pos - (baseFret - 1);
          if (fretPosition < 1 || fretPosition > frets) return null;

          return (
            <motion.g
              key={`finger-${stringIndex}`}
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: stringIndex * 0.05 }}
            >
              <circle
                cx={30 + stringIndex * stringSpacing}
                cy={40 + fretPosition * fretSpacing - fretSpacing / 2}
                r={compact ? 6 : 11}
                fill="var(--primary)"
                className="drop-shadow-sm"
              />
              {!compact && fingers && fingers[stringIndex] !== null && (
                <text
                  x={30 + stringIndex * stringSpacing}
                  y={40 + fretPosition * fretSpacing - fretSpacing / 2}
                  textAnchor="middle"
                  dominantBaseline="central"
                  className="fill-primary-foreground"
                >
                  {fingers[stringIndex]}
                </text>
              )}
            </motion.g>
          );
        })}
      </motion.svg>

      {!compact && (
        <div className="grid w-full grid-cols-6 gap-2 text-center font-mono text-sm">
          {statusLabels.map((label, index) => (
            <div key={`${label}-${index}`} className="rounded-md bg-secondary px-2 py-1 text-secondary-foreground">
              {label}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
