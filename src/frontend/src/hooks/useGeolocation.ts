import { useCallback, useEffect, useState } from "react";

interface GeolocationState {
  address: string;
  loading: boolean;
  error: string | null;
  refresh: () => void;
}

const DEFAULT_ADDRESS = "123 Main St, New York, NY";

async function reverseGeocode(lat: number, lng: number): Promise<string> {
  try {
    const res = await fetch(
      `https://nominatim.openstreetmap.org/reverse?format=json&lat=${lat}&lon=${lng}`,
      { headers: { "Accept-Language": "en" } },
    );
    if (!res.ok) throw new Error("Geocode failed");
    const data = (await res.json()) as {
      address?: {
        road?: string;
        house_number?: string;
        suburb?: string;
        city?: string;
        state?: string;
      };
    };
    const a = data.address ?? {};
    const parts = [
      a.house_number && a.road ? `${a.house_number} ${a.road}` : a.road,
      a.suburb,
      a.city,
      a.state,
    ].filter(Boolean);
    return parts.length
      ? parts.slice(0, 3).join(", ")
      : `${lat.toFixed(3)}, ${lng.toFixed(3)}`;
  } catch {
    return `${lat.toFixed(3)}, ${lng.toFixed(3)}`;
  }
}

export function useGeolocation(): GeolocationState {
  const [address, setAddress] = useState<string>(() => {
    return localStorage.getItem("zapmart_address") ?? DEFAULT_ADDRESS;
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchLocation = useCallback(() => {
    if (!navigator.geolocation) {
      setError("Geolocation not supported");
      return;
    }
    setLoading(true);
    setError(null);
    navigator.geolocation.getCurrentPosition(
      async (pos) => {
        const resolved = await reverseGeocode(
          pos.coords.latitude,
          pos.coords.longitude,
        );
        setAddress(resolved);
        localStorage.setItem("zapmart_address", resolved);
        setLoading(false);
      },
      (err) => {
        setError(err.message);
        setLoading(false);
      },
      { timeout: 8000, maximumAge: 300_000 },
    );
  }, []);

  useEffect(() => {
    // Only auto-fetch if no saved address
    if (!localStorage.getItem("zapmart_address")) {
      fetchLocation();
    }
  }, [fetchLocation]);

  return { address, loading, error, refresh: fetchLocation };
}
