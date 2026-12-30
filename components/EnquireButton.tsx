'use client';

import type { ReactNode } from 'react';
import { selectItem } from '../lib/enquiry';

export default function EnquireButton({
  item,
  className,
  label,
  children,
}: {
  item: string;
  className?: string;
  label?: string;
  children?: ReactNode;
}) {
  return (
    <button
      type="button"
      className={className ?? 'btn btn-card'}
      aria-label={label ?? `Enquire about ${item}`}
      onClick={() => selectItem(item)}
    >
      {children ?? 'Enquire →'}
    </button>
  );
}
