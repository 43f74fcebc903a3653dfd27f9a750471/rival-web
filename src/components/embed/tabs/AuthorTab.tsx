import { EmbedAuthor, EMBED_LIMITS } from "@/types/embeds";

interface AuthorTabProps {
  author?: EmbedAuthor;
  onUpdate: (author: EmbedAuthor) => void;
}

export function AuthorTab({ author, onUpdate }: AuthorTabProps) {
  const handleUpdate = (field: keyof EmbedAuthor, value: string) => {
    onUpdate({
      ...author,
      [field]: value,
    });
  };

  return (
    <div className="space-y-4">
      <div className="glass-panel p-4 space-y-3">
        <div>
          <label className="block text-sm font-medium text-[#D4BCD2]/90 mb-2">
            Author Name
            <span className="text-xs text-gray-400 ml-2">
              ({author?.name?.length || 0}/{EMBED_LIMITS.AUTHOR_NAME_MAX_LENGTH}
              )
            </span>
          </label>
          <input
            type="text"
            value={author?.name || ""}
            onChange={(e) => handleUpdate("name", e.target.value)}
            className="embed-input w-full px-3 py-2 text-white"
            placeholder="Author name..."
            maxLength={EMBED_LIMITS.AUTHOR_NAME_MAX_LENGTH}
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-[#D4BCD2]/90 mb-2">
            Author Icon URL
          </label>
          <input
            type="url"
            value={author?.icon_url || ""}
            onChange={(e) => handleUpdate("icon_url", e.target.value)}
            className="embed-input w-full px-3 py-2 text-white"
            placeholder="https://..."
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-[#D4BCD2]/90 mb-2">
            Author URL
          </label>
          <input
            type="url"
            value={author?.url || ""}
            onChange={(e) => handleUpdate("url", e.target.value)}
            className="embed-input w-full px-3 py-2 text-white"
            placeholder="https://..."
          />
        </div>
      </div>
    </div>
  );
}
