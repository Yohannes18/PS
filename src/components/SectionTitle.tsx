interface Props {
  index: string;
  title: string;
  accent?: "green" | "red";
}

export default function SectionTitle({ index, title, accent = "green" }: Props) {
  return (
    <h2 className="mb-8 text-xl tracking-widest text-text-primary">
      <span className={accent === "green" ? "text-green" : "text-red"}>{index}.</span> {title}
    </h2>
  );
}
