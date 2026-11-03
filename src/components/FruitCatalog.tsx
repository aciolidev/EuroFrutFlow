"use client";

// React hook to remember the selected filter
import { useState } from "react";
// Animation library
import { motion } from "motion/react";
// Next.js optimized image component
import Image from "next/image";
// Google Fonts loaded through Next.js
import { Plus_Jakarta_Sans, Inter, Figtree } from "next/font/google";

// Main font of the section (titles and product names)
const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
});

// Secondary font (label, badge, product details, status and "Cotar" link)
const inter = Inter({
  subsets: ["latin"],
});

// Font of the filter buttons and the "Abrir mais" button
const figtree = Figtree({
  subsets: ["latin"],
});

// Product data: only what changes from one card to another
const produtos = [
  { nome: "Manga Palmer / Tommy", detalhe: "Calibres 6 a 12 | Vale S. Francisco", status: "Disponível", imagem: "mango.jpg", etiqueta: "" },
  { nome: "Uva de Mesa Fina", detalhe: "Clamshell 500g e Caixas | Petrolina", status: "Disponível", imagem: "grape.jpg", etiqueta: "Sem Semente" },
  { nome: "Maracujá Azedo", detalhe: "Classificação Especial Graúdo", status: "Sob Encomenda", imagem: "passionfruit.jpg", etiqueta: "" },
  { nome: "Abacate & Avocado", detalhe: "Calibres Comerciais SP / MG", status: "Disponível", imagem: "avocado.jpg", etiqueta: "" },
  { nome: "Mamão Papaya / Formosa", detalhe: "Caixa Reforçada | ES / RN", status: "Pronta Entrega", imagem: "papaya.jpg", etiqueta: "" },
  { nome: "Limão Tahiti", detalhe: "Padrão Exportação & Nacional", status: "Imediato", imagem: "lemon.jpg", etiqueta: "" },
];

// Filter options shown as buttons
const filtros = ["Todos", "Mercado interno", "Exportação"];

// Sizes follow the same scale as the InstitutionalTimeline section
export default function FruitCatalog() {
  // Selected filter (starts with "Todos")
  const [filtro, setFiltro] = useState("Todos");

  return (
    // The id allows anchor links (href="#produtos") to scroll here.
    <section id="produtos" className={`${jakarta.className} py-32 px-6 md:px-20`}>

      {/* Section container: same max width as the other sections */}
      <div className="max-w-[1320px] mx-auto">

        {/* 1. Header row: label on the left, badge on the right, gray line below */}
        <div className="flex justify-between items-center pr-[95px] pb-[10px] border-b-2 border-[#E2E8F0]">
          <span className={`${inter.className} font-bold text-[24px] leading-[36px] tracking-[1.8px] text-[#065F46]`}>
            LINHA DE FORNECIMENTO
          </span>
          <span className={`${inter.className} px-[28px] py-[12px] rounded-[8px] bg-[#F1F5F9] border-2 border-[#E2E8F0] font-semibold text-[20px] leading-[30px] text-[#64748B]`}>
            Safra Ativa
          </span>
        </div>

        {/* Section title */}
        <h2 className="mt-[16px] font-bold text-[48px] md:text-[54px] leading-tight tracking-[-1.8px] text-[#0F172A]">
          Catálogo de frutas
        </h2>

        {/* 2. Filter buttons.
            The orange pill is a separate element that slides
            from one button to another (layoutId). */}
        <div className={`${figtree.className} mt-[32px] flex justify-center gap-[20px] font-semibold text-[21px] leading-[26px]`}>
          {filtros.map((item) => (
            <button
              key={item}
              onClick={() => setFiltro(item)}
              className="relative px-[36px] py-[18px] rounded-full bg-white border-2 border-[#E2E8F0] cursor-pointer"
            >
              {/* Sliding orange pill: only rendered inside the selected button.
                  z-10 keeps it above the other buttons while it moves,
                  and -inset-[2px] also covers the gray border */}
              {filtro === item && (
                <motion.span
                  layoutId="filtro-ativo"
                  className="absolute -inset-[2px] z-10 rounded-full bg-[#F06000]"
                  transition={{ type: "spring", bounce: 0, duration: 0.4 }}
                />
              )}
              {/* Text above the pill: white on the selected button, orange on the others */}
              <span
                className={`relative z-20 transition-colors duration-300 ${
                  filtro === item ? "text-white" : "text-[#F06000]"
                }`}
              >
                {item}
              </span>
            </button>
          ))}
        </div>

        {/* 3. Product cards: two 423px columns, centered, 25px apart */}
        <div className="mt-[32px] grid grid-cols-[repeat(2,423px)] justify-center gap-[25px]">
          {produtos.map((produto, index) => (
            // Card: fades in and slides up when it enters the screen.
            // The right column (odd index) appears slightly after the left one.
            // On hover, the card moves up a little and its shadow grows.
            // "group" lets the "Cotar" arrow react to the card hover.
            <motion.div
              key={produto.nome}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.5, delay: (index % 2) * 0.15 }}
              whileHover={{ y: -4 }}
              className="group p-[27px] pb-[14px] rounded-[20px] bg-white border-2 border-[#E2E8F0] shadow-sm hover:shadow-md transition-shadow overflow-hidden"
            >
              {/* Photo: the box sets the size and corners, the image fills it */}
              <div className="relative h-[239px] rounded-[10px] overflow-hidden">
                <Image
                  src={`/images/fruits/${produto.imagem}`}
                  alt={produto.nome}
                  fill
                  className="object-cover"
                />
              </div>

              {/* Product name: Plus Jakarta Sans Bold (inherited from the section) */}
              <h3 className="mt-[20px] font-bold text-[24px] leading-[31px] text-[#0F172A]">
                {produto.nome}
              </h3>

              {/* Product details: Inter Regular, gray */}
              <p className={`${inter.className} mt-[4px] max-w-[301px] font-normal text-[20px] leading-[31px] text-[#64748B]`}>
                {produto.detalhe}
              </p>

              {/* Bottom row: divider line, status on the left, "Cotar" link on the right */}
              <div className={`${inter.className} flex justify-between items-center mt-[41px] pt-[20px] border-t-2 border-[#F1F5F9] text-[24px] leading-[37px]`}>
                <span className="font-semibold text-[#047857]">{produto.status}</span>
                {/* The arrow moves right when the card is hovered */}
                <a href="#contato" className="font-medium text-[#0F172A]">
                  Cotar{" "}
                  <span className="inline-block transition-transform group-hover:translate-x-1">→</span>
                </a>
              </div>
            </motion.div>
          ))}
        </div>

        {/* 4. "Show more" button (visual only for now) */}
        <div className="mt-[32px] flex justify-center">
          <button
            className={`${figtree.className} px-[39px] py-[19px] rounded-full bg-[#F06000] text-white font-semibold text-[23px] leading-[28px] cursor-pointer hover:bg-[#D45500] transition-colors`}
          >
            Abrir mais
          </button>
        </div>

      </div>
    </section>
  );
}