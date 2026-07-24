import { Flight } from '../types';

interface FlightStatusBadgeProps {
  status: Flight['status'];
}

export default function FlightStatusBadge({ status }: FlightStatusBadgeProps) {
  let classes = 'border px-2 py-0.5 text-xxs font-bold uppercase rounded-md tracking-wider flex items-center w-fit ';
  
  switch (status) {
    case 'Boarding':
      classes += 'bg-emerald-50 dark:bg-emerald-950/30 text-emerald-600 dark:text-emerald-400 border-emerald-200 dark:border-emerald-800 animate-pulse';
      break;
    case 'Gate Open':
      classes += 'bg-cyan-50 dark:bg-cyan-950/30 text-cyan-600 dark:text-cyan-400 border-cyan-200 dark:border-cyan-800';
      break;
    case 'Final Call':
      classes += 'bg-rose-50 dark:bg-rose-950/40 text-rose-600 dark:text-rose-400 border-rose-300 dark:border-rose-800 animate-pulse';
      break;
    case 'Delayed':
      classes += 'bg-amber-50 dark:bg-amber-950/30 text-amber-600 dark:text-amber-400 border-amber-200 dark:border-amber-800';
      break;
    case 'Departed':
      classes += 'bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400 border-slate-200 dark:border-slate-700';
      break;
    case 'Landed':
      classes += 'bg-indigo-50 dark:bg-indigo-950/30 text-indigo-600 dark:text-indigo-400 border-indigo-200 dark:border-indigo-800';
      break;
    case 'Cancelled':
      classes += 'bg-red-50 dark:bg-red-950/30 text-red-600 dark:text-red-400 border-red-200 dark:border-red-850';
      break;
    case 'Scheduled':
    default:
      classes += 'bg-slate-50 dark:bg-slate-900 text-slate-600 dark:text-slate-400 border-slate-200 dark:border-slate-800';
      break;
  }

  return (
    <span className={classes} id={`status-badge-${status.toLowerCase().replace(/\s+/g, '-')}`}>
      <span className={`w-1.5 h-1.5 rounded-full mr-1.5 ${
        status === 'Boarding' || status === 'Final Call'
          ? 'bg-red-500'
          : status === 'Landed' || status === 'Gate Open'
          ? 'bg-emerald-500'
          : status === 'Delayed'
          ? 'bg-amber-500'
          : 'bg-slate-400'
      }`} />
      {status}
    </span>
  );
}
