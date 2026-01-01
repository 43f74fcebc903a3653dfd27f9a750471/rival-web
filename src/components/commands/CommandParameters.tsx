import { CommandParameter } from "@/types/commands";
import { cn } from "@/lib/utils";

interface CommandParametersProps {
  parameters: CommandParameter[];
  commandName: string;
}

export function CommandParameters({
  parameters,
  commandName,
}: CommandParametersProps) {
  const validParameters = parameters.filter(
    (param) => param.name.toLowerCase() !== "none"
  );

  if (validParameters.length === 0) {
    return null;
  }

  return (
    <div>
      <h4 className="text-xs font-medium text-[#D4BCD2]/80 mb-3">Parameters</h4>
      <div className="space-y-2">
        {validParameters.map((param, index) => (
          <div
            key={`${commandName}-${param.name}-${index}`}
            className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 p-3 rounded-lg bg-[#D4BCD2]/[0.02] border border-[#D4BCD2]/10"
          >
            <code className="text-sm font-mono text-[#D4BCD2]/90 break-all">
              {param.name}
            </code>
            <span
              className={cn(
                "text-xs px-2 py-1 rounded-full font-medium shrink-0 w-fit",
                param.required
                  ? "bg-[#D4BCD2]/15 text-[#D4BCD2] border border-[#D4BCD2]/25"
                  : "bg-[#8A7288]/15 text-[#8A7288] border border-[#8A7288]/20"
              )}
            >
              {param.required ? "Required" : "Optional"}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
