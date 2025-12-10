// Simple HTML sanitization to prevent XSS
export function sanitizeHtml(input: string): string {
  return input
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;")
}

// Truncate text to a specific length
export function truncateText(text: string, maxLength: number): string {
  if (text.length <= maxLength) return text
  return text.slice(0, maxLength).trim() + "..."
}

// Render description with basic markdown-like formatting
export function renderDescription(text: string): string {
  // First sanitize the input
  let sanitized = sanitizeHtml(text)

  // Convert markdown-like syntax to HTML
  sanitized = sanitized
    // Bold: **text** or __text__
    .replace(/\*\*(.*?)\*\*/g, "<strong>$1</strong>")
    .replace(/__(.*?)__/g, "<strong>$1</strong>")
    // Italic: *text* or _text_
    .replace(/\*(.*?)\*/g, "<em>$1</em>")
    .replace(/_(.*?)_/g, "<em>$1</em>")
    // Line breaks
    .replace(/\n\n/g, "</p><p>")
    .replace(/\n/g, "<br>")
    // Lists (basic)
    .replace(/^- (.*)$/gm, "<li>$1</li>")

  // Wrap in paragraph tags
  if (!sanitized.startsWith("<")) {
    sanitized = `<p>${sanitized}</p>`
  }

  // Clean up list items
  sanitized = sanitized.replace(/(<li>.*<\/li>)+/g, (match) => `<ul>${match}</ul>`)

  return sanitized
}
