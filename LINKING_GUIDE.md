# Linking Guide

Per Francesco's requirements (2026-12-08):

## 1. Embed Videos Inline

Use lazy-loaded, responsive 16:9 youtube-nocookie.com iframes:

```html
<div class="video-embed" style="position:relative;padding-bottom:56.25%;height:0;overflow:hidden;max-width:100%;margin:2rem 0;">
  <iframe 
    style="position:absolute;top:0;left:0;width:100%;height:100%;" 
    src="https://www.youtube-nocookie.com/embed/VIDEO_ID" 
    title="VIDEO_TITLE"
    frameborder="0" 
    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
    allowfullscreen
    loading="lazy">
  </iframe>
</div>
```

**Only use confirmed videos:**
- 3Blue1Brown: Essence of Linear Algebra, Grover, etc.
- Welch Labs: Imaginary Numbers Are Real
- Others verified to exist

## 2. Internal Links First

**Always prefer internal cross-references:**

- Lessons: `[Lesson 1.3](#/learn/p01-l03)` or `[complex plane](#/learn/p01-l03)`
- Roadmap: `[roadmap](#/roadmap)`
- Progress: `[your progress](#/progress)`
- Resources: `[Phase 1 resources](#/resources/phase/1)`
- Labs: Reference by name, embedded in lesson

**When defining a term:**
- First mention: bold inline, explain briefly
- Later mentions in other lessons: link to the defining lesson

**Examples:**
- "As we saw in [Lesson 1.7](#/learn/p01-l07), Euler's formula connects..."
- "The [Bloch sphere](#/learn/p03-l09) visualizes single-qubit states..."
- "See the [roadmap](#/roadmap) for the full 20-week path."

## 3. External Links: Last Resort

**Only link externally when no internal page covers it:**
- Primary sources (Nature papers, arXiv)
- Official docs (Qiskit, NIST standards)
- Books (Nielsen & Chuang on Cambridge)

**Format:**
```markdown
[Paper Title](https://doi.org/...) <small>↗</small>
```

**Attributes in HTML (if needed):**
```html
<a href="https://..." target="_blank" rel="noopener">Link <small>↗</small></a>
```

The build script renders external links with `target="_blank" rel="noopener"` and adds the ↗ marker.

## 4. Build Check

Run before every build:
```bash
npm run check-links
```

Fails on:
- Broken lesson IDs (#/learn/p99-l99)
- Unknown routes (#/nonexistent)
- Internal links with typos

## TODO: Retrofit Phases 0-1

Existing lessons need updating:
- Replace external video links with inline embeds
- Add internal cross-references to other lessons
- Keep only necessary external links (papers, books)
- Add ↗ marker to remaining external links
