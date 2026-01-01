"use client";

import { useCallback, useMemo } from "react";
import { Container, Grid, Heading, Text } from "@radix-ui/themes";
import * as Tabs from "@radix-ui/react-tabs";

import { toast } from "sonner";
import tinycolor from "tinycolor2";

import { useEmbedBuilder } from "@/hooks/useEmbedBuilder";
import { EmbedPreview } from "@/components/embed/EmbedPreview";
import { EmbedActions } from "@/components/embed/EmbedActions";
import { GeneralTab } from "@/components/embed/tabs/GeneralTab";
import { AuthorTab } from "@/components/embed/tabs/AuthorTab";
import { FieldsTab } from "@/components/embed/tabs/FieldsTab";
import { ButtonsTab } from "@/components/embed/tabs/ButtonsTab";
import { FooterTab } from "@/components/embed/tabs/FooterTab";
import { MarkdownGuide } from "@/components/embed/dialogs/MarkdownGuide";
import { VariablesGuide } from "@/components/embed/dialogs/VariablesGuide";
import { ImportDialog } from "@/components/embed/dialogs/ImportDialog";
import { TabValue } from "@/types/embeds";

const TABS = [
  { value: "general" as const, label: "General" },
  { value: "author" as const, label: "Author" },
  { value: "fields" as const, label: "Fields" },
  { value: "buttons" as const, label: "Buttons" },
  { value: "footer" as const, label: "Footer" },
];

export function EmbedBuilder() {
  const {
    state,
    updateForm,
    setActiveTab,
    setShowMarkdownGuide,
    setShowVariablesGuide,
    setShowImportDialog,
    setImportText,
    addField,
    removeField,
    updateField,
    addButton,
    removeButton,
    updateButton,
    generateCode,
    importEmbed,
  } = useEmbedBuilder();

  const handleColorChange = useCallback(
    (color: string) => {
      if (tinycolor(color).isValid()) {
        updateForm({ color });
      }
    },
    [updateForm]
  );

  const copyCode = useCallback(() => {
    const code = generateCode();
    navigator.clipboard.writeText(code);
    toast.success("Embed code copied to clipboard");
  }, [generateCode]);

  const exportEmbed = useCallback(() => {
    const blob = new Blob([generateCode()], { type: "text/plain" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "embed.txt";
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    toast.success("Embed exported successfully");
  }, [generateCode]);

  const handleImport = useCallback(() => {
    try {
      importEmbed(state.importText);
      setShowImportDialog(false);
      setImportText("");
      toast.success("Embed imported successfully");
    } catch (error) {
      toast.error("Failed to parse embed code");
    }
  }, [importEmbed, state.importText, setShowImportDialog, setImportText]);

  const tabContent = useMemo(
    () => ({
      general: (
        <GeneralTab
          form={state.form}
          onUpdate={updateForm}
          onColorChange={handleColorChange}
        />
      ),
      author: (
        <AuthorTab
          author={state.form.author}
          onUpdate={(author) => updateForm({ author })}
        />
      ),
      fields: (
        <FieldsTab
          fields={state.form.fields}
          onAdd={addField}
          onRemove={removeField}
          onUpdate={updateField}
        />
      ),
      buttons: (
        <ButtonsTab
          buttons={state.form.buttons}
          onAdd={addButton}
          onRemove={removeButton}
          onUpdate={updateButton}
        />
      ),
      footer: (
        <FooterTab
          footer={state.form.footer}
          onUpdate={(footer) => updateForm({ footer })}
        />
      ),
    }),
    [
      state.form,
      updateForm,
      handleColorChange,
      addField,
      removeField,
      updateField,
      addButton,
      removeButton,
      updateButton,
    ]
  );

  return (
    <main className="min-h-screen pt-24 pb-16 px-4">
      <Container>
        <div className="mb-8">
          <Heading className="text-4xl font-medium text-gradient mb-2">
            Embed Builder
          </Heading>
          <Text className="text-muted-foreground/80">
            Create and customize Discord embeds with a visual editor
          </Text>
        </div>

        <Grid columns={{ initial: "1", lg: "2" }} gap="6">
          <div className="space-y-6">
            <div className="glass-panel p-4 sm:p-6 relative overflow-hidden">
              <div className="relative z-10">
                <EmbedActions
                  onShowMarkdown={() => setShowMarkdownGuide(true)}
                  onShowVariables={() => setShowVariablesGuide(true)}
                  onCopy={copyCode}
                  onExport={exportEmbed}
                  onImport={() => setShowImportDialog(true)}
                />

                <Tabs.Root
                  value={state.activeTab}
                  onValueChange={(value) => setActiveTab(value as TabValue)}
                  className="mt-6"
                >
                  <div className="overflow-x-auto scrollbar-hide">
                    <Tabs.List className="flex sm:grid sm:grid-cols-5 gap-1 p-1 rounded-lg bg-[#D4BCD2]/[0.07] backdrop-blur-sm border border-[#D4BCD2]/10 w-max sm:w-full">
                      {TABS.map((tab) => (
                        <Tabs.Trigger
                          key={tab.value}
                          value={tab.value}
                          className="flex-shrink-0 sm:flex-shrink px-3 sm:px-4 py-2 text-xs sm:text-sm font-medium text-white/70 hover:text-white transition-colors data-[state=active]:text-white data-[state=active]:bg-[#D4BCD2]/20 rounded-md whitespace-nowrap"
                        >
                          {tab.label}
                        </Tabs.Trigger>
                      ))}
                    </Tabs.List>
                  </div>

                  <div className="mt-4 smooth-c">
                    <div className="max-h-[60vh] sm:max-h-[70vh] overflow-y-auto overscroll-contain scrollbar-custom">
                      {TABS.map((tab) => (
                        <Tabs.Content
                          key={tab.value}
                          value={tab.value}
                          className="focus:outline-none"
                        >
                          <div className="p-3 sm:p-4">
                            {tabContent[tab.value]}
                          </div>
                        </Tabs.Content>
                      ))}
                    </div>
                  </div>
                </Tabs.Root>
              </div>
            </div>
          </div>

          <div className="lg:sticky lg:top-24">
            <EmbedPreview form={state.form} generatedCode={generateCode()} />
          </div>
        </Grid>

        <MarkdownGuide
          open={state.showMarkdownGuide}
          onOpenChange={setShowMarkdownGuide}
        />

        <VariablesGuide
          open={state.showVariablesGuide}
          onOpenChange={setShowVariablesGuide}
        />

        <ImportDialog
          open={state.showImportDialog}
          onOpenChange={setShowImportDialog}
          importText={state.importText}
          onImportTextChange={setImportText}
          onImport={handleImport}
        />
      </Container>
    </main>
  );
}
