export function Lip({ colour, rise }: { colour: string; rise?: boolean }) {
  return (
    <svg className="lip" data-lip={rise ? "rise" : ""} aria-hidden="true">
      <path style={{ fill: colour }} d="" />
    </svg>
  );
}
