import React from "react";
import {
  Gamepad2,
  Glasses,
  Globe,
  Smartphone,
  Palette,
  BrainCircuit,
  Film,
  ShieldAlert,
  Layers,
  Compass,
  FlaskConical,
  Code2,
  Rocket,
  ShieldCheck,
  Sparkles,
} from "lucide-react";

const ICON_MAP: Record<string, React.ComponentType<{ className?: string }>> = {
  Gamepad2,
  Glasses,
  Globe,
  Smartphone,
  Palette,
  BrainCircuit,
  Film,
  ShieldAlert,
  Layers,
  Compass,
  FlaskConical,
  Code2,
  Rocket,
  ShieldCheck,
  Sparkles,
};

export function DynamicIcon({
  name,
  className = "h-5 w-5",
}: {
  name: string;
  className?: string;
}) {
  const IconComp = ICON_MAP[name] || Sparkles;
  return <IconComp className={className} />;
}
