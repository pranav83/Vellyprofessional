import React from "react";
import { Users, Calendar, Clock, ShieldCheck } from "lucide-react";
import { COMPANY } from "@/constants/company";

const iconMap: Record<string, React.ElementType> = {
  users: Users,
  calendar: Calendar,
  clock: Clock,
  shield: ShieldCheck,
};

export function StatsBar() {
  return (
    <section
      className="bg-[#2d1b6b] py-10 md:py-12"
      aria-label="Company statistics"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <dl className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8">
          {COMPANY.stats.map((stat) => {
            const Icon = iconMap[stat.icon] ?? ShieldCheck;
            return (
              <div key={stat.label} className="flex flex-col items-center text-center">
                <Icon className="w-7 h-7 text-[#d91e8c] mb-2" aria-hidden="true" />
                <dt className="sr-only">{stat.label}</dt>
                <dd className="text-3xl md:text-4xl font-black text-white">{stat.value}</dd>
                <p className="text-white/70 text-sm mt-1 font-medium">{stat.label}</p>
              </div>
            );
          })}
        </dl>
      </div>
    </section>
  );
}
