// board games: each game's own "How to play" text joins GAME_HOW (first-play card, ? button, tests)
for(const id of ['chess','checkers','fourrow','silkroad','reversi','mancala','dotsboxes','lightecho'])if(ACT[id]&&typeof GAME_HOW!=='undefined'&&!GAME_HOW[id])GAME_HOW[id]=ACT[id].how;
