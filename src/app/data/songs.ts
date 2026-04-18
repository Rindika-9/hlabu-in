export type SongLanguage = "Mizo" | "English" | "Other";
export type SongCategory = "Worship" | "Gospel" | "Practice" | "Classic" | "Other";

export interface ChordLine {
  chords: { position: number; chord: string }[];
  lyrics: string;
}

export interface Song {
  title: string;
  artist: string;
  language: SongLanguage;
  category: SongCategory;
  genre: string;
  defaultKey: string;
  lines: ChordLine[];
}

export const sampleSongs: Song[] = [
  {
    title: "Ka Pa Pathian",
    artist: "Mizo worship",
    language: "Mizo",
    category: "Worship",
    genre: "Gospel",
    defaultKey: "G",
    lines: [
      {
        chords: [
          { position: 0, chord: "G" },
          { position: 16, chord: "D" },
        ],
        lyrics: "Ka Pa Pathian, ka ring che",
      },
      {
        chords: [
          { position: 0, chord: "Em" },
          { position: 18, chord: "C" },
        ],
        lyrics: "Ka nun zawng zawng i kutah",
      },
      {
        chords: [
          { position: 0, chord: "G" },
          { position: 14, chord: "D" },
          { position: 28, chord: "G" },
        ],
        lyrics: "I hmangaihna ka fak zel ang",
      },
    ],
  },
  {
    title: "Perfect",
    artist: "Ed Sheeran",
    language: "English",
    category: "Practice",
    genre: "English Songs",
    defaultKey: "G",
    lines: [
      {
        chords: [
          { position: 0, chord: "G" },
          { position: 22, chord: "Em" },
        ],
        lyrics: "I found a love for me",
      },
      {
        chords: [
          { position: 0, chord: "C" },
          { position: 17, chord: "D" },
        ],
        lyrics: "Darling just dive right in, follow my lead",
      },
      {
        chords: [
          { position: 0, chord: "G" },
          { position: 17, chord: "Em" },
        ],
        lyrics: "Well I found a girl beautiful and sweet",
      },
      {
        chords: [
          { position: 0, chord: "C" },
          { position: 23, chord: "D" },
        ],
        lyrics: "I never knew you were the someone waiting for me",
      },
      {
        chords: [],
        lyrics: "",
      },
      {
        chords: [{ position: 0, chord: "G" }],
        lyrics: "Cause we were just kids when we fell in love",
      },
      {
        chords: [
          { position: 0, chord: "Em" },
          { position: 17, chord: "C" },
          { position: 30, chord: "G" },
          { position: 40, chord: "D" },
        ],
        lyrics: "Not knowing what it was, I will not give you up this time",
      },
    ],
  },
  {
    title: "Wonderwall",
    artist: "Oasis",
    language: "English",
    category: "Classic",
    genre: "English Songs",
    defaultKey: "E",
    lines: [
      {
        chords: [
          { position: 0, chord: "Em" },
          { position: 12, chord: "G" },
        ],
        lyrics: "Today is gonna be the day",
      },
      {
        chords: [
          { position: 0, chord: "D" },
          { position: 22, chord: "A7sus4" },
        ],
        lyrics: "That they're gonna throw it back to you",
      },
      {
        chords: [
          { position: 0, chord: "Em" },
          { position: 12, chord: "G" },
        ],
        lyrics: "By now you should've somehow",
      },
      {
        chords: [
          { position: 0, chord: "D" },
          { position: 17, chord: "A7sus4" },
        ],
        lyrics: "Realized what you gotta do",
      },
      {
        chords: [
          { position: 0, chord: "Em" },
          { position: 17, chord: "G" },
          { position: 28, chord: "D" },
          { position: 45, chord: "A7sus4" },
        ],
        lyrics: "I don't believe that anybody feels the way I do",
      },
    ],
  },
];
