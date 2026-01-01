import { EmbedFooter, EMBED_LIMITS } from "@/types/embeds";

interface FooterTabProps {
  footer?: EmbedFooter;
  onUpdate: (footer: EmbedFooter) => void;
}

export function FooterTab({ footer, onUpdate }: FooterTabProps) {
  const handleUpdate = (field: keyof EmbedFooter, value: string) => {
    onUpdate({
      ...footer,
      [field]: value,
    });
  };

  return (
    <div className="space-y-4">
      <div className="glass-panel p-4 space-y-3">
        <div>
          <label className="block text-sm font-medium text-[#D4BCD2]/90 mb-2">
            Footer Text
            <span className="text-xs text-gray-400 ml-2">
              ({footer?.text?.length || 0}/{EMBED_LIMITS.FOOTER_TEXT_MAX_LENGTH}
              )
            </span>
          </label>
          <input
            type="text"
            value={footer?.text || ""}
            onChange={(e) => handleUpdate("text", e.target.value)}
            className="embed-input w-full px-3 py-2 text-white"
            placeholder="Footer text..."
            maxLength={EMBED_LIMITS.FOOTER_TEXT_MAX_LENGTH}
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-[#D4BCD2]/90 mb-2">
            Footer Icon URL
          </label>
          <input
            type="url"
            value={footer?.icon_url || ""}
            onChange={(e) => handleUpdate("icon_url", e.target.value)}
            className="embed-input w-full px-3 py-2 text-white"
            placeholder="https://..."
          />
        </div>
      </div>
    </div>
  );
}
