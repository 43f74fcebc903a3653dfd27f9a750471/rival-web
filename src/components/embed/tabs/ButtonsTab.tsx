import { PlusIcon, ChevronDownIcon } from "@radix-ui/react-icons";
import * as Select from "@radix-ui/react-select";
import { EmbedButton, EMBED_LIMITS } from "@/types/embeds";

interface ButtonsTabProps {
  buttons: EmbedButton[];
  onAdd: () => void;
  onRemove: (index: number) => void;
  onUpdate: (index: number, button: Partial<EmbedButton>) => void;
}

const BUTTON_STYLES = [
  { value: "gray", label: "Gray", color: "bg-gray-500" },
  { value: "green", label: "Green", color: "bg-green-500" },
  { value: "blue", label: "Blue", color: "bg-blue-500" },
  { value: "red", label: "Red", color: "bg-red-500" },
];

export function ButtonsTab({
  buttons,
  onAdd,
  onRemove,
  onUpdate,
}: ButtonsTabProps) {
  const canAddMore = buttons.length < EMBED_LIMITS.MAX_BUTTONS;

  return (
    <div className="space-y-4">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div>
          <h3 className="text-lg font-medium text-[#D4BCD2]">
            Buttons ({buttons.length}/{EMBED_LIMITS.MAX_BUTTONS})
          </h3>
          <p className="text-sm text-[#D4BCD2]/70">
            Add interactive buttons to your embed
          </p>
        </div>

        <button
          onClick={onAdd}
          disabled={!canAddMore}
          className="flex items-center gap-2 px-3 py-1.5 text-sm font-medium rounded bg-[#D4BCD2]/10 hover:bg-[#D4BCD2]/20 text-[#D4BCD2] border border-[#D4BCD2]/20 transition-colors disabled:opacity-50 disabled:cursor-not-allowed self-start sm:self-auto"
        >
          <PlusIcon className="w-4 h-4" />
          Add Button
        </button>
      </div>

      {buttons.length === 0 ? (
        <div className="glass-panel p-6 text-center">
          <p className="text-[#D4BCD2]/70 mb-4">No buttons added yet</p>
          <button
            onClick={onAdd}
            className="flex items-center gap-2 px-3 py-1.5 text-sm font-medium rounded bg-[#D4BCD2]/10 hover:bg-[#D4BCD2]/20 text-[#D4BCD2] border border-[#D4BCD2]/20 transition-colors mx-auto"
          >
            <PlusIcon className="w-4 h-4" />
            Add Button
          </button>
        </div>
      ) : (
        <div className="space-y-4">
          {buttons.map((button, index) => (
            <div key={index} className="glass-panel p-4 space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium text-white">
                  Button {index + 1}
                </span>
                <button
                  onClick={() => onRemove(index)}
                  className="px-2 py-1 text-xs font-medium rounded bg-red-500/10 hover:bg-red-500/20 text-red-400 hover:text-red-300 border border-red-500/20 transition-colors"
                >
                  Remove
                </button>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-[#D4BCD2]/90 mb-2">
                    Button Label
                    <span className="text-xs text-gray-400 ml-2">
                      ({button.label?.length || 0}/
                      {EMBED_LIMITS.BUTTON_LABEL_MAX_LENGTH})
                    </span>
                  </label>
                  <input
                    type="text"
                    value={button.label || ""}
                    onChange={(e) => onUpdate(index, { label: e.target.value })}
                    placeholder="Button text..."
                    className="embed-input w-full px-3 py-2 text-white"
                    maxLength={EMBED_LIMITS.BUTTON_LABEL_MAX_LENGTH}
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-[#D4BCD2]/90 mb-2">
                    Button Style
                  </label>
                  <Select.Root
                    value={button.style}
                    onValueChange={(value) =>
                      onUpdate(index, { style: value as any })
                    }
                  >
                    <Select.Trigger className="embed-input w-full flex items-center justify-between px-3 py-2 text-white">
                      <Select.Value />
                      <Select.Icon>
                        <ChevronDownIcon />
                      </Select.Icon>
                    </Select.Trigger>
                    <Select.Portal>
                      <Select.Content className="bg-[#1a1a1a] border border-[#D4BCD2]/20 rounded-lg shadow-lg">
                        <Select.Viewport className="p-1">
                          {BUTTON_STYLES.map((style) => (
                            <Select.Item
                              key={style.value}
                              value={style.value}
                              className="flex items-center gap-2 px-3 py-2 text-white hover:bg-[#D4BCD2]/10 rounded cursor-pointer"
                            >
                              <div
                                className={`w-3 h-3 rounded ${style.color}`}
                              />
                              <Select.ItemText>{style.label}</Select.ItemText>
                            </Select.Item>
                          ))}
                        </Select.Viewport>
                      </Select.Content>
                    </Select.Portal>
                  </Select.Root>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-[#D4BCD2]/90 mb-2">
                    Button URL
                  </label>
                  <input
                    type="url"
                    value={button.url || ""}
                    onChange={(e) => onUpdate(index, { url: e.target.value })}
                    placeholder="https://..."
                    className="embed-input w-full px-3 py-2 text-white"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-[#D4BCD2]/90 mb-2">
                    Button Emoji
                  </label>
                  <input
                    type="text"
                    value={button.emoji || ""}
                    onChange={(e) => onUpdate(index, { emoji: e.target.value })}
                    placeholder="🎉"
                    className="embed-input w-full px-3 py-2 text-white"
                    maxLength={20}
                  />
                </div>
              </div>

              <div className="flex items-center gap-2">
                <input
                  type="checkbox"
                  checked={button.disabled || false}
                  onChange={(e) =>
                    onUpdate(index, { disabled: e.target.checked })
                  }
                  className="w-4 h-4 rounded border border-white/20 bg-white/5 text-[#D4BCD2] focus:ring-[#D4BCD2] focus:ring-2 focus:ring-offset-0"
                  id={`disabled-${index}`}
                />
                <label
                  htmlFor={`disabled-${index}`}
                  className="text-sm text-white/80 cursor-pointer"
                >
                  Disabled
                </label>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
