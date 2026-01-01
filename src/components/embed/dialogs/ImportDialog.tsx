import * as Dialog from "@radix-ui/react-dialog";
import { Cross2Icon, FileIcon } from "@radix-ui/react-icons";
import { TextArea } from "@radix-ui/themes";
import { motion, AnimatePresence } from "framer-motion";

interface ImportDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  importText: string;
  onImportTextChange: (text: string) => void;
  onImport: () => void;
}

export function ImportDialog({
  open,
  onOpenChange,
  importText,
  onImportTextChange,
  onImport,
}: ImportDialogProps) {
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
                      Import Embed
                    </Dialog.Title>
                    <Dialog.Description className="text-sm text-muted-foreground mt-1">
                      Paste your embed code below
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

                <div className="space-y-4">
                  <TextArea
                    value={importText}
                    onChange={(e) => onImportTextChange(e.target.value)}
                    className="w-full min-h-[120px] px-3 py-2 bg-[#D4BCD2]/[0.07] backdrop-blur-sm rounded-lg border border-[#D4BCD2]/10 focus:outline-none focus:border-[#D4BCD2]/30 text-white resize-y font-mono placeholder:text-[#D4BCD2]/40"
                    placeholder="Paste your embed code here..."
                  />
                  <button
                    onClick={onImport}
                    disabled={!importText.trim()}
                    className="flex items-center justify-center gap-2 px-4 py-2.5 w-full rounded-lg bg-[#D4BCD2]/[0.07] backdrop-blur-sm border border-[#D4BCD2]/10 text-white hover:bg-[#D4BCD2]/[0.12] transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    <FileIcon className="w-4 h-4" />
                    Import Embed
                  </button>
                </div>
              </motion.div>
            </Dialog.Content>
          </>
        )}
      </AnimatePresence>
    </Dialog.Root>
  );
}
