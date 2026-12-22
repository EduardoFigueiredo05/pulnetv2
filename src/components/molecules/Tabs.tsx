"use client"; // Componente interativo: precisa de estado e eventos de clique/teclado

import React, { useId, useRef, useState } from "react";

/**
 * Tabs (Nested Tabs style)
 * -------------------------------------------------------------------------
 * Componente genérico e reutilizável de "abas dinâmicas": um conjunto de
 * botões (role="tab") controla qual painel de conteúdo é exibido, sem
 * recarregar a página — o mesmo conceito usado na seção de serviços do
 * site da Penso (Elementor Nested Tabs).
 *
 * - Acessível: role="tablist"/"tab"/"tabpanel", aria-selected, navegação
 *   por teclado (setas, Home, End) com "roving tabindex".
 * - Responsivo: vira automaticamente um acordeão em telas pequenas
 *   (< md), que é o comportamento padrão do Nested Tabs no mobile.
 * - Importante (App Router / RSC): o painel de cada item já vem PRONTO
 *   (`panel: React.ReactNode`), em vez de uma função `renderPanel`. Assim
 *   quem usa este componente pode continuar sendo um Server Component —
 *   funções não podem ser passadas como prop de Server para Client
 *   Component, mas React nodes já renderizados podem.
 */

export interface TabItem {
  id: string;
  label: string;
  icon?: React.ReactNode;
  panel: React.ReactNode;
}

interface TabsProps {
  items: TabItem[];
  defaultActiveId?: string;
  className?: string;
  "aria-label"?: string;
}

export function Tabs({
  items,
  defaultActiveId,
  className = "",
  "aria-label": ariaLabel = "Categorias",
}: TabsProps) {
  const [activeId, setActiveId] = useState(defaultActiveId ?? items[0]?.id);
  const baseId = useId();
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);

  const focusTab = (index: number) => {
    const targetIndex = (index + items.length) % items.length;
    const target = items[targetIndex];
    setActiveId(target.id);
    tabRefs.current[targetIndex]?.focus();
  };

  const handleKeyDown = (
    event: React.KeyboardEvent<HTMLButtonElement>,
    index: number
  ) => {
    switch (event.key) {
      case "ArrowRight":
        event.preventDefault();
        focusTab(index + 1);
        break;
      case "ArrowLeft":
        event.preventDefault();
        focusTab(index - 1);
        break;
      case "Home":
        event.preventDefault();
        focusTab(0);
        break;
      case "End":
        event.preventDefault();
        focusTab(items.length - 1);
        break;
      default:
        break;
    }
  };

  return (
    <div className={className}>
      {/* ---------- Desktop / tablet: abas horizontais ---------- */}
      <div className="hidden md:block">
        <div
          role="tablist"
          aria-label={ariaLabel}
          className="flex flex-wrap justify-center gap-2 mb-12"
        >
          {items.map((item, index) => {
            const isActive = item.id === activeId;
            const tabId = `${baseId}-tab-${item.id}`;
            const panelId = `${baseId}-panel-${item.id}`;
            return (
              <button
                key={item.id}
                ref={(el) => {
                  tabRefs.current[index] = el;
                }}
                id={tabId}
                role="tab"
                type="button"
                aria-selected={isActive}
                aria-controls={panelId}
                tabIndex={isActive ? 0 : -1}
                onClick={() => setActiveId(item.id)}
                onKeyDown={(event) => handleKeyDown(event, index)}
                className={`flex items-center gap-2 rounded-full px-5 py-3 text-sm font-bold transition-all duration-300 cursor-pointer ${
                  isActive
                    ? "bg-slate-900 text-white shadow-lg shadow-slate-900/20"
                    : "bg-white text-slate-600 border border-slate-200 hover:border-slate-300 hover:text-slate-900"
                }`}
              >
                {item.icon}
                {item.label}
              </button>
            );
          })}
        </div>

        {items.map((item) => {
          const isActive = item.id === activeId;
          const tabId = `${baseId}-tab-${item.id}`;
          const panelId = `${baseId}-panel-${item.id}`;
          return (
            <div
              key={item.id}
              id={panelId}
              role="tabpanel"
              aria-labelledby={tabId}
              hidden={!isActive}
              className={isActive ? "animate-tab-fade-in" : ""}
            >
              {isActive && item.panel}
            </div>
          );
        })}
      </div>

      {/* ---------- Mobile: acordeão (fallback padrão do Nested Tabs) ---------- */}
      <div className="md:hidden space-y-3">
        {items.map((item) => {
          const isOpen = item.id === activeId;
          const panelId = `${baseId}-accordion-panel-${item.id}`;
          const headerId = `${baseId}-accordion-header-${item.id}`;
          return (
            <div
              key={item.id}
              className="rounded-2xl border border-slate-200 bg-white overflow-hidden"
            >
              <h3>
                <button
                  id={headerId}
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  onClick={() => setActiveId(item.id)}
                  className="flex w-full items-center justify-between gap-3 px-5 py-4 text-left font-bold text-slate-900 cursor-pointer"
                >
                  <span className="flex items-center gap-3">
                    {item.icon}
                    {item.label}
                  </span>
                  <svg
                    className={`w-4 h-4 shrink-0 transition-transform duration-300 ${
                      isOpen ? "rotate-180" : ""
                    }`}
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M19 9l-7 7-7-7"
                    />
                  </svg>
                </button>
              </h3>

              {/* Truque de grid-template-rows 0fr -> 1fr: anima a altura
                  sem precisar medir o conteúdo em JS. O conteúdo fica
                  sempre montado (só colapsado) para a transição funcionar. */}
              <div
                id={panelId}
                role="region"
                aria-labelledby={headerId}
                className={`grid transition-[grid-template-rows] duration-300 ease-out ${
                  isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                }`}
              >
                <div className="overflow-hidden">
                  <div className="px-5 pb-5">{item.panel}</div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
