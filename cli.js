#!/usr/bin/env node

const { execSync } = require('child_process');
const path = require('path');

const SCRIPTS_DIR = path.join(__dirname, 'scripts');

function showHelp() {
  console.log(`
Apple Notes CLI - Manage Apple Notes from the command line

Usage:
  apple-notes create <title> <body>    Create a new note
  apple-notes read <title>              Read a note by title
  apple-notes list                      List all notes
  apple-notes --help, -h                Show this help message

Examples:
  apple-notes create "Meeting Notes" "Discussed Q1 goals"
  apple-notes read "Meeting Notes"
  apple-notes list
`);
}

function runAppleScript(scriptName, args = []) {
  const scriptPath = path.join(SCRIPTS_DIR, scriptName);

  try {
    // Escape arguments for shell
    const escapedArgs = args.map(arg => {
      // Replace quotes with escaped quotes
      const escaped = arg.replace(/"/g, '\\"');
      return `"${escaped}"`;
    });

    const command = `osascript "${scriptPath}" ${escapedArgs.join(' ')}`;
    const result = execSync(command, { encoding: 'utf8', stdio: ['pipe', 'pipe', 'pipe'] });
    return result.trim();
  } catch (error) {
    // AppleScript errors come through stderr
    const errorMessage = error.stderr || error.message;
    throw new Error(errorMessage.trim());
  }
}

function main() {
  const args = process.argv.slice(2);

  if (args.length === 0 || args[0] === '--help' || args[0] === '-h') {
    showHelp();
    process.exit(0);
  }

  const command = args[0];

  try {
    switch (command) {
      case 'create':
        if (args.length < 3) {
          console.error('Error: create command requires title and body');
          console.error('Usage: apple-notes create "<title>" "<body>"');
          process.exit(1);
        }
        const title = args[1];
        const body = args.slice(2).join(' ');
        const createResult = runAppleScript('create-note.applescript', [title, body]);
        console.log(createResult);
        break;

      case 'read':
        if (args.length < 2) {
          console.error('Error: read command requires title');
          console.error('Usage: apple-notes read "<title>"');
          process.exit(1);
        }
        const readTitle = args[1];
        const readResult = runAppleScript('read-note.applescript', [readTitle]);
        console.log(readResult);
        break;

      case 'list':
        const listResult = runAppleScript('list-notes.applescript');
        console.log(listResult);
        break;

      default:
        console.error(`Error: Unknown command: ${command}`);
        console.error('Run "apple-notes --help" for usage information');
        process.exit(1);
    }
  } catch (error) {
    console.error(error.message);
    process.exit(1);
  }
}

main();
