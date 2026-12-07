import Image from "next/image";
import { ArrowUpRight, Cable, CircuitBoard, Cpu, Code2, Gauge, Layers3, RadioTower, ShieldCheck, Wrench } from "lucide-react";

const iconMap = {
  cable: Cable,
  circuit: CircuitBoard,
  cpu: Cpu,
  code: Code2,
  gauge: Gauge,
  layers: Layers3,
  radio: RadioTower,
  shield: ShieldCheck,
  wrench: Wrench,
};

type IconName = keyof typeof iconMap;

export function Eyebrow({ children }: { children: React.ReactNode }) {
  return <div className="eyebrow"><span className="eyebrow-line" />{children}</div>;
}

export function SectionHeading({
  eyebrow,
  title,
  text,
  link,
}: {
  eyebrow?: string;
  title: string;
  text?: string;
  link?: { label: string; href: string };
}) {
  return (
    <div className="section-heading">
      <div>
        {eyebrow && <Eyebrow>{eyebrow}</Eyebrow>}
        <h2>{title}</h2>
        {text && <p>{text}</p>}
      </div>
      {link && <a className="text-link" href={link.href}>{link.label}<ArrowUpRight size={16} aria-hidden="true" /></a>}
    </div>
  );
}

export function ImageFigure({
  src,
  alt,
  caption,
  sizes = "(max-width: 820px) 100vw, 50vw",
  label = caption ? null : "Concept illustration",
  className = "",
}: {
  src: string;
  alt: string;
  caption?: string;
  sizes?: string;
  label?: string | null;
  className?: string;
}) {
  return (
    <figure className={`image-figure ${className}`}>
      <div className="image-frame">
        <Image src={src} alt={alt} fill sizes={sizes} />
        {label && <span className="image-disclosure">{label}</span>}
      </div>
      {caption && <figcaption>{caption}</figcaption>}
    </figure>
  );
}

export function CapabilityCard({
  icon,
  number,
  title,
  text,
  items,
}: {
  icon: IconName;
  number: string;
  title: string;
  text: string;
  items: string[];
}) {
  const Icon = iconMap[icon];
  return (
    <article className="capability-card">
      <div className="capability-top"><span>{number}</span><Icon size={23} strokeWidth={1.5} /></div>
      <h3>{title}</h3>
      <p>{text}</p>
      <div className="tag-list">{items.map((item) => <span key={item}>{item}</span>)}</div>
    </article>
  );
}
