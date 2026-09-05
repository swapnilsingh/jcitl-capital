import Image from "next/image";

type TeamCardProps = {
  name: string;
  role: string;
  image: string;
  bio?: string;
};

export function TeamCard({ name, role, image, bio }: TeamCardProps) {
  return (
    <article className="flex flex-col gap-3 rounded-2xl">
      <div className="group relative aspect-[4/5] w-[90%] overflow-hidden rounded-2xl border border-line bg-bg" >
        <Image
          src={image}
          alt={name}
          fill
          // Serve the original file untouched — no Next compression/re-encoding.
          unoptimized
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />

        {/* Gradient for legibility — strong at the base so text reads on any image */}
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black via-black/70 to-transparent" />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-black to-transparent" />

        {/* Overlaid text */}
        <div className="absolute inset-x-0 bottom-0 p-6">
          <h3 className="font-serif text-xl text-white">{name}</h3>
          <p className="mt-1 text-sm text-accent">{role}</p>
        </div>
      </div>

      {bio ? (
        <p className="text-left text-lg leading-relaxed text-fg-muted">
          {bio}
        </p>
      ) : null}
    </article>
  );
}
