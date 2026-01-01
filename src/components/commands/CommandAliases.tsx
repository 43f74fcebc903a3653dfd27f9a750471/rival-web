interface CommandAliasesProps {
  aliases: string[];
}

export function CommandAliases({ aliases }: CommandAliasesProps) {
  return (
    <div>
      <h4 className="text-xs font-medium text-[#D4BCD2]/80 mb-2">
        All Aliases
      </h4>
      <div className="flex flex-wrap gap-1.5">
        {aliases.map((alias) => (
          <span
            key={alias}
            className="px-2 py-1 rounded-md text-xs font-medium bg-[#8A7288]/8 text-[#8A7288] border border-[#8A7288]/15 truncate"
          >
            {alias}
          </span>
        ))}
      </div>
    </div>
  );
}
