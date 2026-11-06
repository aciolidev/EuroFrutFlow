
"use client";

import { motion } from "motion/react";

const navigation = [
  { label: "Catálogo Safra", href: "#catalogo" },
  { label: "Fluxo de Compra", href: "#fluxo" },
  { label: "Mesa Comercial", href: "mailto:comercial@eurofruit.com.br" },
];

export default function Footer() {
  return (
    <footer className="w-full bg-[#FAF9F6] px-5 pb-6 pt-10 sm:px-8 sm:pb-8 sm:pt-14">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.6 }}
        className="mx-auto max-w-[1400px] overflow-hidden rounded-[28px] bg-[#10271C] px-7 py-9 text-white sm:px-12 sm:py-12 lg:px-16 lg:py-14"
      >
        {/* Cabeçalho */}
        <div className="flex flex-col items-start justify-between gap-7 border-b border-white/10 pb-8 sm:flex-row sm:items-center">
          {/* Identidade visual */}
                    <a href="#" className="inline-flex items-center gap-2.5">
            <img
                src="/favicon.ico"
                alt="Símbolo EuroFrut"
                className="h-12 w-12 object-contain"
            />

            <span className="flex flex-col leading-none">
                <span className="font-serif text-xl font-bold tracking-wide text-[#91C6A0]">
                EUROFRUT
                </span>
                <span className="mt-1 text-[9px] font-semibold tracking-[0.2em] text-white/70">
                GRUPO
                </span>
            </span>
            </a>

          {/* Indicadores */}
          <div className="flex w-full gap-3 sm:w-auto">
            <div className="flex min-w-0 flex-1 flex-col justify-center rounded-xl border border-white/[0.08] bg-white/[0.045] px-3 py-3 sm:min-w-[130px] sm:flex-none">
              <span className="text-xl font-bold text-[#24C96B] sm:text-2xl">
                +1.500
              </span>
              <span className="mt-1 text-[9px] text-white/65 sm:text-[10px]">
                Hectares monitorados
              </span>
            </div>

            <div className="flex min-w-0 flex-1 flex-col justify-center rounded-xl border border-white/[0.08] bg-white/[0.045] px-3 py-3 sm:min-w-[145px] sm:flex-none">
              <span className="text-xl font-bold text-[#24C96B] sm:text-2xl">
                +3.800
              </span>
              <span className="mt-1 text-[9px] text-white/65 sm:text-[10px]">
                Toneladas expedidas/mês
              </span>
            </div>
          </div>
        </div>

        {/* Informações */}
        <div className="mx-auto grid max-w-3xl grid-cols-1 gap-9 py-9 sm:grid-cols-2 sm:gap-16 sm:py-10">
          <div>
            <h3 className="mb-3 text-sm font-bold uppercase tracking-wide text-white">
              Navegação
            </h3>

            <ul className="space-y-2">
              {navigation.map((item) => (
                <li key={item.label}>
                  <a
                    href={item.href}
                    className="text-sm text-[#9AA9A2] transition-colors duration-200 hover:text-white"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="mb-3 text-sm font-bold uppercase tracking-wide text-white">
              Operações B2B
            </h3>

            <div className="space-y-2 text-sm text-[#9AA9A2]">
              <p>Segunda a Sexta | 07h às 18h</p>
              <p>Plantão Logístico 24h</p>
              <a
                href="mailto:comercial@eurofruit.com.br"
                className="inline-block font-medium text-[#F0782B] transition-colors hover:text-[#FF9A56]"
              >
                comercial@eurofruit.com.br
              </a>
            </div>
          </div>
        </div>

        {/* Rodapé inferior */}
        <div className="border-t border-white/10 pt-6 text-center">
          <p className="text-xs leading-relaxed text-[#788D82] sm:text-sm">
            © 2025 Grupo EuroFruit Atacado e Exportação S.A.
          </p>

          <p className="mt-2 text-xs leading-relaxed text-[#788D82] sm:text-sm">
            Canal exclusivo para pessoas jurídicas e compras corporativas.
          </p>
        </div>
      </motion.div>
    </footer>
  );
}
