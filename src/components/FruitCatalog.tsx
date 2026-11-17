"use client";

// React hook to remember the selected filter
import { useEffect, useRef, useState } from "react";
// Animation library
import { motion, AnimatePresence } from "motion/react";
import { useLanguage } from "@/i18n/useLanguage";
// Next.js optimized image component
import Image from "next/image";
import { Info } from "lucide-react";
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

// Photo of each product and whether it appears in the "Exportação" filter.
// Same order as the products in translations.ts.
const dadosProdutos = [
  { imagem: "mango.jpg", exportacao: true },
  { imagem: "grape.jpg", exportacao: true },
  { imagem: "passionfruit.jpg", exportacao: false },
  { imagem: "avocado.jpg", exportacao: false },
  { imagem: "papaya.jpg", exportacao: false },
  { imagem: "lemon.jpg", exportacao: true },
];

// Position of the "Exportação" button in the filters list (Todos = 0, Mercado interno = 1)
const FILTRO_EXPORTACAO = 2;

// How many cards are shown at first, and how many more each "Abrir mais" click adds
const POR_PAGINA = 6;

// Sizes follow the same scale as the InstitutionalTimeline section
export default function FruitCatalog() {
  // Selected filter (position in the list; starts with the first one, "Todos")
  const [filtro, setFiltro] = useState(0);
  // How many cards are currently shown
  const [quantidade, setQuantidade] = useState(POR_PAGINA);
  // true after "Abrir mais" is clicked with nothing left to show
  const [semMais, setSemMais] = useState(false);
  // The notice receives keyboard focus when it replaces the button
  // (otherwise the focus would be lost when the button disappears)
  const avisoRef = useRef<HTMLParagraphElement>(null);
  useEffect(() => {
    if (semMais) avisoRef.current?.focus();
  }, [semMais]);
  // Texts in the selected language
  const { t } = useLanguage();

  // Join the translated texts with the fixed data of each product,
  // then keep only the export fruits when the "Exportação" filter is selected
  const produtos = t.catalog.products.map((texto, i) => ({ ...texto, ...dadosProdutos[i] }));
  const produtosVisiveis =
    filtro === FILTRO_EXPORTACAO ? produtos.filter((produto) => produto.exportacao) : produtos;
  // Only the first "quantidade" cards are on screen
  const produtosNaTela = produtosVisiveis.slice(0, quantidade);

  // Changing the filter starts again from the first page
  function trocarFiltro(i: number) {
    setFiltro(i);
    setQuantidade(POR_PAGINA);
    setSemMais(false);
  }

  // "Abrir mais": shows the next cards if there are any; otherwise shows the "no more products" message.
  // Today all products fit on the first page, so the message appears.
  // When more products are added to translations.ts (and dadosProdutos), the button reveals them.
  function abrirMais() {
    if (produtosVisiveis.length > quantidade) {
      setQuantidade(quantidade + POR_PAGINA);
    } else {
      setSemMais(true);
    }
  }

  return (
    // The id allows anchor links (href="#produtos") to scroll here.
    <section id="produtos" className={`${jakarta.className} px-6 py-20 sm:px-8 md:py-24 lg:py-28`}>

      {/* Section container: same max width as the other sections */}
      <div className="mx-auto max-w-[1260px]">

        {/* 1. Header row: label on the left, badge on the right, gray line below */}
        <div className="flex justify-between items-center gap-3 lg:pr-[95px] pb-[10px] border-b-2 border-[#E2E8F0]">
          <span className={`${inter.className} font-bold uppercase text-[13px] leading-[20px] tracking-[0.14em] sm:text-lg sm:leading-[28px] text-[#065F46]`}>
            {t.catalog.label}
          </span>
          <span className={`${inter.className} shrink-0 px-[12px] py-[6px] lg:px-[20px] lg:py-[8px] rounded-[8px] bg-[#F1F5F9] border-2 border-[#E2E8F0] font-semibold text-[13px] leading-[18px] lg:text-[16px] lg:leading-[24px] text-[#64748B]`}>
            {t.catalog.badge}
          </span>
        </div>

        {/* Section title */}
        <h2 className="mt-[16px] font-bold text-[34px] sm:text-[48px] md:text-[54px] leading-tight tracking-[-1.8px] text-[#0F172A]">
          {t.catalog.title}
        </h2>

        {/* 2. Filter buttons.
            The orange pill is a separate element that slides
            from one button to another (layoutId). */}
        <div className={`${figtree.className} mt-[24px] lg:mt-[32px] flex flex-wrap justify-center gap-[8px] lg:gap-[20px] font-semibold text-[14px] leading-[20px] lg:text-[21px] lg:leading-[26px]`}>
          {t.catalog.filters.map((item, i) => (
            <button
              key={i}
              onClick={() => trocarFiltro(i)}
              className="relative px-[14px] py-[10px] lg:px-[36px] lg:py-[18px] rounded-full bg-white border-2 border-[#E2E8F0] cursor-pointer"
            >
              {/* Sliding orange pill: only rendered inside the selected button.
                  z-10 keeps it above the other buttons while it moves,
                  and -inset-[2px] also covers the gray border */}
              {filtro === i && (
                <motion.span
                  layoutId="filtro-ativo"
                  className="absolute -inset-[2px] z-10 rounded-full bg-[#F06000]"
                  transition={{ type: "spring", bounce: 0, duration: 0.4 }}
                />
              )}
              {/* Text above the pill: white on the selected button, orange on the others */}
              <span
                className={`relative z-20 transition-colors duration-300 ${
                  filtro === i ? "text-white" : "text-[#F06000]"
                }`}
              >
                {item}
              </span>
            </button>
          ))}
        </div>

        {/* 3. Product cards: 1 column on phones, 2 on tablets/small laptops,
            3 columns (2 rows of 3) on screens 1280px and wider */}
        {/* Changing the filter: the current grid fades out quickly ("exit"),
            then the new grid mounts and its cards rise in one after the other.
            mode="wait" waits for the fade-out before showing the new cards.
            "Todos" and "Mercado interno" show the same list, so they share
            the same key and switching between them does not animate. */}
        <AnimatePresence mode="wait" initial={false}>
        <motion.div
          key={filtro === FILTRO_EXPORTACAO ? "exportacao" : "todos"}
          exit={{ opacity: 0, transition: { duration: 0.2 } }}
          className="mt-[24px] lg:mt-[32px] grid grid-cols-1 md:grid-cols-2 gap-[16px] lg:grid-cols-[repeat(2,423px)] lg:justify-center lg:gap-[25px] xl:grid-cols-3"
        >
          {produtosNaTela.map((produto, index) => (
            // Card: fades in and slides up when it enters the screen.
            // Cards in the same row appear one after the other, left to right.
            // On hover, the card moves up a little and its shadow grows.
            // "group" lets the "Cotar" arrow react to the card hover.
            // "flex flex-col h-full": every card has the same height and the
            // bottom row is pushed to the bottom (mt-auto), so all cards line up.
            <motion.div
              key={produto.imagem}
              initial={{ opacity: 0, y: 40 }}
              // Entrance: staggered by column (delay only applies here)
              whileInView={{ opacity: 1, y: 0, transition: { duration: 0.5, delay: (index % 3) * 0.15 } }}
              viewport={{ once: true, amount: 0.3 }}
              // Hover lift: immediate, no delay
              // Hover: the card rises 8px
              whileHover={{ y: -8 }}
              transition={{ duration: 0.25 }}
              className="group flex flex-col h-full p-[16px] pb-[10px] lg:p-[27px] lg:pb-[14px] rounded-[20px] bg-white border-2 border-[#E2E8F0] shadow-sm hover:shadow-xl hover:border-[#F06000]/40 transition-[box-shadow,border-color] duration-300 overflow-hidden"
            >
              {/* Photo: the box sets the size and corners, the image fills it */}
              <div className="relative h-[200px] lg:h-[239px] rounded-[10px] overflow-hidden">
                <Image
                  src={`/images/fruits/${produto.imagem}`}
                  alt={produto.imageAlt}
                  fill
                  // Hover on the card: the photo zooms in slowly
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>

              {/* Product name: Plus Jakarta Sans Bold (inherited from the section).
                  min-h reserves 2 lines, so short names take the same space as long ones */}
              <h3 className="mt-[14px] lg:mt-[20px] min-h-[52px] lg:min-h-[62px] font-bold text-[19px] leading-[26px] lg:text-[24px] lg:leading-[31px] text-[#0F172A]">
                {produto.name}
              </h3>

              {/* Product details: Inter Regular, gray. Also reserves 2 lines */}
              <p className={`${inter.className} mt-[4px] max-w-[301px] min-h-[44px] lg:min-h-[62px] font-normal text-[15px] leading-[22px] lg:text-[20px] lg:leading-[31px] text-[#64748B]`}>
                {produto.detail}
              </p>

              {/* Bottom row: divider line, status on the left, "Cotar" link on the right.
                  The wrapper's mt-auto pins it to the bottom of the card.
                  whitespace-nowrap keeps it on one line in every card; in the
                  3-column layout (xl) the text is a bit smaller so it always fits. */}
              <div className="mt-auto pt-[20px] lg:pt-[41px]">
              <div className={`${inter.className} flex justify-between items-center gap-x-3 whitespace-nowrap pt-[12px] lg:pt-[20px] border-t-2 border-[#F1F5F9] text-[17px] leading-[26px] lg:text-[24px] lg:leading-[37px] xl:text-[20px] xl:leading-[31px]`}>
                <span className="font-semibold text-[#047857]">{produto.status}</span>
                {/* The arrow moves right when the card is hovered */}
                <a href="#mesa-comercial" className="font-medium text-[#0F172A] transition-colors group-hover:text-[#F06000]">
                  {t.catalog.quote}{" "}
                  <span className="inline-block transition-transform group-hover:translate-x-1">→</span>
                </a>
              </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
        </AnimatePresence>

        {/* 4. "Abrir mais" button. When there are no more products, the button itself
            turns into a light-gray notice in the same place (same size and shape).
            Changing the filter turns it back into the button. */}
        <div className="mt-[32px] flex justify-center">
          <AnimatePresence mode="wait" initial={false}>
            {semMais ? (
              // role="status": screen readers announce the notice.
              // tabIndex={-1}: it can receive focus from code, but is not a Tab stop.
              <motion.p
                key="aviso"
                ref={avisoRef}
                role="status"
                tabIndex={-1}
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.2 }}
                className={`${figtree.className} inline-flex items-center gap-[10px] px-[28px] py-[14px] lg:px-[39px] lg:py-[19px] rounded-full bg-[#F1F5F9] border-2 border-[#E2E8F0] text-[#64748B] font-semibold text-[17px] leading-[22px] lg:text-[23px] lg:leading-[28px] outline-none`}
              >
                <Info className="h-[20px] w-[20px] lg:h-[24px] lg:w-[24px] shrink-0" strokeWidth={2.2} aria-hidden="true" />
                {t.catalog.noMore}
              </motion.p>
            ) : (
              <motion.button
                key="botao"
                type="button"
                onClick={abrirMais}
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.2 }}
                className={`${figtree.className} px-[28px] py-[14px] lg:px-[39px] lg:py-[19px] rounded-full bg-[#F06000] text-white font-semibold text-[17px] leading-[22px] lg:text-[23px] lg:leading-[28px] cursor-pointer hover:bg-[#D45500] transition-colors`}
              >
                {t.catalog.showMore}
              </motion.button>
            )}
          </AnimatePresence>
        </div>

      </div>
    </section>
  );
}