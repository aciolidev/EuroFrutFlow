
"use client";

import { useState, type FormEvent } from "react";
import { motion } from "motion/react";
import { MapPin, ArrowUpRight, ArrowRight } from "lucide-react";

const regions = [
  {
    name: "Nordeste",
    cities: "Mossoró (RN), Vale do São Francisco (PE/BA), Jaguaribe (CE)",
    products: "Melão, Mamão, Uva, Manga, Maracujá",
  },
  {
    name: "Sudeste",
    cities: "São Paulo (SP), Minas Gerais (MG), Espírito Santo (ES), Rio de Janeiro (RJ)",
    products: "Limão, Abacate, Mamão, Manga",
  },
  {
    name: "Centro-Oeste",
    cities: "Goiás (GO), Mato Grosso (MT)",
    products: "Abacate, Manga",
  },
];

export default function CommercialContact() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const subject = encodeURIComponent("Solicitação de atendimento comercial B2B");
    const body = encodeURIComponent(
      `Olá, gostaria de solicitar atendimento comercial.\n\nNome: ${name}\nE-mail profissional: ${email}`
    );

    window.location.href = `mailto:comercial@eurofruit.com.br?subject=${subject}&body=${body}`;
  }

  return (
    <section
      id="mesa-comercial"
      className="w-full bg-[#FAF9F6] px-6 py-20 sm:px-8 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-6xl">
        {/* Cabeçalho */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
          className="mx-auto max-w-4xl text-center"
        >
          <span className="text-base font-bold uppercase tracking-[0.14em] text-[#087052] sm:text-lg">
            Mesa comercial B2B
          </span>

          <h2 className="mt-5 text-3xl font-bold leading-tight tracking-tight text-[#172033] sm:text-4xl lg:text-[2.75rem]">
            Solicite Atendimento Comercial
          </h2>

          <p className="mx-auto mt-5 max-w-3xl text-base leading-relaxed text-[#657166] sm:text-lg">
            Nossos consultores corporativos realizam o dimensionamento de
            cargas e cotações sob medida para redes de supermercados,
            atacadistas e centros de distribuição.
          </p>
        </motion.div>

        {/* Polos e mapa */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="mx-auto mt-12 grid max-w-5xl grid-cols-1 items-center gap-10 lg:mt-14 lg:grid-cols-[1.35fr_0.85fr] lg:gap-14"
        >
          {/* Polos regionais */}
          <div className="flex flex-col gap-5">
            {regions.map((region, index) => (
              <motion.div
                key={region.name}
                initial={{ opacity: 0, x: -12 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.45, delay: index * 0.1 }}
                className="flex items-center gap-4"
              >
                <div className="flex h-[58px] w-[58px] shrink-0 items-center justify-center rounded-full bg-[#E7EEE9] sm:h-[64px] sm:w-[64px]">
                  <MapPin
                    size={25}
                    strokeWidth={2.5}
                    className="text-[#F26B21]"
                  />
                </div>

                <div className="min-w-0">
                  <h3 className="text-sm font-bold text-[#26352D] sm:text-base">
                    {region.name}
                  </h3>

                  <p className="mt-1 text-xs leading-relaxed text-[#657166] sm:text-[13px]">
                    <strong className="font-semibold text-[#424D45]">
                      Cidades:
                    </strong>{" "}
                    {region.cities}
                  </p>

                  <p className="text-xs leading-relaxed text-[#657166] sm:text-[13px]">
                    <strong className="font-semibold text-[#424D45]">
                      Produtos:
                    </strong>{" "}
                    {region.products}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Mapa */}
          <motion.div
            initial={{ opacity: 0, scale: 0.97 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="overflow-hidden rounded-xl border border-[#EAE7DE] bg-white shadow-sm"
          >
            <div className="relative h-[230px] w-full sm:h-[270px]">
              <iframe
                title="Mapa de localização de Recife, Pernambuco"
                src="https://maps.google.com/maps?q=Recife%2C%20Pernambuco&t=&z=13&ie=UTF8&iwloc=&output=embed"
                className="h-full w-full border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />

              <a
                href="https://www.google.com/maps/search/?api=1&query=Recife%2C%20Pernambuco"
                target="_blank"
                rel="noopener noreferrer"
                className="absolute left-3 top-3 inline-flex items-center gap-1 rounded-md bg-white px-2.5 py-1.5 text-[10px] font-semibold text-[#2765A8] shadow-sm transition-colors hover:bg-[#F2F5F9]"
              >
                Open in Maps
                <ArrowUpRight size={12} />
              </a>
            </div>
          </motion.div>
        </motion.div>

        {/* Formulário */}
        <motion.form
          onSubmit={handleSubmit}
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mx-auto mt-12 max-w-5xl sm:mt-14"
        >
          <div className="grid grid-cols-1 gap-5">
            <div>
              <label
                htmlFor="commercial-name"
                className="mb-2 block text-xs font-semibold text-[#35473B] sm:text-sm"
              >
                Nome completo
              </label>

              <input
                id="commercial-name"
                name="name"
                type="text"
                required
                autoComplete="name"
                value={name}
                onChange={(event) => setName(event.target.value)}
                placeholder="Seu nome completo"
                className="h-12 w-full rounded-lg border border-[#E7E4DC] bg-white px-4 text-sm text-[#26352D] outline-none transition-all placeholder:text-[#A5AAA4] focus:border-[#1F5C3A] focus:ring-2 focus:ring-[#1F5C3A]/10"
              />
            </div>

            <div>
              <label
                htmlFor="commercial-email"
                className="mb-2 block text-xs font-semibold text-[#35473B] sm:text-sm"
              >
                E-mail profissional
              </label>

              <input
                id="commercial-email"
                name="email"
                type="email"
                required
                autoComplete="email"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                placeholder="exemplo@empresa.com"
                className="h-12 w-full rounded-lg border border-[#E7E4DC] bg-white px-4 text-sm text-[#26352D] outline-none transition-all placeholder:text-[#A5AAA4] focus:border-[#1F5C3A] focus:ring-2 focus:ring-[#1F5C3A]/10"
              />
            </div>
          </div>

          <div className="mt-7 flex justify-center">
            <button
              type="submit"
              className="inline-flex items-center gap-2 rounded-full bg-[#F26B00] px-6 py-2.5 text-sm font-semibold text-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#DB5E00] hover:shadow-md"
            >
              Enviar
              <ArrowRight size={16} />
            </button>
          </div>
        </motion.form>
      </div>
    </section>
  );
}
