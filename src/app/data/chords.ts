export interface Chord {
  name: string;
  positions: number[];
  fingers?: (number | null)[];
  baseFret?: number;
}

export interface ChordGroup {
  root: string;
  variations: {
    [key: string]: Chord;
  };
}

export const chordDatabase: ChordGroup[] = [
  {
    root: "C",
    variations: {
      "Major": { name: "C", positions: [-1, 3, 2, 0, 1, 0], fingers: [null, 3, 2, null, 1, null] },
      "Minor": { name: "Cm", positions: [-1, 3, 5, 5, 4, 3], fingers: [null, 1, 3, 4, 2, 1], baseFret: 3 },
      "7th": { name: "C7", positions: [-1, 3, 2, 3, 1, 0], fingers: [null, 3, 2, 4, 1, null] },
      "Major 7": { name: "Cmaj7", positions: [-1, 3, 2, 0, 0, 0], fingers: [null, 3, 2, null, null, null] },
    },
  },
  {
    root: "D",
    variations: {
      "Major": { name: "D", positions: [-1, -1, 0, 2, 3, 2], fingers: [null, null, null, 1, 3, 2] },
      "Minor": { name: "Dm", positions: [-1, -1, 0, 2, 3, 1], fingers: [null, null, null, 2, 3, 1] },
      "7th": { name: "D7", positions: [-1, -1, 0, 2, 1, 2], fingers: [null, null, null, 2, 1, 3] },
      "Major 7": { name: "Dmaj7", positions: [-1, -1, 0, 2, 2, 2], fingers: [null, null, null, 1, 1, 1] },
    },
  },
  {
    root: "E",
    variations: {
      "Major": { name: "E", positions: [0, 2, 2, 1, 0, 0], fingers: [null, 2, 3, 1, null, null] },
      "Minor": { name: "Em", positions: [0, 2, 2, 0, 0, 0], fingers: [null, 2, 3, null, null, null] },
      "7th": { name: "E7", positions: [0, 2, 0, 1, 0, 0], fingers: [null, 2, null, 1, null, null] },
      "Major 7": { name: "Emaj7", positions: [0, 2, 1, 1, 0, 0], fingers: [null, 3, 1, 2, null, null] },
    },
  },
  {
    root: "F",
    variations: {
      "Major": { name: "F", positions: [1, 3, 3, 2, 1, 1], fingers: [1, 3, 4, 2, 1, 1] },
      "Minor": { name: "Fm", positions: [1, 3, 3, 1, 1, 1], fingers: [1, 3, 4, 1, 1, 1] },
      "7th": { name: "F7", positions: [1, 3, 1, 2, 1, 1], fingers: [1, 3, 1, 2, 1, 1] },
      "Major 7": { name: "Fmaj7", positions: [1, 3, 2, 2, 1, 1], fingers: [1, 4, 2, 3, 1, 1] },
    },
  },
  {
    root: "G",
    variations: {
      "Major": { name: "G", positions: [3, 2, 0, 0, 0, 3], fingers: [2, 1, null, null, null, 3] },
      "Minor": { name: "Gm", positions: [3, 5, 5, 3, 3, 3], fingers: [1, 3, 4, 1, 1, 1], baseFret: 3 },
      "7th": { name: "G7", positions: [3, 2, 0, 0, 0, 1], fingers: [3, 2, null, null, null, 1] },
      "Major 7": { name: "Gmaj7", positions: [3, 2, 0, 0, 0, 2], fingers: [3, 1, null, null, null, 2] },
    },
  },
  {
    root: "A",
    variations: {
      "Major": { name: "A", positions: [-1, 0, 2, 2, 2, 0], fingers: [null, null, 1, 2, 3, null] },
      "Minor": { name: "Am", positions: [-1, 0, 2, 2, 1, 0], fingers: [null, null, 2, 3, 1, null] },
      "7th": { name: "A7", positions: [-1, 0, 2, 0, 2, 0], fingers: [null, null, 2, null, 1, null] },
      "Major 7": { name: "Amaj7", positions: [-1, 0, 2, 1, 2, 0], fingers: [null, null, 2, 1, 3, null] },
    },
  },
  {
    root: "B",
    variations: {
      "Major": { name: "B", positions: [-1, 2, 4, 4, 4, 2], fingers: [null, 1, 3, 3, 3, 1], baseFret: 2 },
      "Minor": { name: "Bm", positions: [-1, 2, 4, 4, 3, 2], fingers: [null, 1, 3, 4, 2, 1], baseFret: 2 },
      "7th": { name: "B7", positions: [-1, 2, 1, 2, 0, 2], fingers: [null, 2, 1, 3, null, 4] },
      "Major 7": { name: "Bmaj7", positions: [-1, 2, 4, 3, 4, 2], fingers: [null, 1, 3, 2, 4, 1], baseFret: 2 },
    },
  },
];

export const rootNotes = ["C", "D", "E", "F", "G", "A", "B"];
export const qualities = ["Major", "Minor", "7th", "Major 7"];
