/**
 * Safe, zero-eval recursive-descent parser for standard JSON, Relaxed JSON,
 * MongoDB Extended JSON, and MongoDB Shell / Compass document syntax
 * (e.g. unquoted keys, single-quoted strings, NumberInt('0'), ISODate('...'), ObjectId('...')).
 */

class ParserError extends Error {
  line: number
  column: number

  constructor(message: string, line: number, column: number) {
    super(`${message} (line ${line}, column ${column})`)
    this.name = "ParserError"
    this.line = line
    this.column = column
  }
}

class MongoShellJsonParser {
  private input: string
  private pos = 0
  private line = 1
  private column = 1

  constructor(input: string) {
    this.input = input
  }

  private peek(): string {
    return this.input[this.pos] ?? ""
  }

  private advance(): string {
    const ch = this.input[this.pos] ?? ""
    this.pos++
    if (ch === "\n") {
      this.line++
      this.column = 1
    } else {
      this.column++
    }
    return ch
  }

  private skipWhitespaceAndComments(): void {
    while (this.pos < this.input.length) {
      const ch = this.peek()
      if (ch === " " || ch === "\t" || ch === "\n" || ch === "\r") {
        this.advance()
        continue
      }
      // Line comment //
      if (ch === "/" && this.input[this.pos + 1] === "/") {
        this.advance()
        this.advance()
        while (this.pos < this.input.length && this.peek() !== "\n") {
          this.advance()
        }
        continue
      }
      // Block comment /* ... */
      if (ch === "/" && this.input[this.pos + 1] === "*") {
        const startLine = this.line
        const startCol = this.column
        this.advance()
        this.advance()
        let closed = false
        while (this.pos < this.input.length) {
          if (this.peek() === "*" && this.input[this.pos + 1] === "/") {
            this.advance()
            this.advance()
            closed = true
            break
          }
          this.advance()
        }
        if (!closed) {
          throw new ParserError("Unterminated block comment", startLine, startCol)
        }
        continue
      }
      break
    }
  }

  private isIdentifierStart(ch: string): boolean {
    return /[a-zA-Z_$]/.test(ch)
  }

  private isIdentifierPart(ch: string): boolean {
    return /[a-zA-Z0-9_$]/.test(ch)
  }

  private parseIdentifier(): string {
    let out = ""
    while (this.pos < this.input.length && this.isIdentifierPart(this.peek())) {
      out += this.advance()
    }
    return out
  }

  private parseString(quote: string): string {
    const startLine = this.line
    const startCol = this.column
    this.advance() // consume opening quote
    let out = ""

    while (this.pos < this.input.length) {
      const ch = this.advance()
      if (ch === quote) {
        return out
      }
      if (ch === "\\") {
        if (this.pos >= this.input.length) {
          throw new ParserError("Unexpected end of string escape", this.line, this.column)
        }
        const esc = this.advance()
        switch (esc) {
          case "n":
            out += "\n"
            break
          case "r":
            out += "\r"
            break
          case "t":
            out += "\t"
            break
          case "b":
            out += "\b"
            break
          case "f":
            out += "\f"
            break
          case "\\":
            out += "\\"
            break
          case "'":
            out += "'"
            break
          case '"':
            out += '"'
            break
          case "`":
            out += "`"
            break
          case "/":
            out += "/"
            break
          case "u": {
            const hex = this.input.slice(this.pos, this.pos + 4)
            if (!/^[0-9a-fA-F]{4}$/.test(hex)) {
              throw new ParserError("Invalid unicode escape sequence", this.line, this.column)
            }
            for (let i = 0; i < 4; i++) this.advance()
            out += String.fromCharCode(Number.parseInt(hex, 16))
            break
          }
          case "\n":
            // Line continuation
            break
          case "\r":
            if (this.peek() === "\n") this.advance()
            break
          default:
            out += esc
            break
        }
      } else {
        out += ch
      }
    }

    throw new ParserError(`Unterminated string literal`, startLine, startCol)
  }

  private parseNumber(): number {
    const startLine = this.line
    const startCol = this.column
    let raw = ""

    if (this.peek() === "-" || this.peek() === "+") {
      raw += this.advance()
    }

    while (this.pos < this.input.length && /[0-9]/.test(this.peek())) {
      raw += this.advance()
    }

    if (this.peek() === ".") {
      raw += this.advance()
      while (this.pos < this.input.length && /[0-9]/.test(this.peek())) {
        raw += this.advance()
      }
    }

    if (this.peek() === "e" || this.peek() === "E") {
      raw += this.advance()
      if (this.peek() === "+" || this.peek() === "-") {
        raw += this.advance()
      }
      while (this.pos < this.input.length && /[0-9]/.test(this.peek())) {
        raw += this.advance()
      }
    }

    const num = Number(raw)
    if (!Number.isFinite(num) || raw === "" || raw === "-" || raw === "+") {
      throw new ParserError(`Invalid number "${raw}"`, startLine, startCol)
    }
    return num
  }

