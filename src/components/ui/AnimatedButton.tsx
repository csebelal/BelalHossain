import { ArrowUpRight, Loader2 } from 'lucide-react';
import { motion } from 'motion/react';
import React from 'react';
import { Link } from 'react-router-dom';
import { usePortfolio } from '@/src/context/PortfolioContext';
import { MOTION_EASE } from '@/src/lib/motionConfig';

type ButtonVariant = 'primary' | 'secondary' | 'outline' | 'text' | 'icon';

interface BaseProps {
  variant?: ButtonVariant;
  children?: React.ReactNode;
  className?: string;
  showArrow?: boolean;
  loading?: boolean;
  to?: string;
  href?: string;
  external?: boolean;
  download?: string;
  type?: 'button' | 'submit' | 'reset';
  disabled?: boolean;
  onClick?: (e: React.MouseEvent) => void;
  ariaLabel?: string;
}

export function AnimatedButton({
  variant = 'primary',
  children,
  className = '',
  showArrow = true,
  loading = false,
  to,
  href,
  external = false,
  download,
  type = 'button',
  disabled = false,
  onClick,
  ariaLabel,
}: BaseProps) {
  const { setCursorState } = usePortfolio();

  const variantClasses: Record<ButtonVariant, string> = {
    primary:
      'bg-[#141413] text-[#FAF8F4] hover:bg-[var(--accent)] px-6 py-3 rounded-lg border border-transparent',
    secondary:
      'bg-[var(--accent)] text-white hover:bg-[#141413] px-6 py-3 rounded-lg border border-transparent',
    outline:
      'bg-transparent text-[#141413] border border-[#141413]/25 hover:border-[var(--accent)] hover:bg-[var(--accent)] hover:text-white px-6 py-3 rounded-lg',
    text: 'bg-transparent text-[#141413] hover:text-[var(--accent)] px-1 py-1.5',
    icon: 'bg-[#F2EFE9] text-[#141413] hover:bg-[var(--accent)] hover:text-white w-11 h-11 rounded-lg border border-[#E3DFD7] flex items-center justify-center',
  };

  const baseClass = `group inline-flex items-center justify-center gap-2.5 text-sm font-medium tracking-tight transition-colors duration-200 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)] disabled:opacity-50 disabled:pointer-events-none ${variantClasses[variant]} ${className}`;

  const content = (
    <>
      {loading && <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />}
      {children}
      {showArrow && variant !== 'icon' && !loading && (
        <ArrowUpRight
          className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
          aria-hidden="true"
        />
      )}
    </>
  );

  const motionProps = {
    whileTap: disabled || loading ? undefined : { scale: 0.98 },
    transition: { duration: 0.16, ease: MOTION_EASE.settle },
    onMouseEnter: () => setCursorState('pointer'),
    onMouseLeave: () => setCursorState('default'),
  };

  if (to) {
    return (
      <motion.div className="inline-flex" {...motionProps}>
        <Link to={to} className={baseClass} aria-label={ariaLabel} onClick={onClick}>
          {content}
        </Link>
      </motion.div>
    );
  }

  if (href) {
    return (
      <motion.a
        href={href}
        target={external ? '_blank' : undefined}
        rel={external ? 'noopener noreferrer' : undefined}
        download={download}
        className={baseClass}
        aria-label={ariaLabel}
        onClick={onClick}
        {...motionProps}
      >
        {content}
      </motion.a>
    );
  }

  return (
    <motion.button
      type={type}
      disabled={disabled || loading}
      onClick={onClick}
      className={baseClass}
      aria-label={ariaLabel}
      {...motionProps}
    >
      {content}
    </motion.button>
  );
}
