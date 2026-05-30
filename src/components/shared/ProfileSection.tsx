import Image from "next/image";
import { PixelBubblyBtn } from "./PixelBubblyBtn";
import { SocialLinks } from "./SocialLinks";

export function ProfileSection() {
  return (
    <section className="flex flex-col items-center gap-8">
      <div className="relative">
        <div
          className="w-48 h-48 bg-surface-container shadow-[8px_8px_0px_#000]"
          style={{
            border: "8px solid rgb(3, 247, 255)",
            boxShadow: "rgb(0, 0, 0) 0px 0px 0px 8px",
            borderRadius: "50%",
          }}
        >
          <Image
            className="w-full h-full object-cover rounded-full"
            src="/profile.jpg"
            alt="Profile Picture"
            width={192}
            height={192}
            priority
          />
        </div>
      </div>
      <div className="text-center">
        <h1
          className="pixel-header-text text-5xl md:text-7xl mb-5"
          style={{
            color: "rgb(3, 247, 255)",
            textShadow: "rgb(248, 47, 250) 4px 4px 0px, rgb(0, 0, 0) 8px 8px 0px",
          }}
        >
          ADENT
        </h1>
        <PixelBubblyBtn as="div" className="bg-[#8b26ce] md:px-8 px-4 py-3 inline-block">
          <span className="pixel-button-label text-white text-xl md:text-2xl tracking-widest">
            FULL STACK DEVELOPER
          </span>
        </PixelBubblyBtn>
      </div>
      <SocialLinks />
    </section>
  );
}
