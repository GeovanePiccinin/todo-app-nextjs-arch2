import { JSX } from "react";

export default function Loading(): JSX.Element {
  return (
    <div className="p-6 max-w-xl mx-auto">
      <div className="animate-pulse flex flex-col gap-3">
        {Array.from({ length: 5 }).map((_, i) => (
          <div key={i} className="h-12 bg-gray-300 rounded" />
        ))}
      </div>
    </div>
  );
}
