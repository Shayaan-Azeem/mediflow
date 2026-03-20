import { MobileNav } from "@/components/mobile-nav";

export default function MainLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-dvh bg-[linear-gradient(180deg,#fffdf4_0%,#fef7dd_45%,#fefbf0_100%)] px-3 py-4 sm:px-6 sm:py-8">
      <div className="mx-auto w-full max-w-[420px]">
        <div className="relative min-h-[100dvh] overflow-hidden rounded-[30px] border border-white/80 bg-[linear-gradient(180deg,#fde68a_0%,#fef3c7_28%,#fff8e1_52%,#fffdf2_76%,#ffffff_100%)] shadow-[0_18px_44px_rgba(15,23,42,0.16)] sm:min-h-[860px]">
          {children}
          <MobileNav />
        </div>
      </div>
    </div>
  );
}
