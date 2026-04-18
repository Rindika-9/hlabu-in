import { motion } from "motion/react";
import { getNashvilleNumber } from "../utils/nashville";
import { ChordTooltip } from "./ChordTooltip";

interface ChordLine {
  chords: { position: number; chord: string }[];
  lyrics: string;
}

interface ChordSheetProps {
  title: string;
  artist: string;
  lines: ChordLine[];
  onChordClick?: (chord: string) => void;
  selectedKey?: string;
  showNashville?: boolean;
  fontSize?: number;
}

export function ChordSheet({
  title,
  artist,
  lines,
  onChordClick,
  selectedKey = "C",
  showNashville = false,
  fontSize = 16,
}: ChordSheetProps) {
  const longestLine = lines.reduce((max, line) => Math.max(max, line.lyrics.length), 24);
  const farthestChord = lines.reduce(
    (max, line) => Math.max(max, ...line.chords.map(chord => chord.position + chord.chord.length)),
    24
  );
  const sheetWidth = `${Math.max(longestLine, farthestChord) + 4}ch`;
  const responsiveFontSize = `clamp(12px, ${fontSize}px, ${fontSize}px)`;

  return (
    <div className="space-y-8" style={{ fontSize: responsiveFontSize }}>
      <div className="overflow-x-auto pb-2 sm:overflow-x-auto">
        <div className="space-y-8 font-mono" style={{ minWidth: `min(${sheetWidth}, 100%)` }}>
          {lines.map((line, lineIndex) => (
            <motion.div
              key={lineIndex}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: lineIndex * 0.03 }}
              className="relative"
            >
              <div className="relative mb-2 h-6 leading-6">
                {line.chords.map((chord, chordIndex) => {
                  const nashvilleNumber = getNashvilleNumber(chord.chord, selectedKey);
                  const displayText = showNashville ? nashvilleNumber : chord.chord;

                  return (
                    <ChordTooltip
                      key={chordIndex}
                      chord={chord.chord}
                      onClick={() => onChordClick?.(chord.chord)}
                      className="absolute top-0 rounded bg-[#6252d9] px-1 py-0.5 text-[11px] font-semibold text-white transition-colors hover:bg-primary hover:text-primary-foreground sm:px-1.5 sm:text-sm"
                      style={{ left: `${chord.position * 0.56}ch` }}
                      title={showNashville ? chord.chord : nashvilleNumber}
                    >
                      {displayText}
                    </ChordTooltip>
                  );
                })}
              </div>
              <div className="min-h-6 leading-7 text-foreground">{line.lyrics}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
