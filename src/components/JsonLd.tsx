/**
 * Renders a JSON-LD structured-data block. This outputs an invisible
 * <script type="application/ld+json"> — it adds no visible page content and
 * does not affect layout; it only feeds search engines machine-readable data.
 */
export function JsonLd({ data }: { data: object | object[] }) {
  return (
    <script
      type="application/ld+json"
      // Structured data is trusted, first-party, and static.
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}
