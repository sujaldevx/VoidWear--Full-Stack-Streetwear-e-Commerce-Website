'use client';

interface Props {
  sizes: string[];
  stock: Record<string, number>;
  selected: string | null;
  onSelect: (size: string) => void;
}

export default function SizeSelector({ sizes, stock, selected, onSelect }: Props) {
  return (
    <div>
      <div className="flex items-center justify-between mb-3">
        <p className="text-xs tracking-widest uppercase text-[#6b6b6b]">Size</p>
        {selected && (
          <p className="text-xs font-mono text-[#c8a96e]">
            {(stock[selected] ?? 0) > 0 ? `${stock[selected]} left` : 'Sold out'}
          </p>
        )}
      </div>
      <div className="flex gap-2 flex-wrap">
        {sizes.map(sz => {
          const qty = stock[sz] ?? 0;
          const isOut = qty === 0;
          const isSelected = selected === sz;

          return (
            <button
              key={sz}
              onClick={() => !isOut && onSelect(sz)}
              disabled={isOut}
              className={`
                relative h-11 w-11 text-xs font-mono tracking-wider border transition-all duration-150
                ${isOut
                  ? 'border-[#1e1e1e] text-[#2a2a2a] cursor-not-allowed'
                  : isSelected
                  ? 'border-[#c8a96e] text-[#c8a96e] bg-[#c8a96e]/10'
                  : 'border-[#2a2a2a] text-[#6b6b6b] hover:border-[#4a4a4a] hover:text-[#f0ede8]'
                }
              `}
              aria-label={`Size ${sz}${isOut ? ' — sold out' : ''}`}
            >
              {sz}
              {isOut && (
                <span className="absolute inset-0 flex items-center justify-center">
                  <span className="w-full h-px bg-[#1e1e1e] rotate-45 absolute" />
                </span>
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
}
