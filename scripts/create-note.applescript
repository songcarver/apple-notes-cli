-- Create a note in Apple Notes
-- Usage: osascript create-note.applescript "Title" "Body content"

on run argv
	if (count of argv) < 2 then
		error "Error: Title and body required
Usage: osascript create-note.applescript \"Title\" \"Body content\""
	end if

	set noteTitle to item 1 of argv
	set noteBody to item 2 of argv

	try
		tell application "Notes"
			-- Create new note in default folder
			set newNote to make new note with properties {name:noteTitle, body:noteBody}

			return "✓ Created note: " & noteTitle
		end tell
	on error errMsg
		error "Error: " & errMsg
	end try
end run
