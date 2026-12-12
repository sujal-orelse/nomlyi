import * as TooltipPrimitive from '@radix-ui/react-tooltip';
import { forwardRef, type ComponentPropsWithoutRef, type ElementRef } from 'react';
import { cn } from '../../lib/utils';

export const TooltipProvider = TooltipPrimitive.Provider;
export const Tooltip = TooltipPrimitive.Root;
export const TooltipTrigger = TooltipPrimitive.Trigger;

export const TooltipContent = forwardRef<
  ElementRef<typeof TooltipPrimitive.Content>,
  ComponentPropsWithoutRef<typeof TooltipPrimitive.Content>
>(({ className, sideOffset = 8, ...props }, ref) => (
  <TooltipPrimitive.Portal>
    <TooltipPrimitive.Content
      ref={ref}
      sideOffset={sideOffset}
      style={{ transformOrigin: 'var(--radix-tooltip-content-transform-origin)' }}
      className={cn(
        'z-[110] max-w-xs rounded-[var(--radius-sm)] border border-[var(--glass-border)] bg-predawn px-3.5 py-2 text-[13px] leading-relaxed text-paper shadow-[var(--shadow-md)] transition-[transform,opacity] duration-150 ease-[var(--ease-out-expo)] data-[state=closed]:opacity-0 data-[state=closed]:scale-[0.97]',
        className
      )}
      {...props}
    />
  </TooltipPrimitive.Portal>
));
TooltipContent.displayName = 'TooltipContent';
