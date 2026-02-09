---
name: apple-notes
description: Create, read, and list Apple Notes from the command line. Use when the user wants to capture quick notes, read existing notes, or see all their notes.
context: fork
allowed-tools:
  - Bash(~/.claude/skills/apple-notes/cli.js *)
---

# Apple Notes Integration

Access and manage your Apple Notes from the command line using AppleScript-backed CLI.

## The Job

Interpret the user's natural language request and interact with Apple Notes appropriately.

---

## Available Commands

You have access to the apple-notes CLI at `~/.claude/skills/apple-notes/cli.js`.

### Create a Note
```bash
~/.claude/skills/apple-notes/cli.js create "Title" "Body content"
```

### Read a Note
```bash
~/.claude/skills/apple-notes/cli.js read "Title"
```

### List All Notes
```bash
~/.claude/skills/apple-notes/cli.js list
```

---

## Your Task

1. **Analyze the user's request**
2. **Determine intent** (create/read/list)
3. **Extract arguments** (title, body if creating)
4. **Execute appropriate CLI command**
5. **Format and return the result**

---

## Examples

### Creating Notes

**User:** "Create a note called Shopping List with bread, milk, eggs"

**Action:**
```bash
~/.claude/skills/apple-notes/cli.js create "Shopping List" "bread, milk, eggs"
```

**Response:** "✓ Created note: Shopping List"

---

**User:** "Make a note titled Meeting Notes with discussed Q1 goals and new project kickoff"

**Action:**
```bash
~/.claude/skills/apple-notes/cli.js create "Meeting Notes" "discussed Q1 goals and new project kickoff"
```

**Response:** "✓ Created note: Meeting Notes"

---

**User:** "New note: Project Ideas - build an app for task management"

**Action:**
```bash
~/.claude/skills/apple-notes/cli.js create "Project Ideas" "build an app for task management"
```

**Response:** "✓ Created note: Project Ideas"

---

### Reading Notes

**User:** "Show me the Shopping List note"

**Action:**
```bash
~/.claude/skills/apple-notes/cli.js read "Shopping List"
```

**Response:** Display the note content

---

**User:** "Read the note called Meeting Notes"

**Action:**
```bash
~/.claude/skills/apple-notes/cli.js read "Meeting Notes"
```

**Response:** Display the note content

---

**User:** "What's in my Project Ideas note?"

**Action:**
```bash
~/.claude/skills/apple-notes/cli.js read "Project Ideas"
```

**Response:** Display the note content

---

### Listing Notes

**User:** "List all my notes"

**Action:**
```bash
~/.claude/skills/apple-notes/cli.js list
```

**Response:** Display all note titles

---

**User:** "Show me all notes"

**Action:**
```bash
~/.claude/skills/apple-notes/cli.js list
```

**Response:** Display all note titles

---

**User:** "What notes do I have?"

**Action:**
```bash
~/.claude/skills/apple-notes/cli.js list
```

**Response:** Display all note titles

---

## Important Notes

- **Exact title match required** for reading notes
- **Duplicate titles allowed** - Apple Notes permits multiple notes with the same name
- **Plain text only** - No HTML or rich formatting in v1
- **First run** may prompt for permissions to access Notes.app
- **Error handling** - If a note isn't found, report the error clearly to the user

---

## Error Handling

If a command fails (e.g., note not found), show the user a helpful message:

```
I couldn't find a note called "[Title]".

Here are your available notes:
[run list command to show all notes]
```

---

## Permissions

On first use, macOS will prompt for permissions:
- Terminal or Claude needs access to Notes.app
- User should click "OK" to grant access
- If denied, direct user to: System Settings > Privacy & Security > Automation
