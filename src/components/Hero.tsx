// Google Fonts loaded through Next.js (downloaded at build time, no layout shift)
import { Sora, Inter, Plus_Jakarta_Sans } from "next/font/google";

// Font configurations must live outside the component,
// so they are created only once and not on every render.
// "latin" downloads only the characters we need (including accents).
const sora = Sora({
  subsets: ["latin"],
}); // Used in the main title (h1)

const inter = Inter({
  subsets: ["latin"],
}); // Used in the description paragraph and the CTA button

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
}); // Used in the highlights row

// Next.js optimized image component (resizes, converts to WebP, lazy-loads)
import Image from "next/image";

export default function Hero() {
  return (
    // "relative" makes this section the reference point for every
    // "absolute" element inside it (the image and the scroll indicator).
    // The id allows anchor links (href="#inicio") to scroll here.
    <section id="inicio" className="relative w-full h-[822px]">
      {/* Background image.
          "fill" stretches the image to cover its parent (the section),
          "object-cover" crops it without distortion (like background-size: cover),
          "priority" loads it first because it is visible right away,
          "brightness-50" darkens it so the white text is readable. */}
      <Image
        src="/images/fazenda-de-fruta.jpg"
        alt="Pomar no Vale do São Francisco ao pôr do sol"
        fill
        priority
        className="object-cover brightness-50"
      />
       {/* Content wrapper.
          "relative z-10" puts the content above the absolute image.
          "flex flex-col" stacks the blocks vertically.
          The left/top padding matches the Figma positions. */}
    <div className="relative z-10 h-full flex flex-col justify-start pl-[38px] pt-[108px] text-white">

      {/* 1. Badge (pill-shaped label).
            "w-fit" keeps it only as wide as its content;
            without it, a flex-col child stretches to full width. */}

    <div className="flex items-center gap-[15px] w-fit px-[19px] py-[8px] rounded-full border-2 border-[#2A5A3B]/60 bg-[#163422]/80">
      {/* Orange dot: an empty square turned into a circle with rounded-full */}
      <span className="w-2.5 h-2.5 rounded-full bg-[#EFA13C]"></span>
      <span className="font-[Arial] font-bold text-[21px] leading-[32px] tracking-[0.5px] text-[#B6DCC0]">
      OPERAÇÃO CORPORATIVA & REDES GLOBAIS
      </span>
    </div>

  {/* 2. Title box ("glass" effect).
      bg-white/5 = white at 5% opacity,
      border-white/10 = subtle white border,
      backdrop-blur blurs the photo behind the box.
      "-ml-[5px]" pulls the box 5px left to match the design. */}
  <div className="flex flex-col w-[825px] mt-[17px] -ml-[5px] pl-[32px] pt-[25px] pb-[23px] rounded-[49px] bg-white/5 border-[1.5px] border-white/10 backdrop-blur-[3px]">
  {/* Main title of the page: the only h1 on the page (SEO and accessibility).
      Line height equal to font size and negative letter spacing
      keep the big text tight, as in the design. */}
   <h1 className={`${sora.className} text-[73px] font-bold leading-[73px] tracking-[-1.8px] mt-[18px]`}>
    {/* First line highlighted in yellow */}
      <span className="text-[#FABB05]">Frutas selecionadas</span>
      <br />
      para quem compra
      <br />
      em escala.
    </h1>
  </div>

  {/* 3. Description paragraph.
      "ml-[28px]" aligns it with the title text (not with the box edge).
      "max-w" limits the width so the text wraps like in the design.
      text-white/80 = white at 80% opacity (softer than the title). */}
<p className={`${inter.className} mt-[9px] ml-[28px] max-w-[896px] text-[24px] leading-[38px] font-light text-white/80`}>
  Conectamos produção, qualidade e distribuição para abastecer supermercados,
  <br />
  distribuidores e grandes compradores.
</p>

{/* 4. Bottom row: highlights on the left, button on the right.
    "justify-between" pushes each group to one side.
    "pr-[61px]" keeps the button away from the right edge. */}
<div className="flex justify-between items-center mt-[37px] ml-[28px] pr-[61px]">

    {/* Highlights: three items separated by small dots.
      The <p> sets the regular (gray) text style,
      and the <span> overrides it for the bold (white) part. */}
  <div className={`${jakarta.className} flex items-center gap-[31px]`}>
  <p className="text-[18px] leading-[26px] font-normal text-[#D4D4D8]">
    <span className="text-[21px] leading-[31px] font-bold text-white">GlobalG.A.P</span> Certificação
  </p>
  {/* Dot separator */}
  <span className="w-1.5 h-1.5 rounded-full bg-white/30"></span>

  <p className="text-[18px] leading-[26px] font-normal text-[#D4D4D8]">
    <span className="text-[21px] leading-[31px] font-bold text-white">+20 Anos</span> de Tradição
  </p>
  {/* Dot separator */} 
  <span className="w-1.5 h-1.5 rounded-full bg-white/30"></span>

  <p className="text-[18px] leading-[26px] font-normal text-[#D4D4D8]">
    <span className="text-[21px] leading-[31px] font-bold text-white">Packing House</span> Própria
  </p>
</div>
  
  {/* Call-to-action button: links to the products section.
   Transparent with a white border; on hover it gets
    the same "glass" effect as the title box. */}
  <a
  href="#produtos"
  className={`${inter.className} text-[14px] leading-[20px] font-semibold text-white px-[32px] pt-[16px] pb-[17px] rounded-[6px] border-2 border-white/30 hover:bg-white/5 hover:backdrop-blur-[3px]`}>
  VER CATÁLOGO
  </a>
</div>
</div>

{/* Scroll indicator: a mouse icon at the bottom center of the section.
    "absolute bottom-[32px]" places it near the bottom edge.
    "left-1/2 -translate-x-1/2" centers it horizontally:
    left-1/2 moves its left edge to the middle,
    -translate-x-1/2 pulls it back by half of its own width.
    It is also a link to the next section. */}
<a
  href="#o-grupo"
  className="absolute bottom-[32px] left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-3 text-white/70"
>
  {/* Mouse body: a tall, narrow box with fully rounded corners */}
  <span className="flex justify-center w-[26px] h-[42px] pt-2 rounded-full border-2 border-white/50">
  {/* Mouse wheel: a small bar that bounces (Tailwind's built-in animation) */}
    <span className="w-1 h-2 rounded-full bg-white animate-bounce"></span>
  </span>
  <span className="text-[12px] tracking-[2px]">ROLE PARA EXPLORAR</span>
</a>

</section>
  );
}