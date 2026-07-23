import { useEffect, useState } from "react";
import type { BusinessesConfig } from "../types/business";
import { resolvePublicUrl } from "../utils/publicUrl";
import { BusinessCard } from "./BusinessCard";

export function BusinessGrid() {
  const [businesses, setBusinesses] = useState<BusinessesConfig["businesses"]>(
    [],
  );
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetch(resolvePublicUrl("businesses.json"))
      .then((response) => {
        if (!response.ok) {
          throw new Error("Failed to load businesses");
        }

        return response.json() as Promise<BusinessesConfig>;
      })
      .then((data) => {
        setBusinesses(data.businesses);
      })
      .catch((err: unknown) => {
        setError(err instanceof Error ? err.message : "Unknown error");
      })
      .finally(() => {
        setLoading(false);
      });
  }, []);

  if (loading) {
    return (
      <p className="py-12 text-center text-slate-600">Loading businesses...</p>
    );
  }

  if (error) {
    return <p className="py-12 text-center text-red-600">{error}</p>;
  }

  return (
    <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
      {businesses.map((business) => (
        <BusinessCard key={business.id} business={business} />
      ))}
    </div>
  );
}