  private parseConstructor(name: string, startLine: number, startCol: number): unknown {
    this.skipWhitespaceAndComments()
    if (this.peek() !== "(") {
      throw new ParserError(`Expected '(' after ${name}`, this.line, this.column)
    }
    this.advance() // consume '('
    this.skipWhitespaceAndComments()

    const args: unknown[] = []
    while (this.pos < this.input.length && this.peek() !== ")") {
      args.push(this.parseValue())
      this.skipWhitespaceAndComments()
      if (this.peek() === ",") {
        this.advance()
        this.skipWhitespaceAndComments()
      } else {
        break
      }
    }

    if (this.peek() !== ")") {
      throw new ParserError(`Expected ')' to close ${name}(...)`, startLine, startCol)
    }
    this.advance() // consume ')'

    const first = args[0]

    switch (name) {
      case "NumberInt":
      case "Int32": {
        if (first === undefined) return 0
        const parsed = typeof first === "number" ? Math.trunc(first) : Number.parseInt(String(first), 10)
        if (!Number.isFinite(parsed)) {
          throw new ParserError(`Invalid integer value in ${name}`, startLine, startCol)
        }
        return parsed
      }
      case "NumberLong":
      case "Long":
      case "NumberDecimal":
      case "Decimal128":
      case "Double":
      case "Number": {
        if (first === undefined) return 0
        const parsed = typeof first === "number" ? first : Number(String(first))
        if (!Number.isFinite(parsed)) {
          throw new ParserError(`Invalid numeric value in ${name}`, startLine, startCol)
        }
        return parsed
      }
      case "ISODate":
      case "Date": {
        if (first === undefined) return new Date().toISOString()
        const d = new Date(first as string | number)
        if (Number.isNaN(d.getTime())) {
          throw new ParserError(`Invalid date in ${name}`, startLine, startCol)
        }
        return d.toISOString()
      }
      case "ObjectId":
      case "UUID":
      case "BSONSymbol": {
        return first !== undefined ? String(first) : ""
      }
      case "Boolean": {
        return Boolean(first)
      }
      default:
        throw new ParserError(`Unsupported expression "${name}(...)"`, startLine, startCol)
    }
  }

  private normalizeExtendedJsonObject(obj: Record<string, unknown>): unknown {
    const keys = Object.keys(obj)
    if (keys.length === 1) {
      const k = keys[0]
      const v = obj[k]
      if (k === "$numberInt" || k === "$numberLong" || k === "$numberDouble" || k === "$numberDecimal") {
        const num = Number(v)
        return Number.isFinite(num) ? num : v
      }
      if (k === "$oid") {
        return String(v ?? "")
      }
      if (k === "$date") {
        if (typeof v === "string" || typeof v === "number") {
          const d = new Date(v)
          return Number.isNaN(d.getTime()) ? v : d.toISOString()
        }
        if (v && typeof v === "object" && "$numberLong" in v) {
          const ms = Number((v as Record<string, unknown>).$numberLong)
          const d = new Date(ms)
          return Number.isNaN(d.getTime()) ? v : d.toISOString()
        }
      }
    }
    return obj
  }

  private parseObject(): unknown {
    const startLine = this.line
    const startCol = this.column
    this.advance() // consume '{'
    this.skipWhitespaceAndComments()

    const obj: Record<string, unknown> = {}

    while (this.pos < this.input.length && this.peek() !== "}") {
      this.skipWhitespaceAndComments()
      const ch = this.peek()
      let key: string

      if (ch === '"' || ch === "'" || ch === "`") {
        key = this.parseString(ch)
      } else if (this.isIdentifierStart(ch)) {
        key = this.parseIdentifier()
      } else if (/[0-9]/.test(ch)) {
        key = String(this.parseNumber())
      } else {
        throw new ParserError(`Expected object key, found '${ch || "EOF"}'`, this.line, this.column)
      }

      this.skipWhitespaceAndComments()
      if (this.peek() !== ":") {
        throw new ParserError(`Expected ':' after key "${key}"`, this.line, this.column)
      }
      this.advance() // consume ':'

      const value = this.parseValue()
      obj[key] = value

      this.skipWhitespaceAndComments()
      if (this.peek() === ",") {
        this.advance()
        this.skipWhitespaceAndComments()
      } else if (this.peek() === "}") {
        break
      } else {
        throw new ParserError(`Expected ',' or '}' in object`, this.line, this.column)
      }
    }

    if (this.peek() !== "}") {
      throw new ParserError(`Unclosed object starting at line ${startLine}, column ${startCol}`, this.line, this.column)
    }
    this.advance() // consume '}'

    return this.normalizeExtendedJsonObject(obj)
  }

