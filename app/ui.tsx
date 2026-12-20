import Image from "next/image";
import americano from "../assets/drinks/americano.png";
import cappuccino from "../assets/drinks/cappuccino.png";
import gula from "../assets/drinks/gula-aren.png";
import mont from "../assets/drinks/mont-blanc.png";
import latte from "../assets/drinks/latte.png";
import cream from "../assets/drinks/cream.png";
import { type Item, type Lang, price, translate } from "./data";
const cups: Record<string, typeof gula> = {
  americano,
  cappuccino,
  "gula-aren": gula,
  "mont-blanc": mont,
  latte,
  cream,
};
export function Art({ p }: { p: Item }) {
  if (p.image)
    return (
      <Image
        className="cup"
        alt=""
        src={cups[p.image]}
        sizes="(max-width:740px) 220px, 320px"
      />
    );
  return (
    <svg
      className="cup"
      viewBox="0 0 180 180"
      fill="#B86447"
      stroke="#F3BC84"
      strokeWidth="4"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {p.category === 3 ? (
        <g transform="rotate(-15 90 90)">
          <path d="M48 69 Q13 89 22 139 Q25 146 59 116 L94 98 125 116 Q160 149 159 134 Q162 86 131 69Z" />
          <path d="M87 56 Q60 43 36 76 L54 120 89 101 126 120 144 76 Q116 44 87 56" />
          <path d="M60 55 Q90 35 120 55 L105 108 Q90 115 75 108Z" />
        </g>
      ) : (
        <g>
          <path
            fill="#F3BC84"
            d="M55 103 33 51 48 45 68 90 61 31 77 29 85 83 90 48 106 50 105 83 119 32 135 37 119 90 138 58 151 64 126 112Z"
          />
          <path d="M37 76 Q92 114 144 76 L127 150 H54Z" />
          <circle cx="91" cy="119" r="12" />
        </g>
      )}
    </svg>
  );
}
export function Cards({ items, l }: { items: Item[]; l: Lang }) {
  return (
    <div className="grid">
      {items.map((p) => (
        <a key={p.id} className="card" href={`/${l}/menu/${p.id}`}>
          <Art p={p} />
          <h3>{p.name}</h3>
          <p>{p.description}</p>
          <div className="row">
            <strong>{price(p, l)}</strong>
            <span className="btn outline">
              {translate(l)("Lihat Detail", "View Details")}
            </span>
          </div>
        </a>
      ))}
    </div>
  );
}
