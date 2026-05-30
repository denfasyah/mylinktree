import { BackgroundLayer } from "@/components/layout/BackgroundLayer";
import { Footer } from "@/components/layout/Footer";
import { ProfileSection } from "@/components/shared/ProfileSection";
import { ActiveDirectories } from "@/components/shared/ActiveDirectories";

export default function Home() {
  return (
    <div className="text-white min-h-screen relative overflow-x-hidden" style={{ fontFamily: '"JetBrains Mono", monospace' }}>
      <BackgroundLayer />

      <main className="max-w-[1280px] mx-auto px-margin-mobile md:px-margin-desktop py-16 flex flex-col items-center gap-16 relative z-30">
        <ProfileSection />

        {/* Main Content Area */}
        <div className="w-full max-w-2xl flex flex-col gap-12">
          <ActiveDirectories />
          
          <div className="pixel-bubbly-btn bg-[#170662] border-primary/50 p-8">
            <p className="pixel-button-label text-on-surface text-center normal-case leading-relaxed">
              "Never stop learning bcz tech never stop growing."
            </p>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
