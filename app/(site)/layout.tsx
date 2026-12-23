import { MotionProvider } from "@/components/motion/motion-provider"
import { Footer } from "@/components/site/footer"
import { Header, SubNav } from "@/components/site/header"
import { LanguageProvider } from "@/components/site/language"
import { SkipLink } from "@/components/site/skip-link"

export default function SiteLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <LanguageProvider>
      <MotionProvider>
        <div className="relative flex min-h-svh flex-col">
          <SkipLink />
          <Header />
          <SubNav />
          {children}
          <Footer />
        </div>
      </MotionProvider>
    </LanguageProvider>
  )
}
