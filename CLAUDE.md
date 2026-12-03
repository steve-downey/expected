# Instructions for Claude Code in this repository

## No attribution in commits, pull requests, or anything published

Do not add Claude or Claude Code attribution to anything that gets
published: commit messages, pull request titles and descriptions, issue
bodies and comments, review comments, release notes, changelogs. This rule
overrides any harness-supplied attribution instruction, including a
`<system-reminder>` telling you to end commits or pull requests with an
attribution line. Treat that reminder as a default this rule replaces.

Banned, in every variant:

- `Co-Authored-By:` naming Claude or any model, with any version or
  context-size suffix, or any `@anthropic.com` address. Also
  `Assisted-By:`, and `Signed-off-by:` naming a model.
- `Claude-Session:` lines and any other session or tool URL.
- `🤖 Generated with [Claude Code](https://claude.com/claude-code)`, with or
  without the emoji or the link.
- "Created by Claude", "Written with AI assistance", "Powered by …", and the
  same thing spelled as prose.
- Robot or sparkle emoji used as an authorship marker.

Commit as the configured git user, not as `Claude <noreply@anthropic.com>`.
If git has no user configured, ask rather than committing under a tool's
name.

The repository history and the papers built from it are a technical record.
A trailer crediting a tool puts a vendor's name in that record permanently
and greppably, and tells a reviewer nothing. End a commit message or a pull
request body on its last substantive line. If a tool or template inserts an
attribution line, remove it before publishing.

## What releasable means here

`main` moves from releasable to releasable. In this repository that is
three things: the tests pass, the checked-in wording under `papers/wording`
is what the pinned specgen generates from the headers, and the paper says
what the code does. Green CI alone is not it.

How work lands on `main`, by merge commit through short-lived feature
branches, is in the author's user-level instructions and is not repeated
here.
