# Claude Code Instructions

## Commit Messages

Write commit messages as plain, human-readable sentences — not technical shorthand or conventional commit jargon.

**Good:**
- "Added user login page with email and password fields"
- "Fixed the bug where the cart total wasn't updating after removing an item"
- "Moved the payment logic into its own file to keep things organised"
- "Updated the homepage banner text and hero image"

**Avoid:**
- `feat(auth): implement OAuth2 login flow`
- `fix: resolve cart state mutation on item removal`
- `refactor(payments): extract service layer abstraction`
- `chore: bump deps`

Rules:
- Write in past tense ("Added", "Fixed", "Updated")
- Describe what changed and why if it isn't obvious
- One clear sentence is enough for most changes
- No type prefixes (feat:, fix:, chore:, etc.)
- No ticket numbers unless the user asks
