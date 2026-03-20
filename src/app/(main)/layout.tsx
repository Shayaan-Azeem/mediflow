import { MobileNav } from "@/components/mobile-nav";

export default function MainLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-dvh bg-[radial-gradient(140%_100%_at_10%_0%,#fde68a_0%,#fde68a_14%,#fed7aa_28%,#fecaca_44%,#e9d5ff_62%,#bfdbfe_80%,#f8fafc_100%)] px-3 py-4 sm:px-6 sm:py-8">
      <div className="mx-auto w-full max-w-[420px]">
        <div className="relative min-h-[100dvh] overflow-hidden rounded-[30px] border border-white/80 bg-[linear-gradient(180deg,#fde68a_0%,#fde68a_12%,#fef3c7_26%,#ffedd5_42%,#fee2e2_58%,#ede9fe_74%,#dbeafe_88%,#ffffff_100%)] shadow-[0_18px_44px_rgba(15,23,42,0.16)] sm:min-h-[860px]">
          {children}
          <MobileNav />
        </div>
      </div>
    </div>
  );
}
