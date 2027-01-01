const values = [
  { label: "Clean Energy", path: "M12 4v2M12 18v2M4 12h2M18 12h2M6.3 6.3l1.4 1.4M16.3 16.3l1.4 1.4M6.3 17.7l1.4-1.4M16.3 7.7l1.4-1.4M12 8.5a3.5 3.5 0 1 0 0 7 3.5 3.5 0 0 0 0-7z" },
  { label: "Quality Products", path: "M12 3l8 4.5v9L12 21l-8-4.5v-9L12 3zM4 7.5l8 4.5 8-4.5M12 12v9" },
  { label: "Expert Installation", path: "M14.5 5.5a4 4 0 0 0-5 5L4 16l4 4 5.5-5.5a4 4 0 0 0 5-5L16 12l-4-4 2.500-2.500z" },
];

export function ValueStrip() {
  return (
    <div className="bg-blue-700 text-white">
      <ul className="container-page grid divide-white/20 max-sm:divide-y sm:grid-cols-3 sm:divide-x">
        {values.map((v) => (
          <li key={v.label} className="flex items-center gap-3 py-4 sm:justify-center sm:py-6">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
              <path d={v.path} />
            </svg>
            <span className="font-heading text-[15px] font-semibold">{v.label}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
