import type { Business } from "../types/business";
import { trackBusinessClick } from "../utils/analytics";
import { resolvePublicUrl } from "../utils/publicUrl";

type BusinessCardProps = {
  business: Business;
};

export function BusinessCard({ business }: BusinessCardProps) {
  const href =
    business.type === "website" ? business.link : `tel:${business.phone}`;

  const externalProps =
    business.type === "website"
      ? { target: "_blank" as const, rel: "noopener noreferrer" }
      : {};

  const handleClick = () => {
    trackBusinessClick(business);
  };

  return (
    <a
      href={href}
      {...externalProps}
      onClick={handleClick}
      className="group block overflow-hidden rounded-xl shadow-md transition-all duration-200 hover:scale-[1.02] hover:shadow-xl active:scale-[0.98] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
    >
      <div className="relative aspect-[4/3] w-full">
        <img
          src={resolvePublicUrl(business.imageUrl)}
          alt={business.name}
          className="h-full w-full object-cover"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />
        <div className="absolute inset-x-0 bottom-0 flex min-h-11 items-end p-4">
          <h2 className="text-lg font-semibold text-white drop-shadow-sm sm:text-xl">
            {business.name}
          </h2>
        </div>
      </div>
    </a>
  );
}
