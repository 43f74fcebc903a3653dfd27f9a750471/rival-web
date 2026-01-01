"use client";

import { Command, CommandCategory } from "@/types/commands";
import { CommandCard } from "@/components/ui/command-card";
import { useState, useMemo, useEffect, useCallback, useRef } from "react";
import { MagnifyingGlassIcon } from "@radix-ui/react-icons";
import { categories } from "@/data/categories";
import { useQuery } from "@tanstack/react-query";

const fetchCommands = async (): Promise<Command[]> => {
  const response = await fetch("/c");
  if (!response.ok) throw new Error("couldn't fetch commands");
  return response.json();
};

export default function CommandsPage() {
  const [activeCategory, setActiveCategory] = useState<CommandCategory>("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [displayCount, setDisplayCount] = useState(20);
  const [isLoadingMore, setIsLoadingMore] = useState(false);
  const observerRef = useRef<HTMLDivElement>(null);

  const { data: commands = [], isLoading } = useQuery({
    queryKey: ["commands"],
    queryFn: fetchCommands,
    staleTime: 5 * 60 * 1000,
  });

  const filteredCommands = useMemo(() => {
    const hiddenCategories = ["jishaku", "developer", "owner"];
    const visibleCommands = commands.filter((cmd: Command) => {
      if (cmd.cog && hiddenCategories.includes(cmd.cog.toLowerCase()))
        return false;
      const isParentCommand = commands.some(
        (other: Command) =>
          other.name.startsWith(cmd.name + " ") && other.name !== cmd.name
      );
      return !isParentCommand;
    });

    const commandsToFilter =
      activeCategory === "All"
        ? visibleCommands
        : activeCategory === "Donor"
        ? visibleCommands.filter((cmd: Command) => cmd.donor)
        : visibleCommands.filter(
            (cmd: Command) =>
              cmd.cog && cmd.cog.toLowerCase() === activeCategory.toLowerCase()
          );

    return commandsToFilter
      .filter(
        (command: Command) =>
          command.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
          command.description
            .toLowerCase()
            .includes(searchQuery.toLowerCase()) ||
          command.aliases?.some((alias: string) =>
            alias.toLowerCase().includes(searchQuery.toLowerCase())
          )
      )
      .sort((a: Command, b: Command) => a.name.localeCompare(b.name));
  }, [activeCategory, searchQuery, commands]);

  const displayedCommands = useMemo(() => {
    return filteredCommands.slice(0, displayCount);
  }, [filteredCommands, displayCount]);

  const hasMore = displayCount < filteredCommands.length;

  const loadMore = useCallback(() => {
    if (isLoadingMore) return;
    setIsLoadingMore(true);
    setTimeout(() => {
      setDisplayCount((prev) => prev + 10);
      setIsLoadingMore(false);
    }, 500);
  }, [isLoadingMore]);

  useEffect(() => {
    setDisplayCount(20);
  }, [activeCategory, searchQuery]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && hasMore && !isLoadingMore) {
          loadMore();
        }
      },
      { threshold: 0.1 }
    );

    if (observerRef.current) {
      observer.observe(observerRef.current);
    }

    return () => observer.disconnect();
  }, [hasMore, isLoadingMore, loadMore]);

  const categoryCommandCounts = useMemo(() => {
    if (!commands) return {};

    const counts = commands.reduce((acc, command: Command) => {
      if (!command.cog) return acc;
      const matchingCategory = categories.find(
        (cat) => cat.name.toLowerCase() === command.cog.toLowerCase()
      );
      const categoryName = matchingCategory
        ? matchingCategory.name
        : command.cog;
      acc[categoryName] = (acc[categoryName] || 0) + 1;
      return acc;
    }, {} as Record<string, number>);

    counts["Donor"] = commands.filter((cmd: Command) => cmd.donor).length;

    return counts;
  }, [commands]);

  return (
    <main className="relative pt-24 pb-16">
      <div className="max-w-6xl mx-auto px-4 space-y-10">
        <div className="mb-8">
          <h1 className="text-4xl font-medium text-gradient mb-2">Commands</h1>
          <p className="text-muted-foreground">
            Browse and search through all available commands.
          </p>
        </div>

        <div className="flex flex-col lg:flex-row gap-8">
          <div className="w-full lg:w-72 lg:flex-shrink-0">
            <div className="lg:sticky lg:top-32 space-y-6">
              <div className="relative">
                <div className="absolute inset-0 backdrop-blur-xl bg-background/50 rounded-md border border-white/10" />
                <MagnifyingGlassIcon className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-white/70 pointer-events-none z-10" />
                <input
                  placeholder="Search commands..."
                  className="relative w-full bg-transparent pl-12 pr-4 py-3 text-sm text-white placeholder:text-white/40 focus:outline-none z-10"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
              </div>

              <div className="glass-panel backdrop-blur-sm bg-background/50 p-5">
                <h3 className="text-sm font-medium mb-4 text-white/80">
                  Categories
                </h3>
                <div className="space-y-1.5">
                  {categories.map((category) => {
                    const commandCount =
                      category.name === "All"
                        ? commands.length
                        : categoryCommandCounts[category.name] || 0;

                    return (
                      <button
                        key={category.name}
                        onClick={() => setActiveCategory(category.name)}
                        className={`
                          group w-full flex items-center justify-between px-3 py-2 rounded-md text-sm font-medium transition-colors
                          ${
                            activeCategory === category.name
                              ? "bg-white/10 text-white"
                              : "text-white/60 hover:text-white hover:bg-white/5"
                          }
                        `}
                      >
                        <span className="flex items-center gap-2">
                          {category.icon}
                          {category.name}
                        </span>
                        <span
                          className={`text-xs tabular-nums ${
                            activeCategory === category.name
                              ? "text-white/60"
                              : "text-white/40 group-hover:text-white/50"
                          }`}
                        >
                          {commandCount}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>

          <div className="flex-1 space-y-2">
            {isLoading ? (
              Array.from({ length: 3 }).map((_, i) => (
                <CommandCard
                  key={i}
                  command={{
                    name: "",
                    description: "",
                    cog: "",
                    aliases: [],
                    usage: "",
                    parameters: [],
                    permissions: [],
                    donor: false,
                  }}
                  isLoading
                />
              ))
            ) : displayedCommands?.length > 0 ? (
              <>
                {displayedCommands.map((command: Command) => (
                  <CommandCard key={command.name} command={command} />
                ))}
                {hasMore && (
                  <div
                    ref={observerRef}
                    className="col-span-full flex justify-center mt-8"
                  >
                    {isLoadingMore ? (
                      <div className="flex items-center gap-2 text-[#D4BCD2]/70">
                        <div className="w-4 h-4 border-2 border-[#D4BCD2]/30 border-t-[#D4BCD2] rounded-full animate-spin" />
                      </div>
                    ) : (
                      <div className="w-4 h-4" />
                    )}
                  </div>
                )}
              </>
            ) : searchQuery || activeCategory !== "All" ? (
              <div className="glass-panel backdrop-blur-sm bg-background/50 p-6 text-center">
                <p className="text-white/60">
                  No commands found matching your search.
                </p>
              </div>
            ) : null}
          </div>
        </div>
      </div>
    </main>
  );
}
