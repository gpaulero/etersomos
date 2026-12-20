"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

/**
 * Anti-copia (disuasión): bloquea selección, copiar/cortar, menú contextual,
 * arrastre y atajos de teclado en el sitio público. No afecta formularios
 * (inputs/textarea), zonas .allow-select, ni /admin y /aula.
 * Nota: es una disuasión de UX; no impide herramientas de desarrollador.
 */
const isEditable = (el: EventTarget | null): boolean => {
  if (!(el instanceof HTMLElement)) return false;
  return !!el.closest("input, textarea, select, [contenteditable='true'], .allow-select");
};

export default function CopyGuard() {
  const pathname = usePathname();

  useEffect(() => {
    if (pathname.startsWith("/admin") || pathname.startsWith("/aula")) return;
    document.documentElement.classList.add("copy-protected");

    const onContext = (e: MouseEvent) => { if (!isEditable(e.target)) e.preventDefault(); };
    const onCopy = (e: ClipboardEvent) => { if (!isEditable(e.target)) e.preventDefault(); };
    const onCut = (e: ClipboardEvent) => { if (!isEditable(e.target)) e.preventDefault(); };
    const onDrag = (e: DragEvent) => { if (!isEditable(e.target)) e.preventDefault(); };
    const onSelect = (e: Event) => { if (!isEditable(e.target)) e.preventDefault(); };
    const onKey = (e: KeyboardEvent) => {
      if (isEditable(e.target)) return;
      const k = e.key.toLowerCase();
      const mod = e.ctrlKey || e.metaKey;
      if (mod && ["c", "x", "a", "s", "p", "u"].includes(k)) e.preventDefault();
      if (e.key === "F12") e.preventDefault();
      if (mod && e.shiftKey && ["i", "j", "c"].includes(k)) e.preventDefault();
    };

    document.addEventListener("contextmenu", onContext);
    document.addEventListener("copy", onCopy);
    document.addEventListener("cut", onCut);
    document.addEventListener("dragstart", onDrag);
    document.addEventListener("selectstart", onSelect);
    document.addEventListener("keydown", onKey);
    return () => {
      document.documentElement.classList.remove("copy-protected");
      document.removeEventListener("contextmenu", onContext);
      document.removeEventListener("copy", onCopy);
      document.removeEventListener("cut", onCut);
      document.removeEventListener("dragstart", onDrag);
      document.removeEventListener("selectstart", onSelect);
      document.removeEventListener("keydown", onKey);
    };
  }, [pathname]);

  return null;
}
