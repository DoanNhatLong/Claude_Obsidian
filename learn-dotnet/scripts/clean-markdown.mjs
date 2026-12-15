// Obsidian indexes every .md file in the vault, including package READMEs.
// Remove them from node_modules so they do not pollute search and Graph view.
import { existsSync, readdirSync, rmSync } from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const root = fileURLToPath(new URL('../node_modules', import.meta.url))

if (existsSync(root)) {
  for (const entry of readdirSync(root, { recursive: true, withFileTypes: true })) {
    if (entry.isFile() && /\.md$/i.test(entry.name)) rmSync(path.join(entry.parentPath, entry.name))
  }
}
