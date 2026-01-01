import * as Dialog from "@radix-ui/react-dialog";
import { Cross2Icon } from "@radix-ui/react-icons";
import { motion, AnimatePresence } from "framer-motion";
import { MARKDOWN_EXAMPLE } from "@/types/embeds";

interface MarkdownGuideProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function MarkdownGuide({ open, onOpenChange }: MarkdownGuideProps) {
  return (
    <Dialog.Root open={open} onOpenChange={onOpenChange}>
      <AnimatePresence>
        {open && (
          <>
            <Dialog.Overlay className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50" />
            <Dialog.Content
              className="fixed top-[50%] left-[50%] max-h-[85vh] w-[90vw] max-w-[500px] z-50"
              style={{ transform: "translate(-50%, -50%)" }}
            >
              <motion.div
                initial={{ scale: 0.95, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.95, opacity: 0 }}
                transition={{
                  type: "spring",
                  stiffness: 300,
                  damping: 30,
                }}
                className="glass-panel p-6"
              >
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <Dialog.Title className="text-xl font-semibold text-gradient">
                      Discord Markdown Guide
                    </Dialog.Title>
                    <Dialog.Description className="text-sm text-muted-foreground mt-1">
                      You can use these markdown features in content, description, and field values.
                    </Dialog.Description>
                  </div>
                  <Dialog.Close asChild>
                    <button
                      className="p-2 rounded-md text-gray-400 hover:text-white hover:bg-white/5 transition-colors"
                      aria-label="Close"
                    >
                      <Cross2Icon className="w-4 h-4" />
                    </button>
                  </Dialog.Close>
                </div>

                <div className="p-4 rounded-lg bg-[#D4BCD2]/[0.07] backdrop-blur-sm border border-[#D4BCD2]/10">
                  <pre className="text-sm text-white/90 font-mono whitespace-pre-wrap">
                    {MARKDOWN_EXAMPLE}
                  </pre>
                </div>
              </motion.div>
            </Dialog.Content>
          </>
        )}
      </AnimatePresence>
    </Dialog.Root>
  );
}
