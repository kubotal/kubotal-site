import { BackgroundPaths } from "@/components/ui/background-paths";
import { Boxes } from "@/components/ui/background-boxes";
import GradientMenu from "@/components/ui/gradient-menu";
import { Hero } from "@/components/ui/animated-hero";
import FeatureSection from "@/components/ui/stack-feature-section";
import { cn } from "@/lib/utils";

function HeroDemo() {
  return (
    <div className="block">
      <Hero />
    </div>
  );
}

function DemoBackgroundPaths() {
  return <BackgroundPaths title="Kubotal Data Platform" />;
}

const DemoOne = () => {
  return (
    <div className="flex h-screen w-full items-center justify-center">
      <GradientMenu />
    </div>
  );
};

function BackgroundBoxesDemo() {
  return (
    <div className="relative flex h-96 w-full flex-col items-center justify-center overflow-hidden rounded-lg bg-slate-900">
      <div className="pointer-events-none absolute inset-0 z-20 h-full w-full bg-slate-900 [mask-image:radial-gradient(transparent,white)]" />
      <Boxes />
      <h1 className={cn("relative z-20 text-xl text-white md:text-4xl")}>
        Kubotal Infrastructure
      </h1>
      <p className="relative z-20 mt-2 text-center text-neutral-300">
        Data, Kubernetes and AI platforms.
      </p>
    </div>
  );
}

function StackFeatureDemo() {
  return <FeatureSection />;
}

export { BackgroundBoxesDemo, DemoBackgroundPaths, DemoOne, HeroDemo, StackFeatureDemo };
