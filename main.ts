import { Plugin } from "obsidian";

export default class AnycharPlugin extends Plugin {
  // Forbidden characters and their replacements
  forbiddenMap: Record<string, string> = {
    "/": "⧸", // Unicode: \uFF0F
    "\\": "⧵", // Unicode: \u29F5
    ":": "։", // Unicode: \u0589
    "|": "❘", // Unicode: \u2758
    "#": "＃", // Unicode: \uFF03
    "[": "〚", // Unicode: \u301A
    "]": "〛", // Unicode: \u301B
    "^": "ˆ", // Unicode: \u02C6
    ".": "․", // Unicode: \u2024
    "?": "？", // Unicode: \uFF1F
    '"': "“", // Unicode: \uFF02
  };

  onload() {
    console.log("loading obsidian-anychar plugin");
    this.registerDomEvent(document, "input", (event) => {
      const noteTitle = event.target as HTMLElement;

      // Obsidian title bar when editing has this class
      if (noteTitle.classList.contains("inline-title")) {
        const typed = noteTitle.textContent ?? "";
        this.onTitleTyping(typed, noteTitle);
      }
    });
  }

  onTitleTyping(currentTitle: string, element: HTMLElement) {
    const sanitizedFilename = this.sanitizeTitle(currentTitle);

    if (sanitizedFilename === currentTitle) {
      return;
    }

    // Replace forbidden characters as soon as they appear
    requestAnimationFrame(() => {
      element.textContent = sanitizedFilename;

      // Move caret to the end
      const selection = window.getSelection();
      if (selection) {
        selection.collapse(element.childNodes[0], sanitizedFilename.length);
      }
    });
  }

  // Replace forbidden characters with friendly ones
  sanitizeTitle(title: string): string {
    let result = title;

    for (const [badCharacter, goodCharacter] of Object.entries(
      this.forbiddenMap
    )) {
      if (result.includes(badCharacter)) {
        result = result.split(badCharacter).join(goodCharacter);
      }
    }

    return result;
  }

  onunload() {
    console.log("unloading obsidian-anychar plugin");
  }
}
