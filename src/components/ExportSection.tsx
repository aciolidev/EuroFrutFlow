"use client";

import { motion } from "motion/react";

const cultures = [
  "MANGA",
  "UVA",
  "MARACUJÁ",
  "ABACATE",
  "MAMÃO",
  "MELÃO",
  "LIMÃO",
];

const steps = [
  {
    icon: "◎",
    title: "Origem",
    description:
      "Regiões produtoras do Brasil — Vale do São Francisco, Mossoró (RN) e outras áreas estratégicas de fruticultura.",
  },
  {
    icon: "↗",
    title: "Rota logística",
    description:
      "Casa de embalagem → centro de distribuição → porto → mercados internacionais.",
  },
  {
    icon: "◉",
    title: "Mercados",
    description:
      "Conexão com compradores e distribuidores internacionais através de estrutura logística consolidada.",
  },
];

const advantages = [
  {
    title: "Qualidade",
    description:
      "Padrões rigorosos de seleção e classificação para mercados exigentes.",
  },
  {
    title: "Rastreabilidade",
    description:
      "Monitoramento de toda a cadeia, garantindo controle e segurança.",
  },
  {
    title: "Segurança alimentar",
    description:
      "Boas práticas de produção e controle fitossanitário em toda a cadeia.",
  },
  {
    title: "Logística",
    description:
      "Infraestrutura de distribuição conectando regiões produtoras a diferentes mercados.",
  },
];

const certifications = [
  {
    name: "MANGA TOMMY / PALMER",
    title: "Calibres 6 a 12",
    detail: "Caixa 4kg export",
    certification: "GlobalG.A.P.",
  },
  {
    name: "UVA DE MESA FINA",
    title: "Sem Semente",
    detail: "Clamshell 500g",
    certification: "BRCGS Grade AA",
  },
  {
    name: "LIMÃO TAHITI",
    title: "Classificação",
    detail: "Caixa 4,5kg ref.",
    certification: "GRASP Audit",
  },
];

