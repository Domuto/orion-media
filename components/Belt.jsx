/**
 * Orion's Belt — the site's signature mark.
 * Three diamonds set on the constellation's real slight diagonal.
 */
export default function Belt({ large = false }) {
  return (
    <span className={large ? "belt belt--lg" : "belt"} aria-hidden="true">
      <i />
      <i />
      <i />
    </span>
  );
}
