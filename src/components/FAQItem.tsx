import React, { useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';

interface FAQItemProps {
  question: string;
  answer: string;
}

export const FAQItem: React.FC<FAQItemProps> = ({ question, answer }) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="border border-[#E5E5E0] rounded-lg bg-white overflow-hidden">
      <button 
        className="w-full flex items-center justify-between p-6 text-left focus:outline-none"
        onClick={() => setIsOpen(!isOpen)}
      >
        <span className="font-serif font-bold text-[#1A1A1A]">{question}</span>
        {isOpen ? <ChevronUp className="w-5 h-5 text-[#D4AF37]" /> : <ChevronDown className="w-5 h-5 text-[#666666]" />}
      </button>
      {isOpen && (
        <div className="px-6 pb-6 text-[#666666] text-sm leading-relaxed border-t border-[#E5E5E0] pt-4">
          {answer}
        </div>
      )}
    </div>
  );
}
