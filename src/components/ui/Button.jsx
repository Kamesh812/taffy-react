import { Link } from 'react-router-dom';
import styles from './Button.module.css';

/**
 * Shared button: renders a <button>, a React Router <Link> (`to`) or an <a> (`href`).
 * variant: primary (brand pink) | dark | outline | ghost. size: sm | md | lg.
 */
export default function Button({
  to, href, variant = 'primary', size = 'md', block = false, className = '', children, type = 'button', ...rest
}) {
  const cls = [styles.btn, styles[variant], styles[size], block ? styles.block : '', className].filter(Boolean).join(' ');
  if (to) return <Link to={to} className={cls} {...rest}>{children}</Link>;
  if (href) return <a href={href} className={cls} {...rest}>{children}</a>;
  return <button type={type} className={cls} {...rest}>{children}</button>;
}