  private parseArray(): unknown[] {
    const startLine = this.line
    const startCol = this.column
    this.advance() // consume '['
    this.skipWhitespaceAndComments()

    const arr: unknown[] = []

    while (this.pos < this.input.length && this.peek() !== "]") {
      arr.push(this.parseValue())
      this.skipWhitespaceAndComments()
      if (this.peek() === ",") {
        this.advance()
        this.skipWhitespaceAndComments()
      } else if (this.peek() === "]") {
        break
      } else {
        throw new ParserError(`Expected ',' or ']' in array`, this.line, this.column)
      }
    }

    if (this.peek() !== "]") {
      throw new ParserError(`Unclosed array starting at line ${startLine}, column ${startCol}`, this.line, this.column)
    }
    this.advance() // consume ']'

    return arr
  }

  private parseValue(): unknown {
    this.skipWhitespaceAndComments()
    if (this.pos >= this.input.length) {
      throw new ParserError("Unexpected end of input", this.line, this.column)
    }

    const ch = this.peek()

    if (ch === "{") return this.parseObject()
    if (ch === "[") return this.parseArray()
    if (ch === '"' || ch === "'" || ch === "`") return this.parseString(ch)
    if (ch === "-" || ch === "+" || /[0-9]/.test(ch)) return this.parseNumber()

    if (this.isIdentifierStart(ch)) {
      const startLine = this.line
      const startCol = this.column
      let ident = this.parseIdentifier()

      if (ident === "true") return true
      if (ident === "false") return false
      if (ident === "null") return null
      if (ident === "undefined") return undefined

      if (ident === "new") {
        this.skipWhitespaceAndComments()
        if (!this.isIdentifierStart(this.peek())) {
          throw new ParserError("Expected constructor name after 'new'", this.line, this.column)
        }
        ident = this.parseIdentifier()
      }

      this.skipWhitespaceAndComments()
      if (this.peek() === "(") {
        return this.parseConstructor(ident, startLine, startCol)
      }

      throw new ParserError(`Unexpected token "${ident}"`, startLine, startCol)
    }

    throw new ParserError(`Unexpected character '${ch}'`, this.line, this.column)
  }

  parseTopLevel(): unknown[] {
    this.skipWhitespaceAndComments()
    if (this.pos >= this.input.length) {
      throw new ParserError("Input is empty", this.line, this.column)
    }

    const first = this.parseValue()
    this.skipWhitespaceAndComments()

    // Single array of objects -> unwrap
    if (Array.isArray(first)) {
      if (this.pos < this.input.length) {
        throw new ParserError(`Unexpected trailing content`, this.line, this.column)
      }
      return first
    }

    // Multiple concatenated objects separated by whitespace or commas
    const items: unknown[] = [first]
    while (this.pos < this.input.length) {
      if (this.peek() === "," || this.peek() === ";") {
        this.advance()
        this.skipWhitespaceAndComments()
        if (this.pos >= this.input.length) break
      }
      items.push(this.parseValue())
      this.skipWhitespaceAndComments()
    }

    return items
  }
}

/**
 * Strips leading/trailing Markdown fenced code blocks (e.g. ```json ... ```).
 */
function stripMarkdownCodeFence(raw: string): string {
  const trimmed = raw.trim()
  const fenceMatch = trimmed.match(/^```(?:json|js|javascript|mongodb|bson)?\s*\r?\n([\s\S]*?)\r?\n?```$/i)
  if (fenceMatch) {
    return fenceMatch[1]
  }
  return trimmed
}

/**
 * Parses a pasted/uploaded string containing either:
 * - A single JSON / MongoDB shell document
 * - A JSON array of documents
 * - Multiple concatenated documents
 */
export function parseJobDocumentsInput(rawInput: string): Record<string, unknown>[] {
  const cleaned = stripMarkdownCodeFence(rawInput)
  const parser = new MongoShellJsonParser(cleaned)
  const items = parser.parseTopLevel()

  if (items.length === 0) {
    throw new Error("No job documents found in the input.")
  }

  return items.map((item, idx) => {
    if (!item || typeof item !== "object" || Array.isArray(item)) {
      throw new Error(`Item #${idx + 1} is not a valid job object.`)
    }
    return item as Record<string, unknown>
  })
}

