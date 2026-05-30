import { ArrowRight } from "lucide-react";
import { PixelBubblyBtn } from "./PixelBubblyBtn";

const DIRECTORIES = [
  { id: "01", title: "01_PORTOFOLIO", url: "#", bgColor: "bg-[#8b26ce]", textColor: "text-white" },
  { id: "02", title: "02_STREAM ANIME", url: "https://aniden-nime.vercel.app/", bgColor: "bg-[#f82ffa]", textColor: "text-white" },
  { id: "03", title: "03_MOVIE LIST", url: "https://den-flix.vercel.app/", bgColor: "bg-[#03f7ff]", textColor: "text-[#170662]" },
  { id: "04", title: "04_AI LEARNING", url: "https://aiden-frontend-345077426356.us-central1.run.app/", bgColor: "bg-[#8b26ce]", textColor: "text-white" },
];

export function ActiveDirectories() {
  return (
    <div 
      className="bg-[#170662]/90 border-black p-2 shadow-[12px_12px_0px_#000] rounded-xl overflow-hidden"
      style={{ borderWidth: "6px" }}
    >
      <div 
        className="dither-container px-6 py-4 border-black flex justify-between items-center rounded-t-lg"
        style={{ borderBottomWidth: "4px" }}
      >
        <span className="pixel-button-label text-primary font-bold">Active Directories</span>
        <span className="text-[12px] text-tertiary font-mono animate-pulse font-bold">WEBSITE</span>
      </div>
      <div className="p-8 flex flex-col gap-6">
        {DIRECTORIES.map((dir) => (
          <PixelBubblyBtn
            key={dir.id}
            href={dir.url}
            className={`${dir.bgColor} ${dir.textColor} w-full px-8 py-5 flex justify-between items-center group`}
          >
            <span className="pixel-button-label">{dir.title}</span>
            <ArrowRight className="group-hover:translate-x-2 transition-transform" />
          </PixelBubblyBtn>
        ))}
      </div>
    </div>
  );
}
