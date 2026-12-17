import Link from "next/link";
import type {
  AnchorHTMLAttributes,
  ButtonHTMLAttributes,
  ReactNode,
} from "react";
import { cn } from "@/lib/utils";

type CommonProps = {
  variant?: "primary" | "secondary" | "ghost";
  size?: "sm" | "md" | "lg";
  children: ReactNode;
  className?: string;
};

type ButtonProps = CommonProps &
  ButtonHTMLAttributes<HTMLButtonElement> & { href?: undefined };

type LinkProps = CommonProps &
  AnchorHTMLAttributes<HTMLAnchorElement> & { href: string };

export function Button(props: ButtonProps | LinkProps) {
  const { variant = "primary", size = "md", className } = props;
  const styles = cn(
    "inline-flex min-h-11 items-center justify-center rounded-pill font-semibold transition-[transform,box-shadow,background-color,color] duration-200",
    variant === "primary" &&
      "bg-accent text-obsidian hover:bg-blush hover:shadow-glow",
    variant === "secondary" &&
      "border border-white/20 bg-transparent text-text hover:border-accent",
    variant === "ghost" && "text-text hover:text-accent",
    size === "sm" && "px-4 py-2 text-sm",
    size === "md" && "px-6 py-3",
    size === "lg" && "px-7 py-4",
    className,
  );

  if ("href" in props && props.href) {
    const linkProps = { ...props } as Partial<LinkProps>;
    delete linkProps.variant;
    delete linkProps.size;
    delete linkProps.className;
    delete linkProps.children;
    return (
      <Link href={props.href} className={styles} {...linkProps}>
        {props.children}
      </Link>
    );
  }

  const buttonProps = { ...props } as Partial<ButtonProps>;
  delete buttonProps.variant;
  delete buttonProps.size;
  delete buttonProps.className;
  delete buttonProps.children;
  return (
    <button className={styles} {...buttonProps}>
      {props.children}
    </button>
  );
}