export default function ExportSection() {
  return (
    <section className="px-3 py-3 md:px-5">
      <div className="mx-auto max-w-[1500px]">
        <div className="relative overflow-hidden rounded-[28px] bg-[#10291D] px-6 py-20 text-white md:rounded-[34px] md:px-12 md:py-24 lg:px-16 lg:py-28">

          {/* Cabeçalho */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="mx-auto mb-14 max-w-5xl text-center md:mb-16"
          >
            <span className="inline-flex rounded-full border border-white/10 bg-white/10 px-5 py-2 text-xs font-medium uppercase tracking-[0.16em] text-[#7BD6A3]">
              Padrão internacional
            </span>

            <h2 className="mt-6 text-4xl font-semibold leading-[1.08] tracking-tight md:text-5xl lg:text-[56px]">
              Frutas brasileiras para o mercado
              <br />
              global
            </h2>
          </motion.div>

          {/* Conteúdo principal */}
          <div className="mx-auto grid max-w-[1260px] items-stretch gap-12 lg:grid-cols-[0.95fr_1.05fr] lg:gap-14">

            {/* Coluna esquerda */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="flex flex-col"
            >
              {/* Identificação */}
              <div className="mb-9 inline-flex w-fit items-center gap-3 rounded-full border border-white/15 bg-white/10 px-5 py-3">
                <img
                  src="/favicon.ico"
                  alt="Símbolo EuroFrut"
                  className="h-8 w-8 object-contain"
                />

                <div className="leading-none">
                  <p className="text-base font-bold tracking-wide text-[#8CCB91]">
                    EUROFRUT
                  </p>
                  <p className="mt-1.5 text-[10px] tracking-[0.2em] text-white/70">
                    GRUPO
                  </p>
                </div>
              </div>

              {/* Culturas */}
              <div className="mb-9">
                <p className="mb-4 text-xs font-bold uppercase tracking-[0.15em] text-[#F47732]">
                  Culturas de exportação
                </p>

                <div className="flex flex-wrap gap-2.5">
                  {cultures.map((culture) => (
                    <span
                      key={culture}
                      className="rounded-full bg-[#C8E9B9] px-4 py-2 text-xs font-bold tracking-wide text-[#244A32]"
                    >
                      {culture}
                    </span>
                  ))}
                </div>
              </div>

              {/* Etapas */}
              <div className="mb-10 space-y-6">
                {steps.map((step) => (
                  <div key={step.title} className="flex gap-4">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#F15A24] text-lg font-semibold text-white">
                      {step.icon}
                    </div>

                    <div className="pt-0.5">
                      <p className="mb-1.5 text-sm font-bold text-[#F47732] md:text-base">
                        {step.title}
                      </p>

                      <p className="max-w-lg text-[13px] leading-relaxed text-white/70 md:text-sm">
                        {step.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              {/* Diferenciais */}
              <div className="mt-auto grid grid-cols-1 gap-3 sm:grid-cols-2">
                {advantages.map((item) => (
                  <div
                    key={item.title}
                    className="flex gap-3 rounded-xl bg-[#F5F6F0] p-4 text-[#1D3528] transition-transform duration-300 hover:-translate-y-1"
                  >
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md bg-[#6C9E2E] text-sm font-bold text-white">
                      ✓
                    </span>

                    <div>
                      <p className="text-xs font-bold md:text-sm">
                        {item.title}
                      </p>

                      <p className="mt-1.5 text-[11px] leading-relaxed text-[#657166] md:text-xs">
                        {item.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Coluna direita */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="flex flex-col"
            >
              {/* Indicadores */}
              <div className="mb-7 grid grid-cols-2 gap-2 rounded-xl bg-[#0B2117] p-2">
                <div className="flex items-center justify-center rounded-lg bg-white/5 px-3 py-4 text-center text-xs text-white/70 md:text-sm">
                  Atacado Nacional
                </div>

                <div className="flex items-center justify-center gap-2 rounded-lg bg-[#285B3D] px-3 py-4 text-center text-xs font-semibold text-white md:text-sm">
                  <span className="h-2 w-2 rounded-full bg-[#F9A33B]" />
                  Exportação Ativa
                </div>
              </div>

              {/* Imagem de exportação */}
              <div className="relative mb-6 h-[290px] overflow-hidden rounded-2xl border border-[#28603F] bg-[#183D2A] md:h-[360px]">
                <div
                  className="absolute inset-0 bg-cover bg-center transition-transform duration-700 hover:scale-105"
                  style={{
                    backgroundImage:
                      "linear-gradient(180deg, rgba(10,35,23,0.05) 15%, rgba(10,35,23,0.8) 100%), url('https://images.unsplash.com/photo-1578575437130-527eed3abbec?auto=format&fit=crop&w=1400&q=85')",
                  }}
                />

                {/* Etiquetas da imagem */}
                <div className="absolute left-4 top-4 flex flex-wrap gap-2">
                  <span className="rounded-full border border-[#477653] bg-[#123D29] px-4 py-2 text-[10px] font-bold tracking-wide text-[#E1F0DC] shadow-lg md:text-xs">
                    COLD CHAIN MARÍTIMA
                  </span>

                  <span className="rounded-full border border-[#477653] bg-[#123D29] px-4 py-2 text-[10px] font-semibold text-white shadow-lg md:text-xs">
                    Rotas Regulares
                  </span>
                </div>

                <span className="absolute right-4 top-4 rounded-md bg-[#F39A2F] px-3 py-1.5 text-[9px] font-bold tracking-wide text-[#44280C] md:text-[10px]">
                  SAFRA 2025
                </span>
              </div>

              {/* Culturas homologadas */}
              <div className="mt-5">
                <h3 className="mb-5 text-center text-sm font-bold uppercase tracking-wide text-[#D0DDCE] md:text-base">
                  Culturas homologadas para comércio exterior
                </h3>

                <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                  {certifications.map((item) => (
                    <div
                      key={item.name}
                      className="min-h-[220px] rounded-xl border border-[#28543A] bg-[#163B29] p-5 transition-colors duration-300 hover:bg-[#1B4932]"
                    >
                      <div className="flex min-h-[180px] h-full flex-col">
                        <p className="mb-3 text-[10px] font-bold leading-relaxed text-[#E69A38] md:text-xs">
                          {item.name}
                        </p>

                        <p className="text-sm font-semibold text-white md:text-base">
                          {item.title}
                        </p>

                        <p className="mt-1.5 text-[11px] text-white/60 md:text-xs">
                          {item.detail}
                        </p>

                        <span className="mt-auto inline-block w-fit rounded-md bg-[#285C3E] px-2.5 py-1.5 text-[9px] font-medium text-[#C9E4CC] md:text-[10px]">
                          {item.certification}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}