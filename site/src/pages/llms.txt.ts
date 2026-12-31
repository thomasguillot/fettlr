import type { APIRoute } from "astro";
import {
  AUTHOR_NAME,
  INSTALL_STEPS,
  INSTALL_URL,
  LICENSE_URL,
  RELEASES_URL,
  REPO_URL,
  SITE_URL,
  version,
} from "../site";

const body = `# Fettlr

> Fettlr is a free, open source desktop app for managing Claude Code's skills, subagents, plugins, marketplaces, and MCP servers on a Mac, at user level and per project.

- Manages: skills, subagents, plugins, marketplaces, and MCP servers. It shows which have updates waiting, updates them one at a time or all at once, and disables or removes what you do not use.
- Price: free, with no account, license key, or paid tier.
- License: MIT, by ${AUTHOR_NAME}.
- Requirements: a Mac with Apple silicon running macOS 13 (Ventura) or later. Windows and Linux are planned, not available.
${version ? `- Current version: ${version}.\n` : ""}- Signing: not signed with an Apple Developer ID and not notarized, so macOS blocks it on first launch.
- Updates: Fettlr checks GitHub Releases for a new version of itself and installs it in place, after verifying it against Fettlr's own release key. It never installs a new version without asking.

Installing and opening it the first time:

${INSTALL_STEPS.map((step, index) => `${index + 1}. ${step.title}: ${step.description}`).join("\n")}

## Fettlr

- [Website](${SITE_URL}/): what Fettlr does and how to install it
- [Download](${RELEASES_URL}): the latest release, with the DMG for Apple silicon
- [Install with Claude Code](${INSTALL_URL}): a skill that downloads, verifies, installs, and opens Fettlr

## Documentation

- [README](${REPO_URL}#readme): features, installation, usage, and how to build from source

## Source

- [Source code](${REPO_URL}): the GitHub repository
- [Releases](${REPO_URL}/releases): every published version
- [License](${LICENSE_URL}): the MIT license text
- [Issues](${REPO_URL}/issues): report a problem

## Optional

- [Contributor guide](${REPO_URL}/blob/main/AGENTS.md): repository layout, conventions, and build and test commands
`;

export const GET: APIRoute = () => new Response(body, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
