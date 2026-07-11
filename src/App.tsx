import { ArrowRight, MapPin } from "lucide-react"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { ThemeToggle } from "@/components/site/theme-toggle"

const HACK4FUTO_LINK = "https://hack4futo.org/register?ref=H4F-3E3UA"

export default function App() {
  return (
    <div className="flex h-dvh flex-col overflow-hidden">
      <header className="flex items-center justify-between px-5 py-4">
        <span className="text-sm font-bold tracking-wide">
          HACK4<span className="text-primary dark:text-ring">EZIOBODO</span>
        </span>
        <ThemeToggle />
      </header>

      <section className="flex flex-1 flex-col items-center justify-center px-5 text-center">
        <Badge variant="outline" className="mb-6 gap-1.5 px-3 py-1 text-xs">
          <MapPin className="size-3" aria-hidden="true" />
          Eziobodo · Owerri West · 48 hours
        </Badge>
        <h1 className="max-w-3xl text-5xl font-bold tracking-tight text-balance sm:text-7xl">
          HACK4<span className="text-primary dark:text-ring">EZIOBODO</span>
        </h1>
        <p className="mt-5 max-w-[44ch] text-lg text-muted-foreground sm:text-xl">
          The world's first lodge-based hackathon. Code, jollof, and vibes — no
          gree for anybody.
        </p>
        <Button
          size="lg"
          className="mt-9 h-12 px-8 text-base"
          render={
            <a href={HACK4FUTO_LINK} target="_blank" rel="noopener noreferrer" />
          }
        >
          Register <ArrowRight />
        </Button>
        <p className="mt-4 text-xs text-muted-foreground">
          ₦0 entry · free jollof for the first 100
        </p>
      </section>

      <footer className="px-5 py-4 text-center text-xs text-muted-foreground">
        Hack4Eziobodo is not affiliated with anything. Not even Eziobodo.
      </footer>
    </div>
  )
}
