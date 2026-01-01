import { useCallback, useReducer } from "react";
import {
  EmbedForm,
  EmbedField,
  EmbedButton,
  EmbedBuilderState,
  TabValue,
  DISCORD_VARIABLES,
} from "@/types/embeds";

type EmbedBuilderAction =
  | { type: "UPDATE_FORM"; payload: Partial<EmbedForm> }
  | { type: "SET_ACTIVE_TAB"; payload: TabValue }
  | { type: "SET_SHOW_MARKDOWN_GUIDE"; payload: boolean }
  | { type: "SET_SHOW_VARIABLES_GUIDE"; payload: boolean }
  | { type: "SET_SHOW_IMPORT_DIALOG"; payload: boolean }
  | { type: "SET_IMPORT_TEXT"; payload: string }
  | { type: "ADD_FIELD" }
  | { type: "REMOVE_FIELD"; payload: number }
  | {
      type: "UPDATE_FIELD";
      payload: { index: number; field: Partial<EmbedField> };
    }
  | { type: "ADD_BUTTON" }
  | { type: "REMOVE_BUTTON"; payload: number }
  | {
      type: "UPDATE_BUTTON";
      payload: { index: number; button: Partial<EmbedButton> };
    }
  | { type: "IMPORT_EMBED"; payload: EmbedForm };

const initialState: EmbedBuilderState = {
  form: {
    content: "",
    color: "#D4BCD2",
    author: { name: "", icon_url: "", url: "" },
    title: "Rival",
    url: "",
    description: "you can edit this description",
    thumbnail: "",
    image: "",
    footer: { text: "", icon_url: "" },
    fields: [],
    buttons: [],
  },
  activeTab: "general",
  showMarkdownGuide: false,
  showVariablesGuide: false,
  showImportDialog: false,
  importText: "",
};

function embedBuilderReducer(
  state: EmbedBuilderState,
  action: EmbedBuilderAction
): EmbedBuilderState {
  switch (action.type) {
    case "UPDATE_FORM":
      return {
        ...state,
        form: { ...state.form, ...action.payload },
      };

    case "SET_ACTIVE_TAB":
      return { ...state, activeTab: action.payload };

    case "SET_SHOW_MARKDOWN_GUIDE":
      return { ...state, showMarkdownGuide: action.payload };

    case "SET_SHOW_VARIABLES_GUIDE":
      return { ...state, showVariablesGuide: action.payload };

    case "SET_SHOW_IMPORT_DIALOG":
      return { ...state, showImportDialog: action.payload };

    case "SET_IMPORT_TEXT":
      return { ...state, importText: action.payload };

    case "ADD_FIELD":
      if (state.form.fields.length >= 25) return state;
      return {
        ...state,
        form: {
          ...state.form,
          fields: [
            ...state.form.fields,
            { name: "", value: "", inline: false },
          ],
        },
      };

    case "REMOVE_FIELD":
      return {
        ...state,
        form: {
          ...state.form,
          fields: state.form.fields.filter((_, i) => i !== action.payload),
        },
      };

    case "UPDATE_FIELD":
      return {
        ...state,
        form: {
          ...state.form,
          fields: state.form.fields.map((field, i) =>
            i === action.payload.index
              ? { ...field, ...action.payload.field }
              : field
          ),
        },
      };

    case "ADD_BUTTON":
      if (state.form.buttons.length >= 5) return state;
      return {
        ...state,
        form: {
          ...state.form,
          buttons: [...state.form.buttons, { label: "", style: "gray" }],
        },
      };

    case "REMOVE_BUTTON":
      return {
        ...state,
        form: {
          ...state.form,
          buttons: state.form.buttons.filter((_, i) => i !== action.payload),
        },
      };

    case "UPDATE_BUTTON":
      return {
        ...state,
        form: {
          ...state.form,
          buttons: state.form.buttons.map((button, i) =>
            i === action.payload.index
              ? { ...button, ...action.payload.button }
              : button
          ),
        },
      };

    case "IMPORT_EMBED":
      return {
        ...state,
        form: action.payload,
      };

    default:
      return state;
  }
}

