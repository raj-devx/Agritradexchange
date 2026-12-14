import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { ScrollProgress } from "@/components/scroll-progress";
import { MobileActionBar } from "@/components/mobile-action-bar";
import { WhatsAppButton } from "@/components/whatsapp-button";

export default function PublicLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-full flex-col pb-[4.5rem] md:pb-0">
      <ScrollProgress />
      <SiteHeader />
      <main className="flex-1 bg-cream/60">{children}</main>
      <SiteFooter />
      <MobileActionBar />
      <WhatsAppButton />
    </div>
  );
}
