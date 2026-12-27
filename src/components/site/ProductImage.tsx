import { ImageOff } from "lucide-react";
import { useState } from "react";

import { images } from "@/data/images";
import { cn } from "@/lib/utils";

/**
 * Fotografia padronizada. Quando a foto não existe ou falha ao carregar, mostra um
 * espaço reservado neutro, pronto para ser substituído.
 */
export function Photo({
  name,
  alt,
  className,
  fit = "cover",
  priority = false,
  sizes,
}: {
  name: string;
  /** Substitui o texto alternativo padrão da foto. */
  alt?: string;
  className?: string;
  fit?: "cover" | "contain";
  priority?: boolean;
  sizes?: string;
}) {
  const image = images[name];
  const [failed, setFailed] = useState(false);

  if (!image || failed) {
    return (
      <div
        className={cn("flex flex-col items-center justify-center gap-2 bg-mist/60 text-muted-foreground", className)}
        role="img"
        aria-label={`Espaço reservado para a foto: ${alt ?? name}`}
      >
        <ImageOff className="size-6" aria-hidden="true" />
        <span className="px-2 text-center text-[0.7rem] font-semibold uppercase tracking-wider">Foto a substituir</span>
      </div>
    );
  }

  return (
    <img
      src={image.url}
      alt={alt ?? image.alt}
      width={image.width}
      height={image.height}
      loading={priority ? "eager" : "lazy"}
      fetchPriority={priority ? "high" : "auto"}
      decoding="async"
      sizes={sizes}
      onError={() => setFailed(true)}
      className={cn(fit === "contain" ? "object-contain" : "object-cover", className)}
    />
  );
}
