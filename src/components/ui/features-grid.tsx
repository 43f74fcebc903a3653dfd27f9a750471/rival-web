"use client";

import { GearIcon, Component2Icon } from "@radix-ui/react-icons";
import { FaLastfm } from "react-icons/fa";
import { RiVoiceAiLine } from "react-icons/ri";
import { FaWandMagicSparkles } from "react-icons/fa6";
import { GlowingEffect } from "@/components/ui/glowing-effect";

const features = [
  {
    title: "Advanced Moderation",
    description:
      "Keep your server safe with powerful moderation tools and detailed logs.",
    icon: <FaWandMagicSparkles className="w-5 h-5" />,
    area: "md:[grid-area:1/1/2/7] xl:[grid-area:1/1/2/5]",
  },
  {
    title: "LastFM Integration",
    description:
      "Track and share your music listening stats with your community.",
    icon: <FaLastfm className="w-5 h-5" />,
    area: "md:[grid-area:1/7/2/13] xl:[grid-area:2/1/3/5]",
  },
  {
    title: "VoiceMaster",
    description: "Create and manage dynamic voice channels with full control.",
    icon: <RiVoiceAiLine className="w-5 h-5" />,
    area: "md:[grid-area:2/1/3/7] xl:[grid-area:1/5/3/8]",
  },
  {
    title: "Smart Configuration",
    description: "Customize the bot to perfectly fit your server's needs.",
    icon: <GearIcon className="w-5 h-5" />,
    area: "md:[grid-area:2/7/3/13] xl:[grid-area:1/8/2/13]",
  },
  {
    title: "Enterprise Ready",
    description:
      "Built for scale with 99.9% uptime and enterprise-grade features.",
    icon: <Component2Icon className="w-5 h-5" />,
    area: "md:[grid-area:3/1/4/13] xl:[grid-area:2/8/3/13]",
  },
];

interface GridItemProps {
  area: string;
  icon: React.ReactNode;
  title: string;
  description: string;
  index: number;
}

const GridItem = ({ area, icon, title, description, index }: GridItemProps) => {
  return (
    <li className={`min-h-[14rem] list-none ${area}`}>
      <div
        className="relative h-full rounded-2xl border border-[#D4BCD2]/15 p-2 md:rounded-3xl md:p-3 
        bg-[#D4BCD2]/[0.03] backdrop-blur-sm
        shadow-[0_2px_8px_rgba(212,188,210,0.08),_inset_0_1px_1px_rgba(212,188,210,0.1)]
        hover:border-[#D4BCD2]/18 hover:bg-[#D4BCD2]/[0.04] 
        hover:shadow-[0_3px_10px_rgba(212,188,210,0.09),_inset_0_1px_1px_rgba(212,188,210,0.12)]
        transition-all duration-500"
      >
        <GlowingEffect
          blur={0}
          borderWidth={1.5}
          spread={35}
          glow={true}
          disabled={false}
          proximity={64}
          inactiveZone={0.01}
        />
        <div className="relative flex h-full flex-col justify-between gap-4 overflow-hidden rounded-xl p-6 md:p-6">
          <div className="relative z-10 flex flex-col justify-between gap-3 h-full">
            <div
              className="group relative w-fit rounded-2xl p-3 
              bg-[#D4BCD2]/[0.08] backdrop-blur-md border border-[#D4BCD2]/20
              shadow-[inset_0_1px_1px_rgba(212,188,210,0.2),_0_4px_12px_rgba(212,188,210,0.1),_0_1px_3px_rgba(0,0,0,0.2)] 
              before:absolute before:inset-0 before:rounded-2xl before:bg-gradient-to-br before:from-[#D4BCD2]/[0.05] before:to-transparent 
              before:opacity-0 before:transition-all before:duration-500 hover:before:opacity-100
              after:absolute after:inset-0 after:rounded-2xl after:bg-gradient-to-t after:from-[#D4BCD2]/[0.03] 
              after:to-transparent after:opacity-0 hover:after:opacity-100 after:transition-all after:duration-500
              transition-all duration-500 hover:bg-[#D4BCD2]/[0.09] hover:border-[#D4BCD2]/22
              hover:shadow-[inset_0_1px_1px_rgba(212,188,210,0.22),_0_5px_15px_rgba(212,188,210,0.12),_0_1px_4px_rgba(212,188,210,0.08)]"
            >
              <GlowingEffect
                blur={0}
                borderWidth={1}
                spread={25}
                glow={false}
                disabled={false}
                proximity={32}
                inactiveZone={0.1}
              />
              <div
                className="relative z-10 text-[#D4BCD2]/90 transition-all duration-500 group-hover:text-[#D4BCD2] group-hover:scale-[1.02] 
                group-hover:drop-shadow-[0_0_8px_rgba(212,188,210,0.6)] group-hover:filter"
              >
                {icon}
              </div>
            </div>
            <div className="space-y-3">
              <h3 className="text-xl font-semibold text-balance text-foreground group-hover:translate-x-2 transition duration-200 relative z-10">
                {title}
              </h3>
              <p className="text-sm text-muted-foreground/80 max-w-xs relative z-10">
                {description}
              </p>
            </div>
          </div>
        </div>
      </div>
    </li>
  );
};

export function FeaturesGrid() {
  return (
    <ul className="grid grid-cols-1 grid-rows-none gap-4 md:grid-cols-12 md:grid-rows-3 lg:gap-6 xl:max-h-[40rem] xl:grid-rows-2">
      {features.map((feature, index) => (
        <GridItem
          key={feature.title}
          area={feature.area}
          icon={feature.icon}
          title={feature.title}
          description={feature.description}
          index={index}
        />
      ))}
    </ul>
  );
}
