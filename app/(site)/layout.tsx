import { MotionProvider } from "@/components/motion/motion-provider"
import { PaperFilter } from "@/components/site/asterisk"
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
        <div className="grain relative flex min-h-svh flex-col">
          <PaperFilter />
          <SkipLink />
          <Header />
          <SubNav />
          {children}
        </div>
      </MotionProvider>
    </LanguageProvider>
  )
}
