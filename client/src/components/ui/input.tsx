import { ChevronDown } from 'lucide-react';
import {
  forwardRef,
  type InputHTMLAttributes,
  type SelectHTMLAttributes,
  type TextareaHTMLAttributes,
} from 'react';
import { cn } from '../../lib/utils';

const fieldBase =
  'flex min-h-[44px] w-full rounded-[var(--radius-sm)] border border-haze bg-paper px-3.5 py-2.5 text-base sm:text-[15px] text-ink placeholder:text-ink/48 shadow-[var(--shadow-sm)] transition-[border-color,box-shadow] duration-150 focus:border-twilight focus:outline-none aria-[invalid=true]:border-coral disabled:cursor-not-allowed disabled:opacity-50';

export const Input = forwardRef<HTMLInputElement, InputHTMLAttributes<HTMLInputElement>>(
  ({ className, ...props }, ref) => (
    <input ref={ref} className={cn(fieldBase, className)} {...props} />
  )
);
Input.displayName = 'Input';

export const SelectField = forwardRef<HTMLSelectElement, SelectHTMLAttributes<HTMLSelectElement>>(
  ({ className, children, ...props }, ref) => (
    <div className="relative">
      <select
        ref={ref}
        className={cn(fieldBase, 'appearance-none pr-10 cursor-pointer', className)}
        {...props}
      >
        {children}
      </select>
      <ChevronDown
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 right-3 h-4 w-4 -translate-y-1/2 text-twilight"
        strokeWidth={1.75}
      />
    </div>
  )
);
SelectField.displayName = 'SelectField';

export const Textarea = forwardRef<HTMLTextAreaElement, TextareaHTMLAttributes<HTMLTextAreaElement>>(
  ({ className, ...props }, ref) => (
    <textarea
      ref={ref}
      className={cn(fieldBase, 'min-h-[104px] resize-y', className)}
      {...props}
    />
  )
);
Textarea.displayName = 'Textarea';

export function FieldError({
  id,
  message,
  className,
}: {
  id?: string;
  message?: string;
  className?: string;
}) {
  if (!message) return null;
  return (
    <p
      id={id}
      role="alert"
      aria-live="polite"
      className={cn('mt-1.5 text-[13px] font-semibold text-coral-ink', className)}
    >
      {message}
    </p>
  );
}
