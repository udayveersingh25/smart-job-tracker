import { format, parseISO } from 'date-fns';

export const formatCurrency = (amount) => {
  if (!amount) return 'N/A';
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 0,
  }).format(amount);
};

export const formatDate = (dateString) => {
  if (!dateString) return 'N/A';
  try {
    return format(parseISO(dateString), 'MMM dd, yyyy');
  } catch (e) {
    return dateString;
  }
};

export const getStatusBadgeClass = (status) => {
  switch (status) {
    case 'Applied': return 'badge-applied';
    case 'Interviewing': return 'badge-interviewing';
    case 'Offer': return 'badge-offer';
    case 'Rejected': return 'badge-rejected';
    default: return 'badge-applied';
  }
};
