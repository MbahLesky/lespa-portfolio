/** Structured data for search engines. Renders nothing visible. */
export function JsonLd({ data }) {
  return (
    <script
      type="application/ld+json"
      // Escaping "<" keeps any text in the data from closing the script tag.
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}
