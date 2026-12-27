import { Link } from "@tanstack/react-router";
import { MessageCircle } from "lucide-react";
import { useState } from "react";

import { Button } from "@/components/ui/button";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { siteConfig } from "@/config/site";
import { canSendOrders } from "@/lib/order-message";

/**
 * Botão flutuante de atendimento. Na demonstração só abre um painel explicativo.
 * Nunca cria link para o número fictício.
 */
export function WhatsAppFab() {
  const [open, setOpen] = useState(false);
  const live = canSendOrders();
  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <button
          type="button"
          className="fixed bottom-4 right-4 z-30 inline-flex size-13 cursor-pointer items-center justify-center rounded-full bg-leaf text-primary-foreground shadow-lift transition-transform hover:scale-105"
          aria-label={live ? "Atendimento pelo WhatsApp" : "Atendimento pelo WhatsApp (demonstração)"}
        >
          <MessageCircle className="size-6" aria-hidden="true" />
        </button>
      </PopoverTrigger>
      <PopoverContent side="top" align="end" className="w-[min(20rem,calc(100vw-2rem))] p-5">
        <h2 className="text-base font-bold text-forest">
          {live ? "Fale com a loja" : "WhatsApp demonstrativo"}
        </h2>
        <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
          {live
            ? "Monte sua lista e envie o pedido pelo WhatsApp na etapa de finalização. Você confere a mensagem antes de enviar."
            : siteConfig.demoMode
              ? "Este é um site de demonstração. O número exibido é fictício e não recebe mensagens. Você pode montar uma lista e simular o pedido até a prévia da mensagem."
              : "O canal de atendimento ainda não foi configurado."}
        </p>
        <div className="mt-4 flex flex-col gap-2">
          <Button asChild onClick={() => setOpen(false)}>
            <Link to="/finalizar-pedido">Finalizar pedido</Link>
          </Button>
          <Button asChild variant="outline" onClick={() => setOpen(false)}>
            <Link to="/catalogo">Explorar catálogo</Link>
          </Button>
        </div>
      </PopoverContent>
    </Popover>
  );
}
