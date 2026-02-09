-- Read a note from Apple Notes by title
-- Usage: osascript read-note.applescript "Title"

on run argv
	if (count of argv) < 1 then
		error "Error: Title required
Usage: osascript read-note.applescript \"Title\""
	end if

	set noteTitle to item 1 of argv

	try
		tell application "Notes"
			set matchingNotes to notes whose name is noteTitle

			if (count of matchingNotes) is 0 then
				error "Error: Note not found: " & noteTitle
			else if (count of matchingNotes) > 1 then
				-- Multiple notes with same title, return first with warning
				set firstNote to item 1 of matchingNotes
				set noteContent to plaintext of firstNote
				return "Warning: Multiple notes found with title \"" & noteTitle & "\", showing first match:
" & noteContent
			else
				-- Single match, return content
				set theNote to item 1 of matchingNotes
				set noteContent to plaintext of theNote
				return noteContent
			end if
		end tell
	on error errMsg
		if errMsg contains "Error:" then
			error errMsg
		else
			error "Error: " & errMsg
		end if
	end try
end run
