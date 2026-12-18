// Renders one or more JSON-LD blocks. Null entries are skipped.
export default function JsonLd({ data }: { data: (object | null)[] }) {
  return (
    <>
      {data
        .filter((d): d is object => d !== null)
        .map((d, i) => (
          <script
            key={i}
            type="application/ld+json"
            // escape "<" so the JSON can never close the script tag
            dangerouslySetInnerHTML={{ __html: JSON.stringify(d).replace(/</g, '\\u003c') }}
          />
        ))}
    </>
  );
}
