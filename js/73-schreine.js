/* Der Fluch der Sonnenfratze — 73-schreine.js. Alle Dateien teilen sich den globalen Gültigkeitsbereich und werden in der Reihenfolge aus index.html geladen. */
/* ===== Schreine sinnvoller verteilt (v4.8) =====
   Vorher standen „An der Brücke“ und „Am Gasthof“ nur 100 m auseinander, während wichtige Ziele 400 bis 490 m vom nächsten Schrein entfernt lagen:
   Schattengruft, Drachenfeste, Wachberg/Runentor, Aschwend, Nebelturm und Spukruinen.
   Der Gasthof-Schrein zieht zur Kapelle beim Südturm (gleicher Index, damit Spielstände ihn behalten). Sechs neue Schreine an den Zielen,
   jeweils auf einer flachen, freien Stelle ohne Wasser, Straße oder Gebäude (im Spiel ausgemessen). Neue Schreine kommen hinten an die Liste. */
{const i=SHRINES.findIndex(s=>s[0]==='Schrein am Gasthof');if(i>=0)SHRINES[i]=['Schrein an der Kapelle',266,771];}
SHRINES.push(['Schrein an der Schattengruft',1126,1165],['Schrein im Burghof',17,1258],['Schrein am Runentor',-1171,1204],
  ['Schrein vor Aschwend',517,-1053],['Schrein am Nebelturm',-690,-597],['Schrein an den Spukruinen',974,-778]);
