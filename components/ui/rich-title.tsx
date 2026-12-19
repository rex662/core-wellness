/** "The Ritual *Box*": renders the last word (or a given tail) in the italic cut, per the design's headline pattern. */
export function RichTitle({ text, italic }: { text: string; italic?: string }) {
  const tail = italic ?? text.split(" ").slice(-1)[0];
  const idx = text.lastIndexOf(tail);
  if (idx <= 0) return <>{text}</>;
  return (
    <>
      {text.slice(0, idx)}
      <em className="italic font-normal">{tail}</em>
      {text.slice(idx + tail.length)}
    </>
  );
}
