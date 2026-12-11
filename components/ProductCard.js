import Link from "next/link";
import Image from "next/image";

export default function ProductCard({ p, more = true, variant }) {
  const image = variant?.image ?? p.images[0];
  const name = variant ? `${p.name} ${variant.code}` : p.name;

  return (
    <Link className="card pc" data-reveal href={`/products/${p.slug}`}>
      <div className="ph">
        {image && (
          <Image
            src={image}
            alt={name}
            width={400}
            height={300}
            loading="lazy"
            style={{ objectFit: "contain", width: "100%", height: "100%" }}
          />
        )}
      </div>
      <span className="tag">{variant?.code ?? p.code}</span>
      <h3>{name}</h3>
      <p>{variant?.description ?? p.description}</p>
      {more && (
        <div className="more">
          View details <span aria-hidden="true">→</span>
        </div>
      )}
    </Link>
  );
}
