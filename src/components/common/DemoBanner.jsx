import React from "react";
import { isDemoMode } from "../utils/ApiService";

const DemoBanner = () => {
  if (!isDemoMode) return null;

  return (
    <div
      role="status"
      className="bg-warning text-dark small rounded shadow px-3 py-2"
      style={{
        position: "fixed",
        right: 12,
        bottom: 12,
        maxWidth: "22rem",
        zIndex: 1000,
        pointerEvents: "none",
      }}
    >
      <strong>Demo mode: sample data only.</strong> Sign in as admin@example.com
      or user@example.com with any password. Set VITE_API_URL to connect the
      real backend.
    </div>
  );
};

export default DemoBanner;
