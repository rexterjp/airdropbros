
"use client";

import type { AirdropCategory } from '@/lib/airdrops';

type Category = AirdropCategory | 'ALL';

interface FilterBarProps {
  categories: Category[];
  activeCategory: Category;
  onCategoryChange: (category: Category) => void;
}

export function FilterBar({ categories, activeCategory, onCategoryChange }: FilterBarProps) {
  return (
    <div className="sticky top-4 z-20 flex justify-center my-8">
      <div className="flex flex-wrap justify-center items-center gap-2 bg-background p-2 border-4 border-black shadow-hard rounded-md">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => onCategoryChange(cat)}
            className={`font-headline uppercase px-3 py-1 text-sm md:px-4 md:py-2 md:text-base border-4 border-black transition-all duration-200 hover:scale-105 active:scale-95 ${
              activeCategory === cat
                ? 'bg-black text-white'
                : 'bg-background text-black hover:bg-muted'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>
    </div>
  );
}
