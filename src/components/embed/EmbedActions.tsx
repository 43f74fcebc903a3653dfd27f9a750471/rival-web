import { Text } from "@radix-ui/themes";
import {
  InfoCircledIcon,
  CopyIcon,
  DownloadIcon,
  FileIcon,
} from "@radix-ui/react-icons";

interface EmbedActionsProps {
  onShowMarkdown: () => void;
  onShowVariables: () => void;
  onCopy: () => void;
  onExport: () => void;
  onImport: () => void;
}

export function EmbedActions({
  onShowMarkdown,
  onShowVariables,
  onCopy,
  onExport,
  onImport,
}: EmbedActionsProps) {
  return (
    <div className="mb-6">
      <div className="mb-4">
        <h2 className="text-xl font-semibold text-white">Embed Builder</h2>
        <p className="text-sm text-white/60 mt-1">
          Configure your embed's appearance and content
        </p>
      </div>

      <div className="flex flex-col sm:flex-row sm:items-center gap-3">
        <div className="flex items-center gap-2 flex-wrap">
          <button
            onClick={onShowMarkdown}
            className="px-3 py-1.5 text-xs font-medium rounded-md bg-white/5 hover:bg-white/10 text-white/80 hover:text-white border border-white/10 transition-colors"
          >
            <InfoCircledIcon className="w-3 h-3 inline mr-1.5" />
            Markdown
          </button>
          <button
            onClick={onShowVariables}
            className="px-3 py-1.5 text-xs font-medium rounded-md bg-white/5 hover:bg-white/10 text-white/80 hover:text-white border border-white/10 transition-colors"
          >
            <CopyIcon className="w-3 h-3 inline mr-1.5" />
            Variables
          </button>
        </div>

        <div className="hidden sm:block h-4 w-px bg-white/10" />

        <div className="flex items-center gap-2 flex-wrap">
          <button
            onClick={onCopy}
            className="px-3 py-1.5 text-xs font-medium rounded-md bg-[#D4BCD2]/10 hover:bg-[#D4BCD2]/20 text-[#D4BCD2] border border-[#D4BCD2]/20 transition-colors"
          >
            <CopyIcon className="w-3 h-3 inline mr-1.5" />
            Copy
          </button>
          <button
            onClick={onExport}
            className="px-3 py-1.5 text-xs font-medium rounded-md bg-white/5 hover:bg-white/10 text-white/80 hover:text-white border border-white/10 transition-colors"
          >
            <DownloadIcon className="w-3 h-3 inline mr-1.5" />
            Export
          </button>
          <button
            onClick={onImport}
            className="px-3 py-1.5 text-xs font-medium rounded-md bg-white/5 hover:bg-white/10 text-white/80 hover:text-white border border-white/10 transition-colors"
          >
            <FileIcon className="w-3 h-3 inline mr-1.5" />
            Import
          </button>
        </div>
      </div>
    </div>
  );
}
