
"use client";
import type { StrategyStep } from "@/lib/airdrops";
import { useState } from "react";
import { Check, Square } from "lucide-react";
import Link from "next/link";

const ChecklistItem = ({ step, index }: { step: StrategyStep, index: number }) => {
  const [isChecked, setIsChecked] = useState(false);

  return (
    <div
      className={`border-4 border-black p-4 shadow-hard transition-all duration-300 ${
        isChecked ? 'bg-accent-green text-black' : 'bg-white text-black'
      }`}
    >
      <div className="flex items-start gap-4">
        <button onClick={() => setIsChecked(!isChecked)} className="flex-shrink-0 mt-1">
          {isChecked ? (
            <div className="w-7 h-7 border-4 border-black bg-black text-white flex items-center justify-center">
                <Check className="w-6 h-6" />
            </div>
          ) : (
            <div className="w-7 h-7 border-4 border-black bg-white" />
          )}
        </button>
        <div className="flex-grow">
          <h3 className={`font-headline text-2xl uppercase transition-all ${isChecked ? 'line-through' : ''}`}>
            {index + 1}. {step.title}
          </h3>
          <p className={`font-body mt-1 transition-all ${isChecked ? 'line-through opacity-70' : ''}`}>
            {step.description}
          </p>
        </div>
      </div>
      {step.action && (
        <div className="mt-4 pl-11">
          <Link href={step.action.url} target="_blank" className="group relative inline-block text-center">
            <span className="absolute inset-0 border-2 border-black bg-black transition-transform transform-gpu group-hover:translate-x-1 group-hover:translate-y-1"></span>
            <span className="relative flex items-center justify-center gap-2 border-2 border-black bg-white px-4 py-2 font-headline text-base uppercase text-black transition-colors group-hover:bg-accent-yellow">
              {step.action.text}
            </span>
          </Link>
        </div>
      )}
    </div>
  );
};


export function StrategyChecklist({ steps }: { steps: StrategyStep[] }) {
    return (
        <div className="space-y-4">
            {steps.map((step, i) => (
                <ChecklistItem key={i} step={step} index={i} />
            ))}
        </div>
    )
}

    