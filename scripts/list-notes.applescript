-- List all note titles from Apple Notes
-- Usage: osascript list-notes.applescript

on run
	try
		tell application "Notes"
			set allNotes to notes

			if (count of allNotes) is 0 then
				return "No notes found"
			else
				-- Get all note names (unsorted for speed)
				set noteNames to {}
				repeat with aNote in allNotes
					set end of noteNames to name of aNote
				end repeat

				-- Join with newlines
				set AppleScript's text item delimiters to linefeed
				set result to noteNames as string
				set AppleScript's text item delimiters to ""

				return result
			end if
		end tell
	on error errMsg
		error "Error: " & errMsg
	end try
end run

