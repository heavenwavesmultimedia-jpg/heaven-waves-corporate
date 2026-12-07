import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
export default function ActionLink({ to, children, variant = 'text', external = false, disabled = false }) {
  const cls = `action-link ${variant === 'button' ? 'action-button' : ''} ${disabled ? 'is-disabled' : ''}`;
  if (disabled) return <span className={cls} aria-disabled="true">{children}</span>;
  return external ? <a className={cls} href={to} target="_blank" rel="noreferrer">{children}<ArrowUpRight size={16}/></a> : <Link className={cls} to={to}>{children}<ArrowUpRight size={16}/></Link>;
}
