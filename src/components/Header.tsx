"use client";

//Import the Plus Jakarta Sans font from Google Fonts
import { Plus_Jakarta_Sans } from "next/font/google";

import { useState } from "react";

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
});

//Create a header component with a logo and navigation links
export default function Header() {
  // Selected language (starts with PT)
  const [idioma, setIdioma] = useState("PT");

  return (
    //Create a header class with flexbox to align items horizontally and space them out
    <header className={`${jakarta.className} flex justify-between items-center w-full h-[96px] pl-[38px] pr-[53px] text-[#14261C]`}>
    {/*Create a div for the logo*/}
     <div className="flex-1 flex items-center">
      <a href="/" aria-label="Grupo EuroFrut - página inicial" className="block">
        <img src="/images/logo-eurofrutflow.svg" alt="Logo Eurofrut Grupo" className="block h-[62px] w-auto" />
      </a>
     </div>
    {/*Create a nav element with links to different sections of the page*/}
      <nav className="flex gap-[44px] text-[19px] font-medium leading-[28px]">
        <a href="#o-grupo">O grupo</a>
        <a href="#produtos">Produtos</a>
        <a href="#qualidade">Qualidade</a>
        <a href="#sou-produtor">Sou Produtor</a>
        <a href="#contato">Contato</a>
        </nav>
        
    {/*Create a div for the language selector*/}
      <div className="flex-1 flex justify-end">
        <div className="flex items-center gap-3 h-[40px] px-4 rounded-full border-2 border-[#E2E0D6] text-[16px] leading-[22px]">
          <span className="w-2.5 h-2.5 rounded-full bg-[#0A9467]"></span>
          <button
            onClick={() => setIdioma("PT")}
            className={`font-semibold transition-colors cursor-pointer ${idioma === "PT" ? "text-[#14261C]" : "text-gray-400 hover:text-[#14261C]"}`}>
            PT
          </button>

          <span className="text-gray-300">·</span>

          <button
            onClick={() => setIdioma("EN")}
            className={`font-semibold transition-colors cursor-pointer ${idioma === "EN" ? "text-[#14261C]" : "text-gray-400 hover:text-[#14261C]"}`}>
            EN
          </button>

          <span className="text-gray-300">·</span>

          <button
            onClick={() => setIdioma("ES")}
            className={`font-semibold transition-colors cursor-pointer ${idioma === "ES" ? "text-[#14261C]" : "text-gray-400 hover:text-[#14261C]"}`}>
            ES
          </button>
        </div>
      </div>

      
    </header>
    
  );
}
