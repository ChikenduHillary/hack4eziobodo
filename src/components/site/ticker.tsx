const LINE =
  "UP NEPA ⚡ SIUUU ⚽ NO GREE FOR ANYBODY 🔥 JOLLOF IS LOADING 🍚 WHO DEY BREET? 😤 GEN HAS FUEL (FOR NOW) ⛽ ANKARA & AGBADA ALLOWED 🕴️ "

export function Ticker() {
  return (
    <div
      aria-hidden="true"
      className="overflow-hidden whitespace-nowrap border-b-2 border-ink bg-keke py-2 text-[#14251A]"
    >
      <div className="animate-tick inline-block text-sm font-bold tracking-widest uppercase">
        {LINE}
        {LINE}
      </div>
    </div>
  )
}
