'use client';

import type { ReactNode } from 'react';
import { selectItem } from '../lib/enquiry';

export default function EnquireButton({
  item,
  className,
  children,
}: {
  item: string;
  className?: string;
  children?: ReactNode;
}) {
  return (
    <button
      type="button"
      className={className ?? 'btn btn-card'}
      onClick={() => selectItem(item)}
    >
      {children ?? 'Enquire →'}
    </button>
  );
}
