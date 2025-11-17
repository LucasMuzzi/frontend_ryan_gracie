"use client";

interface BeltProps {
  height?: string;
}

export function Belt({ height = "h-8" }: BeltProps) {
  return (
    <div
      className={`w-full ${height} bg-linear-to-b from-neutral-900 to-black relative shadow-inner border border-neutral-800 overflow-hidden z-500`}
    >
      {/* ponta vermelha com faixas brancas */}
      <div className="absolute right-0 top-0 h-full flex">
        <div className="w-1.5 bg-white" />
        <div className="w-20 bg-red-700" />
        <div className="w-1.5 bg-white" />
      </div>
    </div>
  );
}