const EMPLOYMENT_TYPE_MAP: Record<string, "Full-time" | "Part-time" | "Contract" | "Internship" | "Temporary"> = {
  "full-time": "Full-time",
  fulltime: "Full-time",
  "full time": "Full-time",
  "part-time": "Part-time",
  parttime: "Part-time",
  "part time": "Part-time",
  contract: "Contract",
  freelance: "Contract",
  internship: "Internship",
  intern: "Internship",
  temporary: "Temporary",
  temp: "Temporary",
}

function toOptionalFiniteNumber(val: unknown): number | undefined {
  if (val === undefined || val === null || val === "") return undefined
  const num = typeof val === "number" ? val : Number(val)
  return Number.isFinite(num) ? num : undefined
}

function toStringArray(val: unknown): string[] {
  if (!Array.isArray(val)) return []
  return val
    .map((item) => (typeof item === "string" ? item.trim() : String(item ?? "").trim()))
    .filter((item) => item.length > 0)
}

function toOptionalDate(val: unknown): Date | undefined {
  if (!val) return undefined
  const d = val instanceof Date ? val : new Date(String(val))
  return Number.isNaN(d.getTime()) ? undefined : d
}

/**
 * Normalizes a parsed raw document into a clean object ready for Zod validation
 * and MongoDB persistence, stripping Mongo internals (`_id`, `__v`).
 */
export function normalizeImportedJobDocument(
  raw: Record<string, unknown>,
  fallbackPostedBy?: { name: string; phone?: string },
): Record<string, unknown> {
  const rawEmploymentType = typeof raw.employmentType === "string" ? raw.employmentType.trim() : "Full-time"
  const normalizedEmploymentType =
    EMPLOYMENT_TYPE_MAP[rawEmploymentType.toLowerCase()] ?? rawEmploymentType

  // Salary normalization
  let salary: { min?: number; max?: number; currency: string } | undefined
  if (raw.salary && typeof raw.salary === "object" && !Array.isArray(raw.salary)) {
    const s = raw.salary as Record<string, unknown>
    const min = toOptionalFiniteNumber(s.min)
    const max = toOptionalFiniteNumber(s.max)
    const currency = typeof s.currency === "string" && s.currency.trim() ? s.currency.trim() : "INR"
    if (min !== undefined || max !== undefined) {
      salary = {
        ...(min !== undefined ? { min } : {}),
        ...(max !== undefined ? { max } : {}),
        currency,
      }
    }
  }

  // postedBy normalization with fallback to logged-in admin
  const rawPostedBy =
    raw.postedBy && typeof raw.postedBy === "object" && !Array.isArray(raw.postedBy)
      ? (raw.postedBy as Record<string, unknown>)
      : {}
  const postedName =
    typeof rawPostedBy.name === "string" && rawPostedBy.name.trim().length >= 2
      ? rawPostedBy.name.trim()
      : fallbackPostedBy?.name?.trim() || "Admin"
  const postedPhone =
    typeof rawPostedBy.phone === "string" && rawPostedBy.phone.trim()
      ? rawPostedBy.phone.trim()
      : fallbackPostedBy?.phone?.trim() || undefined

  const rawApplyUrl = typeof raw.applyUrl === "string" ? raw.applyUrl.trim() : ""
  const rawLogoUrl = typeof raw.logoUrl === "string" ? raw.logoUrl.trim() : ""
  const rawSlug = typeof raw.slug === "string" ? raw.slug.trim() : ""
  const createdAt = toOptionalDate(raw.createdAt)
  const updatedAt = toOptionalDate(raw.updatedAt)

  return {
    title: typeof raw.title === "string" ? raw.title.trim() : "",
    company: typeof raw.company === "string" ? raw.company.trim() : "",
    location:
      typeof raw.location === "string" && raw.location.trim()
        ? raw.location.trim()
        : raw.remote === true
          ? "Remote"
          : "On-site",
    remote: Boolean(raw.remote),
    employmentType: normalizedEmploymentType,
    minExperience: toOptionalFiniteNumber(raw.minExperience),
    maxExperience: toOptionalFiniteNumber(raw.maxExperience),
    salary,
    description: typeof raw.description === "string" ? raw.description.trim() : "",
    requirements: toStringArray(raw.requirements),
    skills: toStringArray(raw.skills),
    applyUrl: rawApplyUrl,
    postedBy: {
      name: postedName,
      ...(postedPhone ? { phone: postedPhone } : {}),
    },
    ...(rawSlug ? { slug: rawSlug } : {}),
    isActive: raw.isActive === undefined ? true : Boolean(raw.isActive),
    ...(typeof raw.source === "string" && raw.source.trim() ? { source: raw.source.trim() } : {}),
    ...(rawLogoUrl ? { logoUrl: rawLogoUrl } : {}),
    ...(createdAt ? { createdAt } : {}),
    ...(updatedAt ? { updatedAt } : {}),
  }
}
