"use client"; // Necessário pois usamos hooks (useState, useEffect, useRef) do React

import React, { useEffect, useRef, useState } from "react";

interface StatItemProps {
  icon: React.ReactNode;
  value: number;
  label: string;
  prefix?: string; // "+" por padrão; passe "" para números exatos (ex: "5 Data Centers")
  decimals?: number;
}

export const StatItem = ({ icon, value, label, prefix = "+", decimals = 0 }: StatItemProps) => {
  // O HTML gerado no build já sai com o valor final (antes aparecia "+0" para
  // buscadores, prévias de links e para quem navega sem JavaScript).
  // No navegador, se o item ainda estiver fora da tela, zeramos e animamos ao aparecer.
  const [count, setCount] = useState(value);
  const [isVisible, setIsVisible] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  // Dispara a animação quando o item entra na tela
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const alreadyOnScreen = rect.top < window.innerHeight && rect.bottom > 0;
    if (alreadyOnScreen) return; // já visível: mantém o valor final, sem piscar
    setCount(0);
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.3 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  // Conta de 0 até o valor final com um leve ease-out
  useEffect(() => {
    if (!isVisible) return;

    let startTimestamp: number | null = null;
    const duration = 1600;

    const step = (timestamp: number) => {
      if (!startTimestamp) startTimestamp = timestamp;
      const progress = Math.min((timestamp - startTimestamp) / duration, 1);
      const easeProgress = progress * (2 - progress);
      setCount(easeProgress * value);
      if (progress < 1) window.requestAnimationFrame(step);
    };

    window.requestAnimationFrame(step);
  }, [value, isVisible]);

  const formatted =
    decimals > 0
      ? count.toFixed(decimals)
      : Math.round(count).toLocaleString("pt-BR");

  return (
    <div ref={ref} className="flex flex-col items-start gap-4">
      <div className="flex items-center gap-4">
        {/* Selo em formato de losango (rotacionado), ícone contra-rotacionado para ficar reto */}
        <div className="flex h-16 w-16 shrink-0 rotate-45 items-center justify-center rounded-2xl bg-brand-accent/10">
          <div className="-rotate-45 text-brand-accent">{icon}</div>
        </div>

        {/* Tamanho fixo pra todos os números, independente da quantidade de dígitos */}
        <span className="text-3xl md:text-4xl font-heading font-semibold text-slate-900 tabular-nums whitespace-nowrap">
          {prefix}
          {formatted}
        </span>
      </div>

      {/* Legenda com peso e tamanho padronizados */}
      <p className="text-sm md:text-[15px] font-normal leading-snug text-slate-600 max-w-[220px]">
        {label}
      </p>
    </div>
  );
};
