import * as Dialog from "@radix-ui/react-dialog";
import { Cross2Icon, CopyIcon } from "@radix-ui/react-icons";
import { Text } from "@radix-ui/themes";
import { motion, AnimatePresence } from "framer-motion";
import { toast } from "sonner";
import { DISCORD_VARIABLES } from "@/types/embeds";

interface VariablesGuideProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function VariablesGuide({ open, onOpenChange }: VariablesGuideProps) {
  const copyVariable = (variable: string) => {
    navigator.clipboard.writeText(variable);
    toast.success("Variable copied to clipboard");
  };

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
                      Variables Guide
                    </Dialog.Title>
                    <Dialog.Description className="text-sm text-muted-foreground mt-1">
                      You can use these variables in any text field of your embed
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

                <div className="h-[60vh] overflow-y-auto rounded-lg bg-[#D4BCD2]/[0.07] backdrop-blur-sm border border-[#D4BCD2]/10">
                  <div className="p-4 font-mono text-sm">
                    <div className="grid grid-cols-1 gap-4">
                      {Object.entries(DISCORD_VARIABLES).map(([key, value]) => (
                        <div key={key} className="space-y-1">
                          <div className="flex items-center gap-2">
                            <span className="text-white/90">{key}</span>
                            <button
                              onClick={() => copyVariable(key)}
                              className="p-1 rounded hover:bg-white/5 transition-colors"
                              title="Copy variable"
                            >
                              <CopyIcon className="w-3 h-3 text-gray-400" />
                            </button>
                          </div>
                          <Text size="1" className="text-gray-400 block pl-4">
                            Example: {value}
                          </Text>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>
            </Dialog.Content>
          </>
        )}
      </AnimatePresence>
    </Dialog.Root>
  );
}
