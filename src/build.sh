cd /home/claude/llc
GAMES="garage trails memory spelling balance bakery rocket market camel sudoku hanoi patterns timeline foodchain circuit plantlab snake archery stack merge"
EXTRA=$(cat g/EXTRA 2>/dev/null)
G=""; for n in $GAMES $EXTRA; do G="$G g/$n.js"; done
CONTENT=$(ls content/*.js 2>/dev/null)
{ cat head.html; echo '<script>{'; cat aud.js data.js $CONTENT stories.js prophets.js geo.js core.js games.js action.js $G umar.js learn.js tiny.js reader.js lessons.js views.js pviews.js screentime.js fq.js salah.js afia.js school.js teacher.js careers.js polish.js hearts.js ramadan.js hafiz.js mode.js bandart.js; echo '}</script></body></html>'; } > index.html
