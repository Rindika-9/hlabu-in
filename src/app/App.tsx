import { useEffect, useMemo, useRef, useState } from "react";
import { ArrowRight, Moon, Music, Pause, Play, Search, ShieldCheck, Sun } from "lucide-react";
import { ChordSheet } from "./components/ChordSheet";
import { SongEditor } from "./components/SongEditor";
import { sampleSongs, Song } from "./data/songs";
import { getIntervalSteps, keys, transposeChord } from "./utils/nashville";

type Mode = "home" | "library" | "admin";

const STORAGE_KEY = "chord-app-custom-songs";
const THEME_KEY = "mizochords-theme";

const emptySong: Song = {
  title: "No songs yet",
  artist: "Add a song to get started",
  language: "Mizo",
  category: "Worship",
  genre: "Gospel",
  defaultKey: "G",
  lines: [],
};

function normalizeSong(song: Partial<Song>): Song {
  return {
    title: song.title || "Untitled song",
    artist: song.artist || "Unknown source",
    language: song.language || "Mizo",
    category: song.category || "Worship",
    genre: song.genre || "Gospel",
    defaultKey: song.defaultKey || "G",
    lines: song.lines || [],
  };
}

function transposeSong(song: Song, fromKey: string, toKey: string): Song {
  return {
    ...song,
    lines: song.lines.map(line => ({
      ...line,
      chords: line.chords.map(chord => ({
        ...chord,
        chord: transposeChord(chord.chord, fromKey, toKey),
      })),
    })),
  };
}

