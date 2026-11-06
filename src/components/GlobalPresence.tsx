
"use client";

import { motion } from "motion/react";

const indicators = [
  {
    value: "+15",
    label: "PAÍSES ATENDIDOS",
  },
  {
    value: "100%",
    label: "RASTREABILIDADE",
  },
  {
    value: "+20",
    label: "ANOS DE EXPERIÊNCIA",
    accent: true,
  },
];

export default function GlobalPresence() {
  return (
    <section className="w-full bg-[#FAF9F6] px-6 py-20 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.6 }}
          className="mx-auto flex max-w-5xl flex-col items-center text-center"
        >
          <span className="text-base font-bold uppercase tracking-[0.14em] text-[#087052] sm:text-lg">
            Presença & conformidade global
          </span>

          <h2 className="mt-6 max-w-4xl text-3xl font-bold leading-[1.15] tracking-tight text-[#193C2B] sm:text-4xl lg:text-[2.75rem]">
            Certificações de excelência e presença em mais de 15 países.
          </h2>

          <p className="mt-5 max-w-4xl text-sm leading-relaxed text-[#7B817B] sm:text-base lg:text-lg">
            Atendemos às mais rigorosas auditorias técnicas e sanitárias do
            mercado internacional, abastecendo os maiores centros de
            distribuição da Europa, América do Norte e Oriente Médio.
          </p>
        </motion.div>

        <div className="mx-auto mt-12 grid max-w-5xl grid-cols-1 gap-3 sm:mt-14 sm:grid-cols-3 sm:gap-4">
          {indicators.map((item, index) => (
            <motion.div
              key={item.label}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.5 }}
              transition={{ duration: 0.5, delay: index * 0.12 }}
              className="flex min-h-[76px] flex-col items-center justify-center rounded-xl border border-[#EAE7DE] bg-[#F3F1EB] px-4 py-3 transition-transform duration-300 hover:-translate-y-1 sm:min-h-[88px]"
            >
              <span
                className={`text-2xl font-bold leading-none sm:text-3xl ${
                  item.accent ? "text-[#E78A35]" : "text-[#193C2B]"
                }`}
              >
                {item.value}
              </span>

              <span className="mt-2 text-[9px] font-semibold tracking-[0.08em] text-[#85877F] sm:text-[10px]">
                {item.label}
              </span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
