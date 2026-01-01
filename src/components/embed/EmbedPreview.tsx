import { Text } from "@radix-ui/themes";
import { EmbedForm, DISCORD_VARIABLES } from "@/types/embeds";
import rival from "@/assets/rival.png";

interface EmbedPreviewProps {
  form: EmbedForm;
  generatedCode: string;
}

export function EmbedPreview({ form, generatedCode }: EmbedPreviewProps) {
  const replaceVariables = (text: string) => {
    if (!text) return text;
    return Object.entries(DISCORD_VARIABLES).reduce(
      (acc, [key, value]) => acc.replaceAll(key, value),
      text
    );
  };

  const formatDiscordMarkdown = (text: string) => {
    if (!text) return text;

    text = text.replace(/\*\*(.*?)\*\*/g, "<strong>$1</strong>");
    text = text.replace(/__(.*?)__/g, "<strong>$1</strong>");
    text = text.replace(/\*(.*?)\*/g, "<em>$1</em>");
    text = text.replace(/_(.*?)_/g, "<em>$1</em>");
    text = text.replace(/~~(.*?)~~/g, "<del>$1</del>");
    text = text.replace(
      /\`\`\`([\s\S]*?)\`\`\`/g,
      "<pre><code>$1</code></pre>"
    );
    text = text.replace(/\`(.*?)\`/g, "<code>$1</code>");
    text = text.replace(/^>>>\s(.+)$/gm, "<blockquote>$1</blockquote>");
    text = text.replace(/^>\s(.+)$/gm, "<blockquote>$1</blockquote>");
    text = text.replace(/\|\|(.*?)\|\|/g, '<span class="spoiler">$1</span>');
    text = text.replace(/^# (.*$)/gm, "<h1>$1</h1>");
    text = text.replace(/^## (.*$)/gm, "<h2>$1</h2>");
    text = text.replace(/\\n/g, "<br>");
    text = text.replace(/\n/g, "<br>");

    return text;
  };

  const getButtonStyle = (style: string) => {
    switch (style) {
      case "red":
        return "bg-red-500";
      case "green":
        return "bg-green-500";
      case "blue":
        return "bg-blue-500";
      default:
        return "bg-gray-500";
    }
  };

  return (
    <div className="glass-panel p-6 space-y-4">
      <div className="bg-[#36393f] rounded-lg p-4">
        <div className="flex items-center gap-2 mb-2">
          <img
            src={rival.src}
            alt="Bot Avatar"
            className="w-10 h-10 rounded-full"
          />
          <div className="flex items-center gap-1.5">
            <span className="text-white font-medium">Rival</span>
            <div className="flex items-center bg-[#5865F2] text-white text-xs font-medium px-1 rounded">
              <svg
                className="w-3.5 h-3.5 mr-0.5"
                aria-label="Verified Bot"
                role="img"
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
              >
                <path
                  fill="currentColor"
                  fillRule="evenodd"
                  d="M19.06 6.94a1.5 1.5 0 0 1 0 2.12l-8 8a1.5 1.5 0 0 1-2.12 0l-4-4a1.5 1.5 0 0 1 2.12-2.12L10 13.88l6.94-6.94a1.5 1.5 0 0 1 2.12 0Z"
                />
              </svg>
              APP
            </div>
            <span className="text-[#949BA4] text-sm font-normal">
              <span className="mx-1">—</span>
              {new Date().toLocaleTimeString("en-US", {
                hour: "numeric",
                minute: "2-digit",
                hour12: true,
              })}
            </span>
          </div>
        </div>

        {form.content && (
          <p className="mb-2 text-gray-100 break-words">
            {replaceVariables(form.content)}
          </p>
        )}

        <div
          className="border-l-4 relative rounded bg-[#2b2d31]"
          style={{ borderColor: form.color || "#D4BCD2" }}
        >
          <div className="p-4 space-y-2">
            {form.author?.name && (
              <div className="flex items-center gap-2">
                {form.author.icon_url && (
                  <img
                    src={replaceVariables(form.author.icon_url)}
                    alt=""
                    className="w-6 h-6 rounded-full"
                  />
                )}
                <Text size="2" className="text-white">
                  {replaceVariables(form.author.name)}
                </Text>
              </div>
            )}

            {form.title && (
              <Text
                as="span"
                size="4"
                className="font-semibold text-white block"
              >
                {replaceVariables(form.title)}
              </Text>
            )}

            {form.description && (
              <Text
                className="text-[#dbdee1] whitespace-pre-wrap"
                dangerouslySetInnerHTML={{
                  __html: formatDiscordMarkdown(
                    replaceVariables(form.description)
                  ),
                }}
              />
            )}

            {form.fields.length > 0 && (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-2">
                {form.fields.map((field, i) => (
                  <div key={i} className={field.inline ? "" : "sm:col-span-2"}>
                    <Text size="2" className="font-medium text-white block">
                      {replaceVariables(field.name)}
                    </Text>
                    <Text
                      size="2"
                      className="text-[#dbdee1] whitespace-pre-wrap block"
                      dangerouslySetInnerHTML={{
                        __html: formatDiscordMarkdown(
                          replaceVariables(field.value)
                        ),
                      }}
                    />
                  </div>
                ))}
              </div>
            )}

            {form.image && (
              <img
                src={replaceVariables(form.image)}
                alt=""
                className="rounded-md max-w-full h-auto mt-2"
              />
            )}

            {form.footer?.text && (
              <div className="flex items-center gap-2 mt-4 pt-4 border-t border-[#ffffff1a]">
                {form.footer.icon_url && (
                  <img
                    src={replaceVariables(form.footer.icon_url)}
                    alt=""
                    className="w-5 h-5 rounded-full"
                  />
                )}
                <Text size="1" className="text-[#dbdee1]">
                  {replaceVariables(form.footer.text)}
                </Text>
              </div>
            )}
          </div>
        </div>

        {form.buttons.length > 0 && (
          <div className="flex flex-wrap gap-2 mt-2">
            {form.buttons.map((button, i) => (
              <button
                key={i}
                className={`
                  px-4 py-2 rounded text-sm font-medium text-white flex items-center gap-2
                  ${getButtonStyle(button.style || "gray")}
                  ${
                    button.disabled
                      ? "opacity-50 cursor-not-allowed"
                      : "hover:brightness-110"
                  }
                `}
                disabled={button.disabled}
              >
                {button.emoji && <span>{replaceVariables(button.emoji)}</span>}
                {replaceVariables(button.label || "Button")}
              </button>
            ))}
          </div>
        )}
      </div>

      <div className="p-4 rounded-lg bg-[#D4BCD2]/[0.07] backdrop-blur-sm border border-[#D4BCD2]/10 font-mono text-sm">
        <pre className="whitespace-pre-wrap break-all text-gray-300 overflow-x-auto">
          {generatedCode}
        </pre>
      </div>
    </div>
  );
}
