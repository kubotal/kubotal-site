import { type MouseEventHandler } from "react";
import { motion } from "framer-motion";
import { MoveRight, PhoneCall } from "lucide-react";

import { Button } from "@/components/ui/button";

type HeroProps = {
  onContactNavigate?: MouseEventHandler<HTMLAnchorElement>;
  onOpenSourceNavigate?: MouseEventHandler<HTMLAnchorElement>;
};

function Hero({ onContactNavigate, onOpenSourceNavigate }: HeroProps) {
  return (
    <div className="studio-animated-hero relative z-[4] w-full">
      <div className="container mx-auto">
        <div className="flex flex-col items-center justify-center gap-8 py-16 text-center lg:py-28">
          <Button asChild variant="secondary" size="sm" className="gap-3 rounded-full border border-slate-200/80 bg-white/80 px-5 text-slate-700 shadow-[0_18px_50px_rgba(23,37,68,0.08)] backdrop-blur">
            <a href="/open-source" onClick={onOpenSourceNavigate}>
              Data · Kubernetes · IA <MoveRight className="h-4 w-4" />
            </a>
          </Button>
          <motion.div className="flex max-w-5xl flex-col items-center gap-5" initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.65 }}>
            <h1 className="max-w-5xl text-center text-[clamp(4.1rem,8vw,7.4rem)] font-black leading-[0.92] tracking-[-0.055em] text-slate-950">
              <span className="block">Data platforms for</span>
              <span className="block bg-gradient-to-r from-blue-500 via-blue-700 to-indigo-500 bg-clip-text text-transparent">AI teams</span>
            </h1>
            <p className="max-w-2xl text-center text-lg leading-relaxed tracking-tight text-muted-foreground md:text-xl">
              Kubotal conçoit, déploie et opère des infrastructures data ouvertes pour industrialiser les usages IA.
            </p>
          </motion.div>
          <div className="flex flex-wrap justify-center gap-3">
            <Button asChild size="lg" className="gap-3 rounded-xl bg-slate-950 px-7 text-white shadow-[0_22px_70px_rgba(15,23,42,0.18)] hover:bg-blue-600">
              <a href="/contact" onClick={onContactNavigate}>
                Discuter d’un projet <MoveRight className="h-4 w-4" />
              </a>
            </Button>
            <Button asChild size="lg" variant="outline" className="gap-3 rounded-xl border-slate-200 bg-white/70 px-7 text-slate-950 backdrop-blur hover:bg-white">
              <a href="mailto:contact@kubotal.com">
                Planifier un échange <PhoneCall className="h-4 w-4" />
              </a>
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}

export { Hero };
