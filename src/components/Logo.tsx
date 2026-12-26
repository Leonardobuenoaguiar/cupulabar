import { cn } from "../utils/cn";

interface LogoProps {
  className?: string;
  size?: "md" | "lg";
  onClick?: () => void;
}

export default function Logo({ className, size = "md", onClick }: LogoProps) {
  return (
    <a
      href="#inicio"
      aria-label="Cúpula Bar: voltar ao início"
      onClick={onClick}
      className={cn("logo", size === "lg" && "logo-large", className)}
    >
      <img src="/cupula.svg" alt="Cúpula" width="837" height="442" />
    </a>
  );
}