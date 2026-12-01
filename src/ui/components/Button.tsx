import type { ButtonHTMLAttributes } from 'react';

type Variant = 'primary' | 'signal' | 'ghost';
export function Button({ variant = 'primary', block, small, className = '', ...rest }:
  ButtonHTMLAttributes<HTMLButtonElement> & { variant?: Variant; block?: boolean; small?: boolean }) {
  const cls = ['btn', `btn-${variant}`, block ? 'btn-block' : '', small ? 'btn-small' : '', className].join(' ').trim();
  return <button type="button" className={cls} {...rest} />;
}
