//Import the Plus Jakarta Sans font from Google Fonts
import { Plus_Jakarta_Sans } from "next/font/google";

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
});

//Create a header component with a logo and navigation links
export default function Header() {
  return (
    //Create a header class with flexbox to align items horizontally and space them out
    <header className="${jakarta.className} flex justify-between items-center w-full h-[130px] pl-[38px] pr-[53px] bg-white text-[#14261C]">
    {/*Create a div for the logo*/}
      <div className="flex-1">
        <img src="/images/logo-eurofrutflow.svg" alt="Logo Eurofrut Grupo" className="h-[83px] w-auto" />
      </div>
    {/*Create a nav element with links to different sections of the page*/}
      <nav className="flex gap-[58px] text-[25px] font-medium leading-[36px]">
        <a href="#o-grupo">O grupo</a>
        <a href="#produtos">Produtos</a>
        <a href="#qualidade">Qualidade</a>
        <a href="#sou-produtor">Sou Produtor</a>
        <a href="#contato">Contato</a>
        </nav>
        
    {/*Create a div for the language selector*/}
      <div className="flex-1 flex justify-end">
        <div className="flex items-center gap-3 h-[50px] px-5 rounded-full border-2 border-[#E2E0D6] text-[20px] leading-[27px]">
          <span className="w-3 h-3 rounded-full bg-[#0A9467]"></span>
          <button className="text-gray-400 hover:text-[#14261C] transition-colors cursor-pointer">PT</button>
          <span className="text-gray-300">·</span>
          <button className="text-gray-400 hover:text-[#14261C] transition-colors cursor-pointer">EN</button>
          <span className="text-gray-300">·</span>
          <button className="text-gray-400 hover:text-[#14261C] transition-colors cursor-pointer">ES</button>
        </div>
      </div>

      
    </header>
    
  );
}