export function useEmbedBuilder() {
  const [state, dispatch] = useReducer(embedBuilderReducer, initialState);

  const updateForm = useCallback((updates: Partial<EmbedForm>) => {
    dispatch({ type: "UPDATE_FORM", payload: updates });
  }, []);

  const setActiveTab = useCallback((tab: TabValue) => {
    dispatch({ type: "SET_ACTIVE_TAB", payload: tab });
  }, []);

  const setShowMarkdownGuide = useCallback((show: boolean) => {
    dispatch({ type: "SET_SHOW_MARKDOWN_GUIDE", payload: show });
  }, []);

  const setShowVariablesGuide = useCallback((show: boolean) => {
    dispatch({ type: "SET_SHOW_VARIABLES_GUIDE", payload: show });
  }, []);

  const setShowImportDialog = useCallback((show: boolean) => {
    dispatch({ type: "SET_SHOW_IMPORT_DIALOG", payload: show });
  }, []);

  const setImportText = useCallback((text: string) => {
    dispatch({ type: "SET_IMPORT_TEXT", payload: text });
  }, []);

  const addField = useCallback(() => {
    dispatch({ type: "ADD_FIELD" });
  }, []);

  const removeField = useCallback((index: number) => {
    dispatch({ type: "REMOVE_FIELD", payload: index });
  }, []);

  const updateField = useCallback(
    (index: number, field: Partial<EmbedField>) => {
      dispatch({ type: "UPDATE_FIELD", payload: { index, field } });
    },
    []
  );

  const addButton = useCallback(() => {
    dispatch({ type: "ADD_BUTTON" });
  }, []);

  const removeButton = useCallback((index: number) => {
    dispatch({ type: "REMOVE_BUTTON", payload: index });
  }, []);

  const updateButton = useCallback(
    (index: number, button: Partial<EmbedButton>) => {
      dispatch({ type: "UPDATE_BUTTON", payload: { index, button } });
    },
    []
  );

  const generateCode = useCallback(() => {
    let code = "{embed}";
    const { form } = state;

    if (form.content?.trim()) code += `$v{content: ${form.content.trim()}}`;
    if (form.color?.trim()) code += `$v{color: ${form.color.trim()}}`;
    if (form.title?.trim()) code += `$v{title: ${form.title.trim()}}`;
    if (form.description?.trim())
      code += `$v{description: ${form.description.trim()}}`;
    if (form.url?.trim()) code += `$v{url: ${form.url.trim()}}`;
    if (form.thumbnail?.trim())
      code += `$v{thumbnail: ${form.thumbnail.trim()}}`;
    if (form.image?.trim()) code += `$v{image: ${form.image.trim()}}`;

    if (form.author?.name?.trim()) {
      code += `$v{author: ${form.author.name.trim()}`;
      if (form.author.icon_url?.trim())
        code += ` && ${form.author.icon_url.trim()}`;
      if (form.author.url?.trim()) code += ` && ${form.author.url.trim()}`;
      code += "}";
    }

    if (form.footer?.text?.trim()) {
      code += `$v{footer: ${form.footer.text.trim()}`;
      if (form.footer.icon_url?.trim())
        code += ` && ${form.footer.icon_url.trim()}`;
      code += "}";
    }

    form.fields.forEach((field) => {
      if (field.name?.trim() && field.value?.trim()) {
        code += `$v{field: ${field.name.trim()} && ${field.value.trim()} && ${
          field.inline
        }}`;
      }
    });

    form.buttons.forEach((button) => {
      if (button.label?.trim() || button.url?.trim()) {
        let buttonCode = `button: label:${button.label?.trim() || "Button"}`;
        if (button.url?.trim()) buttonCode += ` && url: ${button.url.trim()}`;
        if (button.style) buttonCode += ` && style: ${button.style}`;
        if (button.emoji?.trim())
          buttonCode += ` && emoji: ${button.emoji.trim()}`;
        if (button.disabled) buttonCode += " && disabled";
        code += `$v{${buttonCode}}`;
      }
    });

    return code;
  }, [state]);

  const replaceVariables = useCallback((text: string) => {
    if (!text) return text;
    return Object.entries(DISCORD_VARIABLES).reduce(
      (acc, [key, value]) => acc.replaceAll(key, value),
      text
    );
  }, []);

  const importEmbed = useCallback((importText: string) => {
    if (!importText.startsWith("{embed}")) {
      throw new Error("Invalid embed code");
    }

    const newForm: EmbedForm = {
      content: "",
      color: "#D4BCD2",
      author: { name: "", icon_url: "", url: "" },
      title: "Rival",
      url: "",
      description: "you can edit this description",
      thumbnail: "",
      image: "",
      footer: { text: "", icon_url: "" },
      fields: [],
      buttons: [],
    };

    const parts = importText
      .replace("{embed}", "")
      .split("$v")
      .map((p) => p.slice(1, -1));

    parts.forEach((part) => {
      if (part.startsWith("content:")) newForm.content = part.slice(8).trim();
      if (part.startsWith("color:")) newForm.color = part.slice(6).trim();
      if (part.startsWith("title:")) newForm.title = part.slice(6).trim();
      if (part.startsWith("description:"))
        newForm.description = part.slice(12).trim();
      if (part.startsWith("url:")) newForm.url = part.slice(4).trim();
      if (part.startsWith("thumbnail:"))
        newForm.thumbnail = part.slice(10).trim();
      if (part.startsWith("image:")) newForm.image = part.slice(6).trim();

      if (part.startsWith("author:")) {
        const [name, icon_url, url] = part.slice(7).split(" && ");
        newForm.author = {
          name: name?.trim() || "",
          icon_url: icon_url?.trim() || "",
          url: url?.trim() || "",
        };
      }

      if (part.startsWith("footer:")) {
        const [text, icon_url] = part.slice(7).split(" && ");
        newForm.footer = {
          text: text?.trim() || "",
          icon_url: icon_url?.trim() || "",
        };
      }

      if (part.startsWith("field:")) {
        const [name, value, inline] = part.slice(6).split(" && ");
        newForm.fields.push({
          name: name?.trim() || "",
          value: value?.trim() || "",
          inline: inline === "true",
        });
      }

      if (part.startsWith("button:")) {
        const button: any = {};
        part
          .slice(7)
          .split(" && ")
          .forEach((param) => {
            if (param.startsWith("label:"))
              button.label = param.slice(6).trim();
            if (param.startsWith("url:")) button.url = param.slice(4).trim();
            if (param.startsWith("emoji:"))
              button.emoji = param.slice(6).trim();
            if (param === "disabled") button.disabled = true;
            if (param.startsWith("style:"))
              button.style = param.slice(6).trim();
          });
        newForm.buttons.push(button);
      }
    });

    // i forgot to use zod cus my shit tweaking
    dispatch({ type: "IMPORT_EMBED", payload: newForm });
  }, []);

  return {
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
    replaceVariables,
    importEmbed,
  };
}
