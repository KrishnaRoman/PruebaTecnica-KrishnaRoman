import { ChatWidget } from "@/components/chat/chat-widget"
import {
  Header,
  HeroSection,
  FeaturesSection,
  HowItWorksSection,
  TechStackSection,
  Footer
} from "@/components/landing/sections"

export default function Home() {
  return (
    <main className="min-h-screen">
      <Header />
      <HeroSection />
      <FeaturesSection />
      <HowItWorksSection />
      <TechStackSection />
      <Footer />

      {/* Floating Chat Widget */}
      <ChatWidget />
    </main>
  )
}
