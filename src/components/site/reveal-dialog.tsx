import { useRef } from "react"
import { ArrowRight, Megaphone } from "lucide-react"
import { toast } from "sonner"

import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { HACK4FUTO_LINK } from "@/lib/config"

const STUBBORN_LINES = [
  "The landlord said no.",
  "NEPA took the light for that idea.",
  "Even Ronaldo's visa got denied. Go and register for Hack4FUTO.",
  "The jollof has finished. It never started. Hack4FUTO awaits.",
]

export function RevealDialog({
  open,
  onOpenChange,
}: {
  open: boolean
  onOpenChange: (open: boolean) => void
}) {
  const stubbornCount = useRef(0)

  function handleStubborn() {
    toast(STUBBORN_LINES[stubbornCount.current % STUBBORN_LINES.length])
    stubbornCount.current++
    onOpenChange(false)
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="rounded-none border-[3px] border-ink text-center shadow-hard-lg sm:max-w-lg">
        <DialogHeader className="items-center gap-1">
          <div className="text-5xl" aria-hidden="true">
            😭📢
          </div>
          <DialogTitle className="font-display text-3xl uppercase leading-none sm:text-4xl">
            There is <span className="text-destructive">NO</span> Hack4Eziobodo!
          </DialogTitle>
          <DialogDescription className="mx-auto max-w-[40ch] text-base">
            You've been bamboozled. The jollof was never real.{" "}
            <strong className="text-foreground">But HACK4FUTO is 100% real</strong>{" "}
            — same energy, actual venue, actual WiFi, actual prizes. Register
            before the slots finish like borehole water.
          </DialogDescription>
        </DialogHeader>
        <div className="flex flex-col gap-2.5">
          <Button
            size="lg"
            className="h-12 rounded-none border-2 border-ink text-base font-bold shadow-hard"
            render={
              <a href={HACK4FUTO_LINK} target="_blank" rel="noopener noreferrer" />
            }
          >
            <Megaphone /> Take me to Hack4FUTO registration <ArrowRight />
          </Button>
          <Button
            variant="outline"
            className="rounded-none border-2 border-dashed border-muted-foreground"
            onClick={handleStubborn}
          >
            No, I still want Hack4Eziobodo
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  )
}
