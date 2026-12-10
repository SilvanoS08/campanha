import { ArrowUpRight } from 'lucide-react';
import { INTEREST_FORM_URL } from '../data/residences';

interface InterestButtonProps {
  variant?: 'primary' | 'light' | 'compact';
  className?: string;
}

export function InterestButton({
  variant = 'primary',
  className = '',
}: InterestButtonProps) {
  const variantStyles = {
    primary:
      'bg-[#0F4C3A] text-white hover:bg-[#0B3A2C] focus-visible:outline-[#0F4C3A] px-6 py-3 text-sm font-semibold min-h-[44px]',
    light:
      'bg-white text-[#111315] hover:bg-[#F1F3F5] focus-visible:outline-white px-6 py-3 text-sm font-semibold min-h-[44px]',
    compact:
      'bg-[#0F4C3A] text-white hover:bg-[#0B3A2C] focus-visible:outline-[#0F4C3A] px-5 py-2.5 text-sm font-semibold min-h-[40px]',
  };

  return (
    <a
      href={INTEREST_FORM_URL}
      target="_blank"
      rel="noopener noreferrer"
      className={`inline-flex items-center justify-center gap-2 rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 ${variantStyles[variant]} ${className}`}
    >
      <span>Tenho interesse</span>
      <ArrowUpRight className="w-4 h-4 shrink-0" aria-hidden="true" />
    </a>
  );
}
