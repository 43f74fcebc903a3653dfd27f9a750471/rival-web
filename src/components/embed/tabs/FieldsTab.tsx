import { TextArea } from "@radix-ui/themes";
import { PlusIcon } from "@radix-ui/react-icons";
import { EmbedField, EMBED_LIMITS } from "@/types/embeds";

interface FieldsTabProps {
  fields: EmbedField[];
  onAdd: () => void;
  onRemove: (index: number) => void;
  onUpdate: (index: number, field: Partial<EmbedField>) => void;
}

export function FieldsTab({
  fields,
  onAdd,
  onRemove,
  onUpdate,
}: FieldsTabProps) {
  const canAddMore = fields.length < EMBED_LIMITS.MAX_FIELDS;

  return (
    <div className="space-y-4">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div>
          <h3 className="text-lg font-medium text-[#D4BCD2]">
            Fields ({fields.length}/{EMBED_LIMITS.MAX_FIELDS})
          </h3>
          <p className="text-sm text-[#D4BCD2]/70">
            Add structured information to your embed
          </p>
        </div>

        <button
          onClick={onAdd}
          disabled={!canAddMore}
          className="flex items-center gap-2 px-3 py-1.5 text-sm font-medium rounded bg-[#D4BCD2]/10 hover:bg-[#D4BCD2]/20 text-[#D4BCD2] border border-[#D4BCD2]/20 transition-colors disabled:opacity-50 disabled:cursor-not-allowed self-start sm:self-auto"
        >
          <PlusIcon className="w-4 h-4" />
          Add Field
        </button>
      </div>

      {fields.length === 0 ? (
        <div className="glass-panel p-6 text-center">
          <p className="text-[#D4BCD2]/70 mb-4">No fields added yet</p>
          <button
            onClick={onAdd}
            className="flex items-center gap-2 px-3 py-1.5 text-sm font-medium rounded bg-[#D4BCD2]/10 hover:bg-[#D4BCD2]/20 text-[#D4BCD2] border border-[#D4BCD2]/20 transition-colors mx-auto"
          >
            <PlusIcon className="w-4 h-4" />
            Add Field
          </button>
        </div>
      ) : (
        <div className="space-y-4">
          {fields.map((field, index) => (
            <div key={index} className="glass-panel p-4 space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium text-white">
                  Field {index + 1}
                </span>
                <button
                  onClick={() => onRemove(index)}
                  className="px-2 py-1 text-xs font-medium rounded bg-red-500/10 hover:bg-red-500/20 text-red-400 hover:text-red-300 border border-red-500/20 transition-colors"
                >
                  Remove
                </button>
              </div>

              <div>
                <label className="block text-sm font-medium text-[#D4BCD2]/90 mb-2">
                  Field Name
                  <span className="text-xs text-gray-400 ml-2">
                    ({field.name?.length || 0}/
                    {EMBED_LIMITS.FIELD_NAME_MAX_LENGTH})
                  </span>
                </label>
                <div className="flex items-center gap-2">
                  <input
                    type="text"
                    value={field.name}
                    onChange={(e) => onUpdate(index, { name: e.target.value })}
                    placeholder="Field name..."
                    className="embed-input flex-1 px-3 py-2 text-white"
                    maxLength={EMBED_LIMITS.FIELD_NAME_MAX_LENGTH}
                  />
                  <div className="flex items-center gap-2 shrink-0">
                    <input
                      type="checkbox"
                      checked={field.inline}
                      onChange={(e) =>
                        onUpdate(index, { inline: e.target.checked })
                      }
                      className="w-4 h-4 rounded border border-white/20 bg-white/5 text-[#D4BCD2] focus:ring-[#D4BCD2] focus:ring-2 focus:ring-offset-0"
                      id={`inline-${index}`}
                    />
                    <label
                      htmlFor={`inline-${index}`}
                      className="text-sm text-white/80 cursor-pointer"
                    >
                      Inline
                    </label>
                  </div>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-[#D4BCD2]/90 mb-2">
                  Field Value
                  <span className="text-xs text-gray-400 ml-2">
                    ({field.value?.length || 0}/
                    {EMBED_LIMITS.FIELD_VALUE_MAX_LENGTH})
                  </span>
                </label>
                <TextArea
                  value={field.value}
                  onChange={(e) => onUpdate(index, { value: e.target.value })}
                  placeholder="Field content..."
                  className="embed-textarea w-full px-3 py-2 text-white placeholder:text-[#D4BCD2]/40"
                  maxLength={EMBED_LIMITS.FIELD_VALUE_MAX_LENGTH}
                />
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
