"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Command } from "@/types/commands";
import { CommandHeader } from "./CommandHeader";
import { CommandDetails } from "./CommandDetails";
import { cn } from "@/lib/utils";

interface CommandCardProps {
  command?: Command;
  isLoading?: boolean;
}

export function CommandCard({ command, isLoading }: CommandCardProps) {
  const [isExpanded, setIsExpanded] = useState(false);

  const validParameters =
    command?.parameters?.filter(
      (param) => param.name.toLowerCase() !== "none"
    ) || [];

  const hasExpandableContent = Boolean(
    validParameters.length > 0 ||
      command?.usage ||
      (command?.aliases && command.aliases.length > 2)
  );

  if (isLoading) {
    return (
      <div className="glass-panel p-4">
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="h-5 w-28 bg-[#D4BCD2]/15 rounded animate-pulse" />
              <div className="h-4 w-12 bg-[#D4BCD2]/10 rounded-full animate-pulse" />
            </div>
            <div className="h-8 w-8 bg-[#D4BCD2]/10 rounded animate-pulse" />
          </div>
          <div className="h-4 w-3/4 bg-[#D4BCD2]/10 rounded animate-pulse" />
        </div>
      </div>
    );
  }

  if (!command) return null;

  return (
    <div
      className={cn(
        "glass-panel overflow-hidden transition-all duration-150",
        hasExpandableContent && "cursor-pointer hover:bg-[#D4BCD2]/[0.02]",
        isExpanded && "bg-[#D4BCD2]/[0.025] border-[#D4BCD2]/15"
      )}
      onClick={() => hasExpandableContent && setIsExpanded(!isExpanded)}
    >
      <div className="p-3 sm:p-4">
        <CommandHeader
          command={command}
          isExpanded={isExpanded}
          hasContent={hasExpandableContent}
        />

        {command.description && (
          <p className="text-sm text-muted-foreground mt-2 line-clamp-2 break-words">
            {command.description}
          </p>
        )}
      </div>

      <AnimatePresence>
        {isExpanded && hasExpandableContent && (
          <motion.div
            initial={{ height: 0 }}
            animate={{ height: "auto" }}
            exit={{ height: 0 }}
            transition={{ duration: 0.15, ease: "easeOut" }}
            className="overflow-hidden"
          >
            <CommandDetails command={command} />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
