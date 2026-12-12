import { toast } from 'sonner';

/**
 * Consistent toast notifications powered by Sonner.
 * Keeps copy plain, active, and aligned with Nomlyi's calm host voice.
 */
export const nomlyiToast = {
  enquirySent(space: string, refId: string) {
    toast.success(`Enquiry noted for ${space}`, {
      description: `Reference ${refId}. Your host confirms availability and pricing.`,
    });
  },
  subscribed(already: boolean) {
    toast.success(already ? 'Already on the monthly list' : 'Added to the monthly calendar list', {
      description: 'One quiet note a month with upcoming Dharamshala gatherings.',
    });
  },
  validationError(message: string) {
    toast.error(message);
  },
  info(title: string, description?: string) {
    toast(title, description ? { description } : undefined);
  },
};
