# Background videos (optional)

The site works without these files: an animated canvas and the SVG poster are shown instead.
To use real footage, add any of the following:

- `hero.webm` / `hero.mp4`: hero background, autoplayed, muted and looped
- `cta.webm` / `cta.mp4`: contact section background, lazy-loaded when it nears the viewport

Recommendations: 1920×1080 (or 1280×720 for mobile weight), 8–15 s seamless loop, no audio track,
dark/moody footage, under ~4 MB. Example encode:

    ffmpeg -i in.mov -an -vf "scale=1920:-2,fps=30" -c:v libx264 -crf 28 -preset slow -movflags +faststart hero.mp4
    ffmpeg -i in.mov -an -vf "scale=1920:-2,fps=30" -c:v libvpx-vp9 -crf 38 -b:v 0 hero.webm