export default function App() {
  const [mode, setMode] = useState<Mode>("home");
  const [selectedSongIndex, setSelectedSongIndex] = useState(0);
  const [selectedChordFromLyrics, setSelectedChordFromLyrics] = useState<string | null>(null);
  const [customSongs, setCustomSongs] = useState<Song[]>([]);
  const [selectedKey, setSelectedKey] = useState("G");
  const [originalKey, setOriginalKey] = useState("G");
  const [showNashville, setShowNashville] = useState(false);
  const [fontSize] = useState(16);
  const [isScrolling, setIsScrolling] = useState(false);
  const [scrollSpeed, setScrollSpeed] = useState(2);
  const [query, setQuery] = useState("");
  const [showSearchResults, setShowSearchResults] = useState(false);
  const [theme, setTheme] = useState<"dark" | "light">("dark");
  const [selectedGenre, setSelectedGenre] = useState<string>("All");
  const scrollIntervalRef = useRef<number | null>(null);
  const searchRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (!stored) return;

    try {
      const parsedSongs = JSON.parse(stored) as Partial<Song>[];
      setCustomSongs(parsedSongs.map(normalizeSong));
    } catch (error) {
      console.error("Failed to load custom songs", error);
    }
  }, []);

  useEffect(() => {
    const storedTheme = localStorage.getItem(THEME_KEY);
    if (storedTheme === "light" || storedTheme === "dark") {
      setTheme(storedTheme);
    }
  }, []);

  useEffect(() => {
    const root = document.documentElement;
    if (theme === "dark") {
      root.classList.add("dark");
    } else {
      root.classList.remove("dark");
    }
    localStorage.setItem(THEME_KEY, theme);
  }, [theme]);

  useEffect(() => {
    if (!isScrolling) {
      if (scrollIntervalRef.current) {
        clearInterval(scrollIntervalRef.current);
        scrollIntervalRef.current = null;
      }
      return;
    }

    const pixelsPerTick = Math.max(0.2, scrollSpeed * 0.25);
    scrollIntervalRef.current = window.setInterval(() => {
      window.scrollBy({ top: pixelsPerTick, behavior: "auto" });
    }, 80);

    return () => {
      if (scrollIntervalRef.current) {
        clearInterval(scrollIntervalRef.current);
      }
    };
  }, [isScrolling, scrollSpeed]);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (searchRef.current && !searchRef.current.contains(event.target as Node)) {
        setShowSearchResults(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const allSongs = useMemo(() => [...sampleSongs, ...customSongs], [customSongs]);
  const baseSong = allSongs[selectedSongIndex] ?? allSongs[0] ?? emptySong;
  const currentSong = transposeSong(baseSong, originalKey, selectedKey);
  const transposeSteps = getIntervalSteps(originalKey, selectedKey);

  const filteredSongs = allSongs.filter(song => {
    const searchText = `${song.title} ${song.artist} ${song.language} ${song.category}`.toLowerCase();
    const matchesSearch = searchText.includes(query.trim().toLowerCase());
    const matchesGenre = selectedGenre === "All" || song.genre === selectedGenre;
    return matchesSearch && matchesGenre;
  });

  const suggestedQueries = useMemo(() => {
    const trimmedQuery = query.trim().toLowerCase();
    if (!trimmedQuery) return [];

    return allSongs
      .map(song => song.title)
      .filter(title => title.toLowerCase().includes(trimmedQuery))
      .filter((title, index, arr) => arr.indexOf(title) === index)
      .slice(0, 3);
  }, [allSongs, query]);

  const saveCustomSongs = (songs: Song[]) => {
    setCustomSongs(songs);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(songs));
  };

  const selectSong = (song: Song) => {
    const index = allSongs.findIndex(item => item === song);
    setSelectedSongIndex(Math.max(0, index));
    setSelectedChordFromLyrics(null);
    setOriginalKey(song.defaultKey);
    setSelectedKey(song.defaultKey);
    setMode("library");
    setShowSearchResults(false);
  };

  const handleSaveSong = (song: Song) => {
    const newSongs = [...customSongs, normalizeSong(song)];
    saveCustomSongs(newSongs);
    setSelectedSongIndex(sampleSongs.length + newSongs.length - 1);
    setSelectedChordFromLyrics(null);
    setOriginalKey(song.defaultKey);
    setSelectedKey(song.defaultKey);
    setMode("library");
  };

  return (
    <div className="min-h-screen bg-background text-foreground">
      <header className="sticky top-0 z-40 border-b border-border bg-background/95 backdrop-blur">
        <div className="mx-auto grid w-full max-w-7xl grid-cols-[auto_auto] items-center gap-4 px-4 py-4 sm:px-6 lg:grid-cols-[auto_minmax(260px,1fr)_auto] lg:px-8">
          <button onClick={() => setMode("home")} className="flex items-center gap-3 text-left">
            <span className="flex size-9 items-center justify-center rounded-lg bg-primary text-primary-foreground">
              <Music className="size-5" />
            </span>
            <span className="block text-lg font-semibold leading-none">HLABU.IN</span>
          </button>

          <div ref={searchRef} className="relative col-span-2 row-start-2 lg:col-span-1 lg:row-start-auto">
            <Search className="absolute left-4 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
            <input
              value={query}
              onChange={event => {
                setQuery(event.target.value);
                setShowSearchResults(event.target.value.trim().length > 0);
              }}
              onFocus={() => {
                if (query.trim()) setShowSearchResults(true);
              }}
              placeholder="Search artists or songs"
              className="w-full rounded-lg border border-border bg-secondary py-3 pl-11 pr-4 text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
            />
            {showSearchResults && query.trim() && (
              <div className="absolute left-0 right-0 top-[calc(100%+0.5rem)] z-50 overflow-hidden rounded-lg border border-border bg-card shadow-2xl">
                {suggestedQueries.length > 0 && (
                  <div className="border-b border-border px-4 py-3">
                    <div className="space-y-1">
                      {suggestedQueries.map(suggestion => (
                        <button
                          key={suggestion}
                          onClick={() => setQuery(suggestion)}
                          className="flex w-full items-center gap-3 rounded-md px-2 py-2 text-left text-sm text-muted-foreground hover:bg-secondary hover:text-foreground"
                        >
                          <Search className="size-4" />
                          {suggestion}
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                <div className="px-4 py-3">
                  <p className="mb-3 text-sm text-muted-foreground">Songs</p>
                  <div className="space-y-1">
                    {filteredSongs.slice(0, 8).map(song => (
                      <button
                        key={`${song.title}-${song.artist}`}
                        onClick={() => selectSong(song)}
                        className="flex w-full items-center gap-3 rounded-md px-2 py-2 text-left hover:bg-secondary"
                      >
                        <div className="flex size-9 items-center justify-center rounded-md bg-secondary text-xs font-semibold text-secondary-foreground">
                          {song.title.slice(0, 1)}
                        </div>
                        <div>
                          <div className="font-medium text-foreground">{song.title}</div>
                          <div className="text-sm text-muted-foreground">{song.artist}</div>
                        </div>
                      </button>
                    ))}
                    {filteredSongs.length === 0 && (
                      <div className="px-2 py-2 text-sm text-muted-foreground">No songs found.</div>
                    )}
                  </div>
                </div>
              </div>
            )}
          </div>

          <nav className="flex flex-wrap items-center justify-self-end gap-2">
            <button
              onClick={() => setTheme(current => (current === "dark" ? "light" : "dark"))}
              className="flex items-center gap-2 rounded-lg bg-secondary px-4 py-2 text-sm text-secondary-foreground"
              title={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
            >
              {theme === "dark" ? <Sun className="size-4" /> : <Moon className="size-4" />}
              {theme === "dark" ? "Light" : "Dark"}
            </button>
            <button
              onClick={() => setMode("admin")}
              className={`flex items-center gap-2 rounded-lg px-4 py-2 text-sm ${
                mode === "admin" ? "bg-primary text-primary-foreground" : "bg-secondary text-secondary-foreground"
              }`}
            >
              <ShieldCheck className="size-4" />
              Login
            </button>
          </nav>
        </div>
      </header>

      <main className="mx-auto w-full max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        {mode === "home" && (
          <div className="space-y-10">
            <section className="relative min-h-[42vh] overflow-hidden rounded-lg border border-border sm:min-h-[55vh] lg:min-h-[70vh]">
              <img
                src="https://images.unsplash.com/photo-1510915361894-db8b60106cb1?auto=format&fit=crop&w=1800&q=80"
                alt="Guitar on a stage"
                className="absolute inset-0 h-full w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-background via-background/80 to-background/25" />
              <div className="relative flex min-h-[42vh] max-w-3xl flex-col justify-end px-5 py-8 sm:min-h-[55vh] sm:px-8 sm:py-12 lg:min-h-[70vh] lg:justify-center lg:px-12 lg:py-16">
                <h1 className="text-3xl sm:text-5xl lg:text-6xl">HLABU</h1>
              </div>
            </section>

            <section className="grid gap-8 xl:grid-cols-[minmax(0,1fr)_380px] xl:items-start">
              <div className="space-y-4">
                <h2 className="text-2xl">Select Genre</h2>
                <button
                  onClick={() => {
                    setSelectedGenre("Gospel");
                    setMode("library");
                  }}
                  className="flex w-full items-center justify-between rounded-lg border border-border bg-card p-8 text-left transition-colors hover:bg-secondary"
                >
                  <div className="flex items-center gap-5">
                    <img
                      src="https://images.unsplash.com/photo-1507838153414-b4b713384a76?auto=format&fit=crop&w=200&q=80"
                      alt="Gospel"
                      className="size-16 rounded-lg object-cover"
                    />
                    <div>
                      <div className="text-2xl font-semibold text-foreground">Gospel</div>
                      <div className="mt-1 text-muted-foreground">
                        Kristian Hla Bu and KTP General Conference Hla Bu 2026
                      </div>
                      <div className="mt-4 flex flex-wrap gap-2">
                        <span className="rounded-md bg-secondary px-3 py-1 text-sm text-secondary-foreground">
                          Kristian Hla Bu
                        </span>
                        <span className="rounded-md bg-secondary px-3 py-1 text-sm text-secondary-foreground">
                          KTP General Conference Hla Bu 2026
                        </span>
                      </div>
                    </div>
                  </div>
                  <ArrowRight className="size-7 text-muted-foreground" />
                </button>
              </div>

              <aside className="self-start rounded-lg border border-border bg-card p-6">
                <h2 className="text-2xl">Recommended Songs</h2>
                <div className="mt-4 border-t border-border pt-3">
                  {allSongs.slice(0, 6).map((song, index) => (
                    <button
                      key={`${song.title}-${song.artist}-recommended`}
                      onClick={() => selectSong(song)}
                      className="grid w-full grid-cols-[28px_minmax(0,1fr)] items-start gap-3 border-b border-border py-3 text-left transition-colors last:border-b-0 hover:bg-secondary/40"
                    >
                      <div className="pt-0.5 text-sm text-muted-foreground">{index + 1}</div>
                      <div>
                        <div className="font-medium text-foreground">{song.title}</div>
                        <div className="mt-1 text-sm text-muted-foreground">{song.artist}</div>
                      </div>
                    </button>
                  ))}
                </div>
              </aside>
            </section>

            <div className="h-32 sm:h-40" aria-hidden="true" />
          </div>
        )}

        {mode === "library" && (
          <div className="space-y-8">
            <section className="border-b border-border pb-8">
              <div>
                <h1>{baseSong.title} chords</h1>
                <p className="mt-2 text-muted-foreground">by {baseSong.artist}</p>
                <div className="mt-6">
                  <div className="flex flex-wrap items-end gap-4">
                    <div>
                      <h3 className="mb-3 text-sm uppercase tracking-wide text-muted-foreground">Transpose</h3>
                      <div className="flex w-fit items-center gap-1.5 rounded-lg bg-secondary px-2 py-1.5">
                        <button
                          onClick={() => {
                            const currentIndex = keys.indexOf(selectedKey);
                            setSelectedKey(keys[(currentIndex - 1 + keys.length) % keys.length]);
                          }}
                          className="rounded-lg bg-muted px-3 py-1.5 text-secondary-foreground hover:bg-card"
                          title="Transpose down"
                        >
                          -
                        </button>
                        <span className="min-w-12 text-center text-sm font-semibold text-foreground">
                          {selectedKey}
                        </span>
                        <button
                          onClick={() => {
                            const currentIndex = keys.indexOf(selectedKey);
                            setSelectedKey(keys[(currentIndex + 1) % keys.length]);
                          }}
                          className="rounded-lg bg-muted px-3 py-1.5 text-secondary-foreground hover:bg-card"
                          title="Transpose up"
                        >
                          +
                        </button>
                      </div>
                    </div>

                    <div>
                      <h3 className="mb-3 text-sm uppercase tracking-wide text-muted-foreground">Nashville</h3>
                      <button
                        onClick={() => setShowNashville(current => !current)}
                        className={`rounded-lg px-4 py-2 text-sm font-medium transition-colors ${
                          showNashville
                            ? "bg-primary text-primary-foreground"
                            : "bg-secondary text-secondary-foreground hover:bg-muted"
                        }`}
                      >
                        {showNashville ? "On" : "Off"}
                      </button>
                    </div>

                    <div>
                      <h3 className="mb-3 text-sm uppercase tracking-wide text-muted-foreground">Autoscroll</h3>
                      <div className="flex flex-wrap items-center gap-2">
                        <button
                          onClick={() => setIsScrolling(current => !current)}
                          className={`flex items-center gap-2 rounded-lg px-4 py-2 text-sm font-medium transition-colors ${
                            isScrolling
                              ? "bg-primary text-primary-foreground"
                              : "bg-secondary text-secondary-foreground hover:bg-muted"
                          }`}
                        >
                          {isScrolling ? <Pause className="size-4" /> : <Play className="size-4" />}
                          {isScrolling ? "Stop" : "Start"}
                        </button>
                        <div className="flex items-center gap-2 rounded-lg bg-secondary px-3 py-2 text-sm text-secondary-foreground">
                          <span>Speed</span>
                          <button
                            onClick={() => setScrollSpeed(speed => Math.max(1, speed - 1))}
                            className="rounded-lg bg-muted px-2 py-1 hover:bg-card"
                            title="Decrease speed"
                          >
                            -
                          </button>
                          <span>{scrollSpeed}</span>
                          <button
                            onClick={() => setScrollSpeed(speed => Math.min(10, speed + 1))}
                            className="rounded-lg bg-muted px-2 py-1 hover:bg-card"
                            title="Increase speed"
                          >
                            +
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </section>

            <section>
              <div className="min-w-0">
                <ChordSheet
                  title={currentSong.title}
                  artist={currentSong.artist}
                  lines={currentSong.lines}
                  onChordClick={setSelectedChordFromLyrics}
                  selectedKey={selectedKey}
                  showNashville={showNashville}
                  fontSize={fontSize}
                />
              </div>
            </section>
          </div>
        )}

        {mode === "admin" && (
          <section className="rounded-lg border border-border bg-card p-5 sm:p-8">
            <SongEditor onSave={handleSaveSong} onCancel={() => setMode("library")} />
          </section>
        )}
      </main>
    </div>
  );
}
