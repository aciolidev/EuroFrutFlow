
"use client";

import { motion } from "motion/react";

const historia = [
  {
    ano: "2000",
    titulo: "ORIGEM",
    descricao:
      "Constituição das empresas Jundal, voltadas para exportação, e EuroFrut, inicialmente direcionadas ao mercado interno.",
  },
  {
    ano: "2008",
    titulo: "PRODUÇÃO E DISTRIBUIÇÃO",
    descricao:
      "Parcerias nos polos produtivos de São Francisco, Sudeste e Nordeste.",
  },
  {
    ano: "2016",
    titulo: "MERCADO NACIONAL",
    descricao:
      "Ampliação da rede de distribuição e consolidação de parcerias com importantes players do setor.",
  },
  {
    ano: "2025 - 2026",
    titulo: "EXPORTAÇÃO",
    descricao:
      "Frotas monitoradas com controle de atmosfera para abastecimento contínuo.",
    destaque: true,
  },
];

export default function InstitutionalTimeline() {
  return (
    <section className="bg-white py-24 px-6">
      <div className="max-w-[760px] mx-auto">

        {/* Cabeçalho */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <span className="text-[#16805B] font-bold text-[14px] tracking-[1.4px]">
            TRAJETÓRIA INSTITUCIONAL
          </span>

          <h2 className="text-[#172033] font-bold text-[38px] leading-tight tracking-[-1.2px] mt-2">
            Do campo ao seu negócio.
          </h2>

          <p className="text-[#758197] text-[16px] leading-[25px] mt-3 max-w-[650px] mx-auto">
            O Grupo EuroFrut consolidou mais de duas décadas de expertise em
            cadeia de suprimentos agrícolas, alinhando produtores certificados
            à demanda exigente do grande varejo.
          </p>
        </motion.div>

        {/* Linha do tempo */}
        <div className="relative pl-[36px] max-w-[650px] mx-auto">

          {/* Linha vertical */}
          <div className="absolute left-[5px] top-[5px] bottom-[8px] w-[1px] bg-[#DCE3EA]" />

          <div className="flex flex-col gap-[30px]">
            {historia.map((item, index) => (
              <motion.div
                key={item.ano}
                initial={{ opacity: 0, x: 15 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.4 }}
                transition={{ duration: 0.5, delay: index * 0.12 }}
                className="relative"
              >
                {/* Marcador */}
                <div
                  className={`absolute -left-[36px] top-[4px] w-[12px] h-[12px] rounded-full border-2 border-white ${
                    item.destaque
                      ? "bg-[#168B4B] shadow-[0_0_0_1px_#168B4B]"
                      : index === 0
                      ? "bg-[#172033]"
                      : "bg-[#A0AEC0]"
                  }`}
                />

                {/* Conteúdo */}
                <span
                  className={`block text-[13px] font-bold mb-[5px] ${
                    item.destaque
                      ? "text-[#E45C35]"
                      : "text-[#526078]"
                  }`}
                >
                  {item.ano}
                </span>

                <h3 className="text-[#202B3C] font-bold text-[15px] leading-[21px]">
                  {item.titulo}
                </h3>

                <p className="text-[#8290A5] text-[14px] leading-[22px] mt-[5px] max-w-[580px]">
                  {item.descricao}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
