#!/bin/sh
# Rebuilds index.html from the source parts (order matters).
cd "$(dirname "$0")"
{ cat head.html; echo '<script>{'; cat data.js stories.js prophets.js geo.js core.js games.js action.js umar.js learn.js tiny.js reader.js lessons.js views.js fq.js salah.js; echo '}</script></body></html>'; } > app.html
