type JsonLdProps = {
  data: object;
};

export const JsonLd = ({ data }: JsonLdProps) => (
  // eslint-disable-next-line react/no-danger
  <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, '\\u003c') }} />
);
