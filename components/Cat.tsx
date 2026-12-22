// The original drawing sizes, so the page saves the right space while loading.
const sizes = {
  "cat-sitting": { width: 104, height: 121 },
  "cat-on-terminal": { width: 192, height: 160 },
  "cat-laptop": { width: 112, height: 106 },
  "cat-404": { width: 180, height: 62 },
};

type CatProps = {
  name: keyof typeof sizes;
  className?: string;
};

// Decorative only, so the alt text is empty and screen readers skip it.
export default function Cat({ name, className }: CatProps) {
  return (
    // eslint-disable-next-line @next/next/no-img-element -- SVGs need no image optimization
    <img
      src={`/illustrations/${name}.svg`}
      alt=""
      width={sizes[name].width}
      height={sizes[name].height}
      className={className}
    />
  );
}
