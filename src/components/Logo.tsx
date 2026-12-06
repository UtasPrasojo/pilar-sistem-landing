import Image from "next/image";
import logo from "@/app/pilar-sistem.png";

export function LogoMark({
  className = "h-9 w-auto",
  priority = false,
}: {
  className?: string;
  priority?: boolean;
}) {
  return (
    <Image
      src={logo}
      alt=""
      aria-hidden="true"
      preload={priority}
      className={className}
    />
  );
}

export function Logo({
  className = "",
  priority = false,
}: {
  className?: string;
  priority?: boolean;
}) {
  return (
    <span className={`inline-flex items-center gap-3 ${className}`}>
      <LogoMark priority={priority} />
      <span className="font-display text-xl font-semibold tracking-tight text-white">
        Pilar<span className="text-sky">Sistem</span>
      </span>
    </span>
  );
}
