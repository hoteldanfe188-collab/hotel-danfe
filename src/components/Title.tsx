/** A heading in two parts. The part after "|" is set in italics, as in the hotel's name. */
export function Title({ text, as: Tag = "h2", id }: { text: string; as?: "h1" | "h2"; id?: string }) {
  const [first, ...rest] = text.split("|"), second = rest.join("|").trim();
  return <Tag id={id}>{first.trim()}{second && <> <em>{second}</em></>}</Tag>;
}
