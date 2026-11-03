"use client";

import { motion } from "motion/react";
import { Plus_Jakarta_Sans } from "next/font/google";

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
});

const etapas = [
  { numero: "01", icone: "produtor.svg", titulo: "Produtor", descricao: "Colheita orientada no campo" },
  { numero: "02", icone: "originacao.svg", titulo: "Originação", descricao: "Seleção e conformidade" },
  { numero: "03", icone: "packing-house.svg", titulo: "Packing House", descricao: "Padronização e embalo" },
  { numero: "04", icone: "distribuicao.svg", titulo: "Distribuição", descricao: "Cadeia de frio e rastreio" },
  { numero: "05", icone: "porto.svg", titulo: "Porto", descricao: "Exportação marítima" },
  { numero: "06", icone: "mercado.svg", titulo: "Mercado", descricao: "Gôndola e mesa do cliente" },
];

export default function FlowSteps() {
  return (
    <div className={`${jakarta.className} flex justify-center gap-[100px] pt-20 pb-0`}>
      {etapas.map((etapa, index) => (
        <motion.div
          key={etapa.numero}
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5, delay: index * 0.1 }}
          className="flex flex-col items-center text-center w-[204px] p-[22px] rounded-[26px] bg-white border border-[#E2E0D4] shadow-xs"
        >
          <div className="flex items-center justify-center w-[52px] h-[52px] rounded-[17px] bg-[#ECFDF5]">
            <img src={`/images/icons/${etapa.icone}`} alt="" className="w-6 h-6" />
          </div>
          <span className="mt-[17px] font-bold text-[12px] leading-[18px] tracking-[0.6px] text-[#E37A24]">
            ETAPA {etapa.numero}
          </span>
          <h3 className="mt-[4px] font-bold text-[17px] leading-[26px] text-[#14261C]">
            {etapa.titulo}
          </h3>
          <p className="mt-[4px] font-normal text-[14px] leading-[19px] text-[#68706B]">
            {etapa.descricao}
          </p>
        </motion.div>
      ))}
    </div>
  );
}