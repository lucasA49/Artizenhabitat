type JsonLdProps = { data: object | object[] };

/** Données structurées schema.org (échappement anti-XSS inclus). */
export function JsonLd({ data }: JsonLdProps) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}
