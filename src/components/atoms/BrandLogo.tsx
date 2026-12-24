import React from "react";

// Logo de fabricante/parceiro.
// - logo + logoText: ícone com o nome ao lado (ex.: "G" do Google + "Google Workspace")
// - só logo: imagem do logotipo completo
// - sem logo: nome em texto
export interface BrandLogoProps {
  name: string;
  logo?: string;
  logoText?: string;
  /** Altura da imagem (classes Tailwind), ex.: "h-12" */
  heightClass?: string;
  /** Tamanho do texto ao lado do ícone */
  textClass?: string;
  /** Largura máxima da imagem. Use "max-w-full" só quando o pai tiver largura definida (ex.: cartão em grade);
   *  em contêineres que se ajustam ao conteúdo (carrossel), uma largura em % faria o logo sumir. */
  maxWidthClass?: string;
  className?: string;
}

export const BrandLogo = ({ name, logo, logoText, heightClass = "h-12", textClass = "text-xl md:text-2xl whitespace-nowrap", maxWidthClass = "max-w-[260px]", className = "" }: BrandLogoProps) => {
  if (logo && logoText) {
    return (
      <span className={`inline-flex items-center gap-2.5 ${className}`}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={logo} alt="" aria-hidden="true" className={`${heightClass} w-auto object-contain`} />
        <span className={`font-heading font-semibold text-slate-700 ${textClass}`}>{logoText}</span>
      </span>
    );
  }
  if (logo) {
    // eslint-disable-next-line @next/next/no-img-element
    return <img src={logo} alt={`Logo ${name}`} className={`${heightClass} w-auto ${maxWidthClass} object-contain ${className}`} />;
  }
  return <span className={`font-heading font-semibold text-slate-800 text-xl md:text-2xl whitespace-nowrap ${className}`}>{name}</span>;
};
