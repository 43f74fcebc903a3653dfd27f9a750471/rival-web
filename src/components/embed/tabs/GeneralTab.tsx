import { TextArea } from "@radix-ui/themes";
import { EmbedForm, EMBED_LIMITS } from "@/types/embeds";

interface GeneralTabProps {
  form: EmbedForm;
  onUpdate: (updates: Partial<EmbedForm>) => void;
  onColorChange: (color: string) => void;
}

export function GeneralTab({ form, onUpdate, onColorChange }: GeneralTabProps) {
  return (
    <div className="space-y-4">
      <div className="glass-panel p-4 space-y-3">
        <div>
          <label className="block text-sm font-medium text-[#D4BCD2]/90 mb-2">
            Message Content
            <span className="text-xs text-gray-400 ml-2">
              ({form.content?.length || 0}/{EMBED_LIMITS.CONTENT_MAX_LENGTH})
            </span>
          </label>
          <TextArea
            value={form.content || ""}
            onChange={(e) => onUpdate({ content: e.target.value })}
            className="embed-textarea w-full px-3 py-2 text-white placeholder:text-[#D4BCD2]/40"
            placeholder="Add a message above the embed..."
            maxLength={EMBED_LIMITS.CONTENT_MAX_LENGTH}
          />
        </div>
      </div>

      <div className="glass-panel p-4 space-y-3">
        <div>
          <label className="block text-sm font-medium text-[#D4BCD2]/90 mb-2">
            Color
          </label>
          <div className="flex gap-2">
            <div className="relative">
              <button
                className="w-10 h-10 rounded border border-[#D4BCD2]/20"
                style={{ backgroundColor: form.color }}
                onClick={(e) => {
                  const input = document.createElement("input");
                  input.type = "color";
                  input.value = form.color || "#D4BCD2";
                  input.style.position = "absolute";
                  input.style.left = "0";
                  input.style.top = "0";
                  input.style.width = "100%";
                  input.style.height = "100%";
                  input.style.opacity = "0";
                  input.style.cursor = "pointer";
                  input.addEventListener("change", (e) => {
                    onColorChange((e.target as HTMLInputElement).value);
                  });
                  e.currentTarget.appendChild(input);
                  input.click();
                  input.addEventListener("blur", () => {
                    e.currentTarget.removeChild(input);
                  });
                }}
              />
            </div>
            <input
              type="text"
              value={form.color}
              onChange={(e) => onColorChange(e.target.value)}
              className="embed-input flex-1 px-3 py-2 text-white"
              placeholder="#D4BCD2"
            />
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-[#D4BCD2]/90 mb-2">
            Title
            <span className="text-xs text-gray-400 ml-2">
              ({form.title?.length || 0}/{EMBED_LIMITS.TITLE_MAX_LENGTH})
            </span>
          </label>
          <input
            type="text"
            value={form.title || ""}
            onChange={(e) => onUpdate({ title: e.target.value })}
            className="embed-input w-full px-3 py-2 text-white"
            placeholder="Embed title..."
            maxLength={EMBED_LIMITS.TITLE_MAX_LENGTH}
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-[#D4BCD2]/90 mb-2">
            Title URL
          </label>
          <input
            type="url"
            value={form.url || ""}
            onChange={(e) => onUpdate({ url: e.target.value })}
            className="embed-input w-full px-3 py-2 text-white"
            placeholder="https://..."
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-[#D4BCD2]/90 mb-2">
            Description
            <span className="text-xs text-gray-400 ml-2">
              ({form.description?.length || 0}/
              {EMBED_LIMITS.DESCRIPTION_MAX_LENGTH})
            </span>
          </label>
          <TextArea
            value={form.description || ""}
            onChange={(e) => onUpdate({ description: e.target.value })}
            className="embed-textarea w-full min-h-[100px] px-3 py-2 text-white placeholder:text-[#D4BCD2]/40"
            placeholder="Embed description..."
            maxLength={EMBED_LIMITS.DESCRIPTION_MAX_LENGTH}
          />
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-[#D4BCD2]/90 mb-2">
              Thumbnail URL
            </label>
            <input
              type="url"
              value={form.thumbnail || ""}
              onChange={(e) => onUpdate({ thumbnail: e.target.value })}
              className="embed-input w-full px-3 py-2 text-white"
              placeholder="https://..."
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-[#D4BCD2]/90 mb-2">
              Image URL
            </label>
            <input
              type="url"
              value={form.image || ""}
              onChange={(e) => onUpdate({ image: e.target.value })}
              className="embed-input w-full px-3 py-2 text-white"
              placeholder="https://..."
            />
          </div>
        </div>
      </div>
    </div>
  );
}
