import { getKeyChords } from "../utils/nashville";

interface NashvilleReferenceProps {
  selectedKey: string;
}

export function NashvilleReference({ selectedKey }: NashvilleReferenceProps) {
  const keyChords = getKeyChords(selectedKey);
  const romanNumerals = ["I", "ii", "iii", "IV", "V", "vi", "vii dim"];
  const numbers = ["1", "2", "3", "4", "5", "6", "7"];

  return (
    <section className="rounded-md border border-border bg-card p-5">
      <h3 className="mb-4 uppercase tracking-wide text-muted-foreground">
        Nashville Numbers in {selectedKey}
      </h3>
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-7">
        {keyChords.map((chord, idx) => (
          <div
            key={idx}
            className="flex min-h-24 flex-col items-center justify-center gap-2 rounded-md bg-secondary p-3 text-center"
          >
            <div className="font-mono text-sm font-semibold text-primary">
              {numbers[idx]}
            </div>
            <div className="text-xs text-muted-foreground">
              {romanNumerals[idx]}
            </div>
            <div className="font-semibold text-foreground">
              {chord}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
