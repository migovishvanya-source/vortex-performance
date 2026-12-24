export function SectionHeading({ children, id }) {
  return (
    <h2 className="type-section-title" id={id}>
      {children}
    </h2>
  );
}
