"use client";
import CountUp from "react-countup";
import { useInView } from "react-intersection-observer";
import { Highlighter } from "@/components/ui/highlight";
import { useEffect, useState } from "react";

interface StatsCounterProps {
  users: string;
  guilds: string;
}

export function StatsCounter({ users, guilds }: StatsCounterProps) {
  const { ref, inView } = useInView({ threshold: 0.2, triggerOnce: true });
  const COUNTUP_DURATION = 2;
  const HIGHLIGHT_DURATION = 500;
  const [userHL, setUserHL] = useState(false);
  const [guildHL, setGuildHL] = useState(false);

  useEffect(() => {
    if (!inView) return;
    const t1 = setTimeout(() => setUserHL(true), COUNTUP_DURATION * 1000);
    const t2 = setTimeout(
      () => setGuildHL(true),
      COUNTUP_DURATION * 1000 + HIGHLIGHT_DURATION
    );
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
    };
  }, [inView]);

  const parse = (v: string) => {
    const num = parseFloat(v.replace(/[^0-9.]/g, ""));
    const suffix = v.replace(/[0-9.]/g, "");
    return { num, suffix };
  };

  const u = parse(users);
  const g = parse(guilds);

  return (
    <p ref={ref} className="text-muted-foreground">
      serving{" "}
      <Highlighter
        action="underline"
        start={userHL}
        iterations={2}
        animationDuration={HIGHLIGHT_DURATION}
        strokeWidth={1.5}
        padding={-0.5}
        key={`u-${u.num}`}
      >
        {inView ? (
          <CountUp
            className="text-primary"
            end={u.num}
            separator=","
            decimals={u.num % 1 ? 1 : 0}
            duration={COUNTUP_DURATION}
            suffix={u.suffix}
          />
        ) : (
          "0"
        )}{" "}
        users
      </Highlighter>{" "}
      across{" "}
      <Highlighter
        action="underline"
        start={guildHL}
        iterations={2}
        animationDuration={HIGHLIGHT_DURATION}
        strokeWidth={1.5}
        padding={-0.5}
        key={`g-${g.num}`}
      >
        {inView ? (
          <CountUp
            className="text-primary"
            end={g.num}
            separator=","
            decimals={g.num % 1 ? 1 : 0}
            duration={COUNTUP_DURATION}
            suffix={g.suffix}
          />
        ) : (
          "0"
        )}{" "}
        guilds
      </Highlighter>
    </p>
  );
}
