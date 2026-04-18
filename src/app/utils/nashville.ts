export const chromaticScale = ["C", "C#", "D", "D#", "E", "F", "F#", "G", "G#", "A", "A#", "B"];
export const flatScale = ["C", "Db", "D", "Eb", "E", "F", "Gb", "G", "Ab", "A", "Bb", "B"];

export const majorScale = [0, 2, 4, 5, 7, 9, 11]; // Intervals from root
const romanDegrees = ["I", "ii", "iii", "IV", "V", "vi", "vii"];
const alteredRomanDegrees = ["I", "bII", "II", "bIII", "III", "IV", "bV", "V", "bVI", "VI", "bVII", "VII"];

export const keys = ["C", "Db", "D", "Eb", "E", "F", "F#", "G", "Ab", "A", "Bb", "B"];

export function normalizeNote(note: string): string {
  // Convert flats to sharps for consistent comparison
  const flatToSharp: { [key: string]: string } = {
    "Db": "C#",
    "Eb": "D#",
    "Gb": "F#",
    "Ab": "G#",
    "Bb": "A#"
  };

  return flatToSharp[note] || note;
}

export function parseChord(chord: string): { root: string; quality: string } {
  // Extract root note (including sharps/flats)
  const rootMatch = chord.match(/^[A-G][#b]?/);
  if (!rootMatch) return { root: "", quality: "" };

  const root = rootMatch[0];
  const quality = chord.slice(root.length);

  return { root, quality };
}

export function getNashvilleNumber(chord: string, key: string): string {
  const { root, quality } = parseChord(chord);
  if (!root) return chord;

  const normalizedRoot = normalizeNote(root);
  const normalizedKey = normalizeNote(key);

  const keyIndex = chromaticScale.indexOf(normalizedKey);
  const chordIndex = chromaticScale.indexOf(normalizedRoot);

  if (keyIndex === -1 || chordIndex === -1) return chord;

  // Calculate the interval from the key
  let interval = (chordIndex - keyIndex + 12) % 12;

  // Map to scale degree (1-7)
  const scalePosition = majorScale.indexOf(interval);

  if (scalePosition !== -1) {
    const roman = romanDegrees[scalePosition];

    if (quality.includes("dim")) {
      return roman.toLowerCase() + "dim";
    }
    if (quality.includes("m") && !quality.includes("maj")) {
      return roman.toLowerCase() + quality.replace("m", "");
    }
    return roman.toUpperCase() + quality;
  }

  // If not in major scale, show as altered
  const alteredRoman = alteredRomanDegrees[interval];
  if (quality.includes("dim")) {
    return alteredRoman.toLowerCase() + "dim";
  }
  if (quality.includes("m") && !quality.includes("maj")) {
    return alteredRoman.toLowerCase() + quality.replace("m", "");
  }
  return alteredRoman + quality;
}

export function getKeyChords(key: string): string[] {
  const normalizedKey = normalizeNote(key);
  const keyIndex = chromaticScale.indexOf(normalizedKey);

  if (keyIndex === -1) return [];

  return majorScale.map((interval, idx) => {
    const chordIndex = (keyIndex + interval) % 12;
    const root = chromaticScale[chordIndex];

    // Major scale: I, ii, iii, IV, V, vi, vii dim
    if (idx === 0 || idx === 3 || idx === 4) {
      return root; // Major chords
    } else if (idx === 1 || idx === 2 || idx === 5) {
      return root + "m"; // Minor chords
    } else {
      return root + "dim"; // Diminished
    }
  });
}

export function transposeChord(chord: string, fromKey: string, toKey: string): string {
  const { root, quality } = parseChord(chord);
  if (!root) return chord;

  const normalizedRoot = normalizeNote(root);
  const normalizedFromKey = normalizeNote(fromKey);
  const normalizedToKey = normalizeNote(toKey);

  const fromKeyIndex = chromaticScale.indexOf(normalizedFromKey);
  const toKeyIndex = chromaticScale.indexOf(normalizedToKey);
  const rootIndex = chromaticScale.indexOf(normalizedRoot);

  if (fromKeyIndex === -1 || toKeyIndex === -1 || rootIndex === -1) return chord;

  // Calculate interval from original key
  const intervalFromKey = (rootIndex - fromKeyIndex + 12) % 12;

  // Apply same interval to new key
  const newRootIndex = (toKeyIndex + intervalFromKey) % 12;

  // Use the target key's preference (sharp vs flat)
  let newRoot: string;
  if (toKey.includes("b")) {
    newRoot = flatScale[newRootIndex];
  } else {
    newRoot = chromaticScale[newRootIndex];
  }

  return newRoot + quality;
}

export function getIntervalSteps(fromKey: string, toKey: string): number {
  const normalizedFromKey = normalizeNote(fromKey);
  const normalizedToKey = normalizeNote(toKey);

  const fromIndex = chromaticScale.indexOf(normalizedFromKey);
  const toIndex = chromaticScale.indexOf(normalizedToKey);

  if (fromIndex === -1 || toIndex === -1) return 0;

  return (toIndex - fromIndex + 12) % 12;
}
