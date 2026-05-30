import { FaGithub, FaLinkedin, FaTiktok, FaDiscord } from "react-icons/fa6";
import { PixelBubblyBtn } from "./PixelBubblyBtn";

export function SocialLinks() {
  return (
    <div className="flex flex-row md:gap-6 gap-4">
      {/* GitHub */}
      <PixelBubblyBtn
        href="https://github.com/denfasyah"
        className="bg-[#8b26ce] p-5 flex items-center justify-center text-white"
      >
        <FaGithub size={32} />
      </PixelBubblyBtn>

      {/* LinkedIn */}
      <PixelBubblyBtn
        href="#"
        className="bg-[#f82ffa] p-5 flex items-center justify-center text-white"
      >
        <FaLinkedin size={32} />
      </PixelBubblyBtn>

      {/* TikTok */}
      <PixelBubblyBtn
        href="https://www.tiktok.com/@adentni"
        className="bg-[#03f7ff] p-5 flex items-center justify-center text-[#170662]"
      >
        <FaTiktok size={32} />
      </PixelBubblyBtn>

      {/* Discord */}
      <PixelBubblyBtn
        href="https://discord.com/1022179095175495701"
        className="bg-[#8b26ce] p-5 flex items-center justify-center text-white"
      >
        <FaDiscord size={32} />
      </PixelBubblyBtn>
    </div>
  );
}
