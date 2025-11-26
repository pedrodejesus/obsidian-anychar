# Obsidian Anychar

This [Obsidian](https://obsidian.md/) plugin simply allows you to create notes with any characters on title, across multiple operating systems. Collaborations are welcome!

## How it works?

Normally, Obsidian restricts certain characters in note titles because some operating systems (especially Windows) do not allow them in file names. This can cause sync errors or prevent the note from being saved.

**Anychar** fixes this by automatically replacing unsupported characters with visually similar unicode characters. You type whatever you want and the plugin silently sanitizes the title so your vault stays compatible on all devices.

## Why use it?

If you sync your vault between different platforms (e.g., Linux → Windows → iOS), file names containing characters like `?`, `"`, `:`, `/` or `*` can break sync tools or fail to save. This plugin avoids those issues by ensuring every title is safe while still looking natural.

## Installation

### From GitHub releases

1. Download the latest `.zip` release
2. Extract it into your vault under: `.obsidian/plugins/obsidian-anychar/`
3. Enable the plugin in **Settings → Community Plugins**

## License

MIT
