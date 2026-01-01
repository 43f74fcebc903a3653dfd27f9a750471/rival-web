import { Command } from "@/types/commands";

interface CommandUsageProps {
  command: Command;
}

export function CommandUsage({ command }: CommandUsageProps) {
  return (
    <div>
      <h4 className="text-xs font-medium text-[#D4BCD2]/80 mb-2">Usage</h4>
      <div className="p-3 rounded-lg bg-[#D4BCD2]/[0.02] border border-[#D4BCD2]/10">
        <code className="text-sm font-mono text-[#D4BCD2]/90 break-all">
          /{command.name} {command.usage}
        </code>
      </div>
    </div>
  );
}
