import { franc } from "franc-min"
import type { QuartzComponent } from "./types"
import styles from "./styles/listen.scss"
// @ts-ignore Quartz bundles .inline scripts as strings.
import script from "./scripts/listen.inline"

export const Listen: QuartzComponent = ({ fileData }) => {
  const { slug, text, frontmatter } = fileData
  if (slug === "index" || !text?.trim() || frontmatter?.password) return null

  // Detect once at build time. A note's explicit language always wins.
  const language =
    frontmatter?.lang || (franc(text, { only: ["eng", "por"] }) === "por" ? "pt-BR" : "en-US")

  return (
    <div class="note-listen" data-language={language} role="group" aria-label="Read aloud" hidden>
      <button type="button" class="listen-toggle">
        <svg viewBox="0 0 28 28" width="28" height="28" aria-hidden="true">
          <circle cx="14" cy="14" r="13" fill="currentColor" opacity=".12" />
          <path class="listen-play" fill="currentColor" d="M11 8.5 20 14l-9 5.5z" />
          <path
            class="listen-pause"
            stroke="currentColor"
            stroke-width="3"
            d="M11.5 9v10M16.5 9v10"
          />
        </svg>
        <span>Listen</span>
      </button>
      <select aria-label="Playback speed">
        {[0.75, 1, 1.25, 1.5, 1.75, 2].map((rate) => (
          <option value={rate} selected={rate === 1}>
            {rate}×
          </option>
        ))}
      </select>
      <button type="button" class="listen-stop" aria-label="Stop listening" title="Stop listening">
        <svg viewBox="0 0 20 20" width="18" height="18" aria-hidden="true">
          <path
            d="m5 5 10 10M15 5 5 15"
            stroke="currentColor"
            stroke-width="1.8"
            stroke-linecap="round"
          />
        </svg>
      </button>
      <span role="status" />
    </div>
  )
}

Listen.css = styles
Listen.afterDOMLoaded = script
