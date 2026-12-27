import { useNavigate } from "@tanstack/react-router";
import { toast } from "sonner";

import { useCart } from "@/context/cart";

/** Adiciona à lista compartilhada e mostra a confirmação discreta com a ação "Ver carrinho". */
export function useAddToCart() {
  const { add } = useCart();
  const navigate = useNavigate();
  return (id: string, qty?: number) => {
    add(id, qty);
    toast("Produto adicionado à sua lista", {
      id: "lista",
      action: { label: "Ver carrinho", onClick: () => void navigate({ to: "/carrinho" }) },
    });
  };
}
