import Header from "@/components/layout/header";
import Footer from "@/components/block/footer";
import HeaderSpacer from "@/components/ui/header-spacer";
import ChatbotPopup from "@/components/ui/chatbot-popup";

export default function PublicLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <Header />
      <HeaderSpacer />
      <main className="min-h-screen">
          {children}
      </main>
      <Footer />
      <ChatbotPopup />
    </>
  );
}
