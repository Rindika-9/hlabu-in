import { useState } from "react";
import { Plus, Save, Trash2 } from "lucide-react";
import { ChordLine, Song, SongCategory, SongLanguage } from "../data/songs";
import { keys } from "../utils/nashville";

const languages: SongLanguage[] = ["Mizo", "English", "Other"];
const categories: SongCategory[] = ["Worship", "Gospel", "Practice", "Classic", "Other"];

interface SongEditorProps {
  onSave: (song: Song) => void;
  onCancel: () => void;
}

export function SongEditor({ onSave, onCancel }: SongEditorProps) {
  const [title, setTitle] = useState("");
  const [artist, setArtist] = useState("");
  const [language, setLanguage] = useState<SongLanguage>("Mizo");
  const [category, setCategory] = useState<SongCategory>("Worship");
  const [defaultKey, setDefaultKey] = useState("G");
  const [lines, setLines] = useState<ChordLine[]>([
    { chords: [{ position: 0, chord: "G" }], lyrics: "" },
  ]);
  const [chordInputs, setChordInputs] = useState<Record<number, { chord: string; position: string }>>({});

  const addLine = () => {
    setLines([...lines, { chords: [], lyrics: "" }]);
  };

  const removeLine = (index: number) => {
    setLines(lines.filter((_, i) => i !== index));
  };

  const updateLyrics = (index: number, lyrics: string) => {
    const newLines = [...lines];
    newLines[index] = { ...newLines[index], lyrics };
    setLines(newLines);
  };

  const setChordInputForLine = (lineIndex: number, chord: string, position: string) => {
    setChordInputs({
      ...chordInputs,
      [lineIndex]: { chord, position },
    });
  };

  const addChord = (lineIndex: number) => {
    const input = chordInputs[lineIndex] || { chord: "", position: "" };
    const position = Number.parseInt(input.position, 10);
    const chord = input.chord.trim();

    if (!chord || Number.isNaN(position)) return;

    const newLines = [...lines];
    const existingChordIndex = newLines[lineIndex].chords.findIndex(item => item.position === position);

    if (existingChordIndex >= 0) {
      newLines[lineIndex].chords[existingChordIndex].chord = chord;
    } else {
      newLines[lineIndex].chords.push({ position, chord });
      newLines[lineIndex].chords.sort((a, b) => a.position - b.position);
    }

    setLines(newLines);
    setChordInputForLine(lineIndex, "", "");
  };

  const removeChord = (lineIndex: number, chordIndex: number) => {
    const newLines = [...lines];
    newLines[lineIndex].chords = newLines[lineIndex].chords.filter((_, i) => i !== chordIndex);
    setLines(newLines);
  };

  const handleSave = () => {
    if (!title.trim() || !artist.trim()) {
      alert("Please enter song title and artist.");
      return;
    }

    onSave({
      title: title.trim(),
      artist: artist.trim(),
      language,
      category,
      defaultKey,
      lines: lines.filter(line => line.lyrics.trim() || line.chords.length > 0),
    });

    setTitle("");
    setArtist("");
    setLanguage("Mizo");
    setCategory("Worship");
    setDefaultKey("G");
    setLines([{ chords: [], lyrics: "" }]);
    setChordInputs({});
  };

  return (
    <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(320px,420px)]">
      <div className="space-y-6">
        <div>
          <p className="mb-2 text-sm uppercase tracking-wide text-muted-foreground">Login</p>
          <h2>Add song with chords</h2>
          <p className="mt-2 text-muted-foreground">
            Add Mizo and English songs with original key, category, lyrics, and chord positions.
          </p>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          <label className="block">
            <span className="mb-2 block text-sm uppercase tracking-wide text-muted-foreground">Song title</span>
            <input
              type="text"
              value={title}
              onChange={event => setTitle(event.target.value)}
              placeholder="Example: Ka Pa Pathian"
              className="w-full rounded-md border border-border bg-background px-4 py-3 text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
            />
          </label>

          <label className="block">
            <span className="mb-2 block text-sm uppercase tracking-wide text-muted-foreground">Artist / source</span>
            <input
              type="text"
              value={artist}
              onChange={event => setArtist(event.target.value)}
              placeholder="Artist, church, or collection"
              className="w-full rounded-md border border-border bg-background px-4 py-3 text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
            />
          </label>

          <label className="block">
            <span className="mb-2 block text-sm uppercase tracking-wide text-muted-foreground">Language</span>
            <select
              value={language}
              onChange={event => setLanguage(event.target.value as SongLanguage)}
              className="w-full rounded-md border border-border bg-background px-4 py-3 text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
            >
              {languages.map(item => (
                <option key={item}>{item}</option>
              ))}
            </select>
          </label>

          <label className="block">
            <span className="mb-2 block text-sm uppercase tracking-wide text-muted-foreground">Category</span>
            <select
              value={category}
              onChange={event => setCategory(event.target.value as SongCategory)}
              className="w-full rounded-md border border-border bg-background px-4 py-3 text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
            >
              {categories.map(item => (
                <option key={item}>{item}</option>
              ))}
            </select>
          </label>
        </div>

        <div>
          <h3 className="mb-3 uppercase tracking-wide text-muted-foreground">Original key</h3>
          <div className="flex flex-wrap gap-2">
            {keys.map(key => (
              <button
                key={key}
                onClick={() => setDefaultKey(key)}
                className={`rounded-md px-4 py-2 transition-colors ${
                  defaultKey === key
                    ? "bg-primary text-primary-foreground"
                    : "bg-secondary text-secondary-foreground hover:bg-muted"
                }`}
              >
                {key}
              </button>
            ))}
          </div>
        </div>

        <div className="rounded-md bg-secondary p-4 text-sm text-secondary-foreground">
          Use positions like character spacing: position 0 means the chord appears at the start of the line,
          position 12 places it after about twelve characters. This keeps the sheet readable for beginners.
        </div>

        <div className="space-y-4">
          <div className="flex items-center justify-between gap-3">
            <h3 className="uppercase tracking-wide text-muted-foreground">Lyrics and chords</h3>
            <button
              onClick={addLine}
              className="flex items-center gap-2 rounded-md bg-secondary px-3 py-2 text-sm text-secondary-foreground transition-colors hover:bg-muted"
            >
              <Plus className="size-4" />
              Add line
            </button>
          </div>

          {lines.map((line, lineIndex) => {
            const currentInput = chordInputs[lineIndex] || { chord: "", position: "" };

            return (
              <div key={lineIndex} className="space-y-3 rounded-md border border-border bg-card p-4">
                <div className="flex flex-wrap gap-2">
                  {line.chords.map((chord, chordIndex) => (
                    <button
                      key={`${chord.chord}-${chord.position}`}
                      onClick={() => removeChord(lineIndex, chordIndex)}
                      className="rounded-md bg-primary px-2 py-1 font-mono text-sm text-primary-foreground"
                      title="Remove chord"
                    >
                      {chord.chord} @{chord.position}
                    </button>
                  ))}
                </div>

                <input
                  type="text"
                  value={line.lyrics}
                  onChange={event => updateLyrics(lineIndex, event.target.value)}
                  placeholder="Type one lyric line"
                  className="w-full rounded-md border border-border bg-background px-3 py-2 font-mono text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                />

                <div className="grid gap-2 sm:grid-cols-[minmax(100px,160px)_minmax(90px,120px)_auto_auto]">
                  <input
                    type="text"
                    value={currentInput.chord}
                    onChange={event => setChordInputForLine(lineIndex, event.target.value, currentInput.position)}
                    placeholder="Chord"
                    className="rounded-md border border-border bg-background px-3 py-2 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                  />
                  <input
                    type="number"
                    min={0}
                    value={currentInput.position}
                    onChange={event => setChordInputForLine(lineIndex, currentInput.chord, event.target.value)}
                    onKeyDown={event => {
                      if (event.key === "Enter") addChord(lineIndex);
                    }}
                    placeholder="Pos"
                    className="rounded-md border border-border bg-background px-3 py-2 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                  />
                  <button
                    onClick={() => addChord(lineIndex)}
                    className="rounded-md bg-primary px-3 py-2 text-sm text-primary-foreground hover:bg-primary/90"
                  >
                    Add chord
                  </button>
                  <button
                    onClick={() => removeLine(lineIndex)}
                    className="flex items-center justify-center rounded-md bg-secondary px-3 py-2 text-sm text-secondary-foreground hover:bg-muted"
                    title="Remove line"
                  >
                    <Trash2 className="size-4" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        <div className="flex flex-col gap-3 sm:flex-row">
          <button
            onClick={handleSave}
            className="flex flex-1 items-center justify-center gap-2 rounded-md bg-primary px-6 py-3 text-primary-foreground transition-colors hover:bg-primary/90"
          >
            <Save className="size-4" />
            Save song
          </button>
          <button
            onClick={onCancel}
            className="rounded-md bg-secondary px-6 py-3 text-secondary-foreground transition-colors hover:bg-muted"
          >
            Back to library
          </button>
        </div>
      </div>

      <aside className="rounded-md border border-border bg-card p-5 lg:sticky lg:top-6">
        <p className="mb-2 text-sm uppercase tracking-wide text-muted-foreground">Preview</p>
        <h2>{title || "New song"}</h2>
        <p className="text-muted-foreground">{artist || "Artist / source"}</p>
        <div className="mt-4 flex flex-wrap gap-2 text-sm">
          <span className="rounded-md bg-secondary px-2 py-1 text-secondary-foreground">{language}</span>
          <span className="rounded-md bg-secondary px-2 py-1 text-secondary-foreground">{category}</span>
          <span className="rounded-md bg-secondary px-2 py-1 text-secondary-foreground">Key {defaultKey}</span>
        </div>
        <div className="mt-6 space-y-4 overflow-x-auto font-mono text-sm">
          {lines.map((line, lineIndex) => (
            <div key={lineIndex} className="min-w-80">
              <div className="relative h-5 leading-5">
                {line.chords.map(chord => (
                  <span
                    key={`${chord.chord}-${chord.position}`}
                    className="absolute top-0 font-semibold text-primary"
                    style={{ left: `${chord.position * 0.6}ch` }}
                  >
                    {chord.chord}
                  </span>
                ))}
              </div>
              <div>{line.lyrics || <span className="text-muted-foreground">Empty lyric line</span>}</div>
            </div>
          ))}
        </div>
      </aside>
    </div>
  );
}
