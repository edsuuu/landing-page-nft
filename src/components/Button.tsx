import type { ComponentProps } from 'react';

export function Button({ className = '', ...props }: ComponentProps<'button'>) {
  return <button type="button" className={`btn ${className}`} {...props} />;
}
