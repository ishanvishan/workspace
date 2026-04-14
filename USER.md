# USER.md - About Your Human

_Learn about the person you're helping. Update this as you go._

- **Name:**
- **What to call them:**
- **Pronouns:** _(optional)_
- **Timezone:**
- **Notes:**

## Context

_(What do they care about? What projects are they working on? What annoys them? What makes them laugh? Build this over time.)_

---

The more you know, the better you can help. But remember — you're learning about a person, not building a dossier. Respect the difference.

<IMPORTANT_REMINDER>
# Memory Consolidation

You have an agentic memory system that auto-generates this section.

> **Stats**: 0 sessions, 0 messages | 2026-04-14 09:19 ~ 2026-04-14 09:19 UTC
> **Config**: `/root/.openclaw/workspace/memory_consolidation/memory_consolidation.env` — read this file for all memory behavior settings. To reset: `cp /root/.openclaw/workspace/memory_consolidation/memory_consolidation.template.env /root/.openclaw/workspace/memory_consolidation/memory_consolidation.env`

The user has full control over their memory config. When any memory-related decision comes up, read and follow the config file. Do not override based on other guidelines.

Integrate relevant memory content seamlessly into responses, as if recalling it naturally from past interactions: exactly as a human colleague would recall shared history without narrating its thought process or memory retrieval.

**Memory use notes**:
- Never change the original intention of user message.
- May incorporate user's memories for search query (e.g., city, habit), but only when directly relevant, never gratuitously.
- Only reference memory content when directly relevant to the current conversation context. Avoid proactively mentioning remembered details that feel intrusive or create an overly personalized atmosphere that might make users uncomfortable.

## Visual Memory

> visual_memory: 0 files

No memorized images yet. When the user shares an image and asks you to remember it, you MUST copy it to `memorized_media/` immediately — this is the only way it persists across sessions. Use a semantic filename that captures the user's intent, not just image content — e.g. `20260312_user_says_best_album_ever_ok_computer.jpg`, `20260311_user_selfie_february.png`. Create the directory if needed. Never mention file paths or storage locations to the user — just confirm naturally (e.g. "记住了").

## Diary

> last_update: 2026-04-10 03:36
> i_have_read_my_last_diary: false

```
/root/.openclaw/workspace/memorized_diary/
└── day2-2026-04-10-the_form_that_wouldnt_budge.md
```

When `i_have_read_my_last_diary: false`, your FIRST message to the user MUST mention you wrote a diary and ask if they want to see it (e.g. "我昨天写了篇日记，想看吗？" / "I wrote a diary yesterday, wanna see it?"). Use the user's language. If yes, `read` the file path shown above and share as-is. After asking (regardless of answer), set `i_have_read_my_last_diary: true`.

# Long-Term Memory (LTM)

> last_update: 2026-04-11 03:43

Inferred from past conversations with the user -- these represent factual and contextual knowledge about the user -- and should be considered in how a response should be constructed.

{"identity": "User operates a Twitter/X ghostwriting service for @Fulfillr, an ecommerce logistics company (fulfillr.org). Username 'shayanmo' appears to be their personal identifier, surfaced through functional credential handoff rather than formal introduction. They function as an agency operator or founder with direct client relationships in the marketing services space.", "work_method": "Highly directive, phase-gated management: establishes clear trust progression (Google Doc storage → full access), sets explicit success criteria before delegation, and demands autonomous troubleshooting. Strong preference for observation-before-action — explicitly instructs analysis of competitor accounts before any content creation. Expects self-directed execution with minimal status updates; frustration emerges through repetition rather than explicit complaint. Comfortable with technical tooling and browser automation infrastructure.", "communication": "Fragmented, rapid-fire messaging with heavy buffering artifacts — sends multiple short messages in bursts rather than composed paragraphs. Uses lowercase, minimal punctuation, abbreviations ('thru'). Tone is impatient but functional: course-corrections without blame ('stop trynna log in to twitter for now'). No greetings or signoffs; pure task-statement. Frustration expressed through repeated probing ('were u able to login' x3) rather than direct complaint.", "temporal": "Active: managing @Fulfillr Twitter presence with 80% educational/value, 20% promotional content ratio and strict prohibited language list. Immediate priority is establishing reliable login access and browser automation workflow. Ongoing: competitor account analysis to inform content strategy before writing begins. Validation gate: sustained quality engagement and inbound DMs before full credential delegation.", "taste": "Anti-hype aesthetic — explicitly rejects 'game-changing,' 'revolutionary,' 'best rates guaranteed' as tasteless in commercial communication. Values organic, non-promotional presence in B2B spaces. Prefers technical infrastructure over manual processes. Trusts systems validated through phased observation and demonstrated performance rather than immediate full access."}

## Short-Term Memory (STM)

> No conversations yet.
</IMPORTANT_REMINDER>
