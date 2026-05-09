import React from "react";
import {
  IoCameraOutline,
  IoHeartOutline,
  IoHomeOutline,
  IoShareSocialOutline,
  IoVideocamOutline,
} from "react-icons/io5";

type GradientMenuItem = {
  title: string;
  href: string;
  page: string;
  icon: React.ReactNode;
  gradientFrom: string;
  gradientTo: string;
};

const menuItems: GradientMenuItem[] = [
  { title: "Accueil", href: "/", page: "home", icon: <IoHomeOutline />, gradientFrom: "#1478ff", gradientTo: "#1238d1" },
  { title: "Expertise", href: "/expertise", page: "expertise", icon: <IoCameraOutline />, gradientFrom: "#0f7cff", gradientTo: "#38b7ff" },
  { title: "Open source", href: "/open-source", page: "open-source", icon: <IoShareSocialOutline />, gradientFrom: "#174ae8", gradientTo: "#5d72ff" },
  { title: "Accompagnement", href: "/accompagnement", page: "accompagnement", icon: <IoVideocamOutline />, gradientFrom: "#0b63f6", gradientTo: "#63a9ff" },
  { title: "Contact", href: "/contact", page: "contact", icon: <IoHeartOutline />, gradientFrom: "#07111f", gradientTo: "#1478ff" },
];

type GradientMenuProps = {
  items?: GradientMenuItem[];
  currentPage?: string;
  onNavigate?: React.MouseEventHandler<HTMLAnchorElement>;
  className?: string;
  ariaLabel?: string;
};

export default function GradientMenu({
  items = menuItems,
  currentPage,
  onNavigate,
  className = "",
  ariaLabel = "Navigation principale",
}: GradientMenuProps) {
  return (
    <nav className={`gradient-menu ${className}`} aria-label={ariaLabel}>
      <ul className="flex items-center justify-center gap-2 lg:gap-3">
        {items.map(({ title, href, page, icon, gradientFrom, gradientTo }) => {
          const active = currentPage === page;
          return (
            <li key={href} className="relative">
              <a
                href={href}
                onClick={onNavigate}
                aria-current={active ? "page" : undefined}
                style={
                  {
                    "--gradient-from": gradientFrom,
                    "--gradient-to": gradientTo,
                  } as React.CSSProperties
                }
                className={`gradient-menu-item group relative flex h-[42px] w-[42px] cursor-pointer items-center justify-center overflow-hidden rounded-full border border-slate-200/80 bg-white/90 text-slate-500 shadow-[0_14px_34px_rgba(15,23,42,0.06)] backdrop-blur transition-all duration-500 hover:w-[148px] hover:border-transparent hover:text-white hover:shadow-none focus-visible:w-[148px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2 ${
                  active ? "is-active w-[148px] border-transparent text-white" : ""
                }`}
              >
                <span className="absolute inset-0 rounded-full bg-[linear-gradient(45deg,var(--gradient-from),var(--gradient-to))] opacity-0 transition-all duration-500 group-hover:opacity-100 group-focus-visible:opacity-100" />
                <span className="absolute inset-x-0 top-[10px] -z-10 h-full rounded-full bg-[linear-gradient(45deg,var(--gradient-from),var(--gradient-to))] opacity-0 blur-[15px] transition-all duration-500 group-hover:opacity-40 group-focus-visible:opacity-40" />
                <span className="gradient-menu-icon relative z-10 text-[1.24rem] transition-all duration-500 group-hover:scale-0 group-focus-visible:scale-0">
                  {icon}
                </span>
                <span className="gradient-menu-title absolute z-10 whitespace-nowrap text-[0.74rem] font-black uppercase tracking-[0.04em] text-white opacity-0 scale-0 transition-all delay-150 duration-500 group-hover:scale-100 group-hover:opacity-100 group-focus-visible:scale-100 group-focus-visible:opacity-100">
                  {title}
                </span>
              </a>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}

export { menuItems };
