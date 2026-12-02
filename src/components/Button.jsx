import { Link } from "react-router-dom";

// Works as a router link (to), an external link (href), or a normal button.
export default function Button({ to, href, variant = "primary", className = "", children, icon, ...rest }) {
  const cls = `btn btn-${variant} ${className}`.trim();
  const content = (
    <>
      <span>{children}</span>
      {icon}
    </>
  );
  if (to) return <Link to={to} className={cls} {...rest}>{content}</Link>;
  if (href) return <a href={href} className={cls} target="_blank" rel="noreferrer" {...rest}>{content}</a>;
  return <button className={cls} {...rest}>{content}</button>;
}
