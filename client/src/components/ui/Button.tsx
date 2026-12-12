import { useRef, type ButtonHTMLAttributes, type MouseEvent, type ReactNode } from 'react';
import { cva, type VariantProps } from 'class-variance-authority';
import { Link } from 'react-router-dom';
import { useMediaQuery } from '../../hooks/useMediaQuery';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import { gsap, useGSAP } from '../../lib/gsap';
import { clampMagneticOffset, cn } from '../../lib/utils';

const buttonVariants = cva(
  'group relative inline-flex max-w-full items-center justify-center gap-2 overflow-hidden whitespace-normal text-center shrink-0 font-sans font-semibold tracking-[-0.01em] transition-[transform,color,background-color,border-color,box-shadow] duration-150 ease-[var(--ease-out-expo)] cursor-pointer select-none active:scale-[0.97] focus-visible:outline-2 focus-visible:outline-twilight focus-visible:outline-offset-2 disabled:opacity-50 disabled:pointer-events-none sm:whitespace-nowrap',
  {
    variants: {
      variant: {
        primary:
          'bg-coral text-coral-on shadow-[var(--shadow-sm)] hover:bg-coral-hover hover:-translate-y-0.5 hover:shadow-[var(--shadow-md)]',
        hero:
          'bg-coral text-coral-on shadow-[var(--shadow-glow)] hover:bg-coral-hover hover:-translate-y-0.5',
        secondary:
          'bg-ember text-coral-on shadow-[var(--shadow-sm)] hover:bg-coral hover:-translate-y-0.5 hover:shadow-[var(--shadow-md)]',
        outline:
          'border border-haze bg-paper/92 text-ink shadow-[var(--shadow-sm)] hover:border-twilight hover:bg-paper hover:-translate-y-0.5',
        outlineLight:
          'border border-[var(--glass-border)] bg-[var(--glass-bg)] text-paper backdrop-blur-md hover:border-gold/80 hover:bg-white/22 hover:text-paper',
        ghost: 'bg-transparent text-ink hover:bg-predawn/6',
        ghostLight: 'bg-transparent text-paper/92 hover:bg-white/12 hover:text-paper',
      },
      size: {
        sm: 'min-h-[44px] rounded-[var(--radius-sm)] px-4 py-2 text-[15px]',
        md: 'min-h-[44px] rounded-[var(--radius-pill)] px-6 py-2.5 text-[15px]',
        lg: 'min-h-[48px] rounded-[var(--radius-pill)] px-7 py-3 text-[16px]',
      },
    },
    defaultVariants: {
      variant: 'primary',
      size: 'md',
    },
  }
);

export interface ButtonProps
  extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'children'>,
    VariantProps<typeof buttonVariants> {
  children: ReactNode;
  to?: string;
  href?: string;
  magnetic?: boolean;
  className?: string;
}

export function Button({
  children,
  to,
  href,
  variant = 'primary',
  size = 'md',
  magnetic = true,
  className,
  onClick,
  ...rest
}: ButtonProps) {
  const reducedMotion = useReducedMotion();
  const fineDesktop = useMediaQuery('(hover: hover) and (pointer: fine) and (min-width: 1024px)');
  const shouldMagnet = magnetic && fineDesktop && !reducedMotion;

  const wrapRef = useRef<HTMLDivElement>(null);
  const xToRef = useRef<gsap.QuickToFunc | null>(null);
  const yToRef = useRef<gsap.QuickToFunc | null>(null);

  useGSAP(
    () => {
      if (!shouldMagnet || !wrapRef.current) {
        xToRef.current = null;
        yToRef.current = null;
        return;
      }
      xToRef.current = gsap.quickTo(wrapRef.current, 'x', { duration: 0.32, ease: 'expo.out' });
      yToRef.current = gsap.quickTo(wrapRef.current, 'y', { duration: 0.32, ease: 'expo.out' });

      return () => {
        if (wrapRef.current) {
          gsap.set(wrapRef.current, { clearProps: 'x,y' });
        }
      };
    },
    { scope: wrapRef, dependencies: [shouldMagnet] }
  );

  const handleMouseMove = (event: MouseEvent<HTMLDivElement>) => {
    if (!shouldMagnet || !wrapRef.current || !xToRef.current || !yToRef.current) return;
    const rect = wrapRef.current.getBoundingClientRect();
    const dx = event.clientX - (rect.left + rect.width / 2);
    const dy = event.clientY - (rect.top + rect.height / 2);
    xToRef.current(clampMagneticOffset(dx, 7, 0.2));
    yToRef.current(clampMagneticOffset(dy, 5, 0.2));
  };

  const handleMouseLeave = () => {
    if (!shouldMagnet) return;
    xToRef.current?.(0);
    yToRef.current?.(0);
  };

  const classes = cn(buttonVariants({ variant, size }), className);

  const content = (
    <>
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 hidden -translate-x-full bg-gradient-to-r from-transparent via-white/22 to-transparent transition-transform duration-500 ease-[var(--ease-out-expo)] group-hover:translate-x-full lg:block"
      />
      <span className="relative z-10 inline-flex items-center gap-2">{children}</span>
    </>
  );

  return (
    <div
      ref={wrapRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={cn('inline-flex max-w-full', className?.includes('w-full') && 'w-full')}
    >
      {to ? (
        <Link to={to} className={classes} onClick={onClick as never}>
          {content}
        </Link>
      ) : href ? (
        <a href={href} className={classes} onClick={onClick as never}>
          {content}
        </a>
      ) : (
        <button type={rest.type ?? 'button'} className={classes} onClick={onClick} {...rest}>
          {content}
        </button>
      )}
    </div>
  );
}
