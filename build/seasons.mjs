// Seasonal themes, switched on by fixed IST windows so each one retires itself.
// The dates match TechElevate's registry (KubeForge lib/seasonal.ts) so both sites change together.
//
//   winter             9 Dec 2026 -> 14 Jan 2027   base layer: frost and snow
//   dhanurmasam       16 Dec 2026 -> 14 Jan 2027   adds the golden gate, lamps and kolam over winter
//   vaikunta-ekadashi 20 Dec 2026                  the day itself, inside Dhanurmasam
//   sankranti         13 Jan 2027 -> 18 Jan 2027   Bhogi 13, Makara Sankranti 14, Kanuma 15, then the weekend
//
// When windows overlap, the highest priority wins. ?season=<id> previews a theme, ?season=off disables it.
const IST = '+05:30';
const ist = (date, time = '00:00:00') => Date.parse(`${date}T${time}${IST}`);

export const SEASONS = [
  // id, start (inclusive), end (exclusive), priority, html classes
  { id: 'winter', start: ist('2026-12-09'), end: ist('2027-01-15'), priority: 1, layers: 'winter' },
  { id: 'dhanurmasam', start: ist('2026-12-16'), end: ist('2027-01-15'), priority: 2, layers: 'winter dhanur' },
  { id: 'vaikunta-ekadashi', start: ist('2026-12-20'), end: ist('2026-12-21'), priority: 3, layers: 'winter dhanur ekadashi' },
  { id: 'sankranti', start: ist('2027-01-13'), end: ist('2027-01-19'), priority: 3, layers: 'sankranti' },
];

// The inline <head> script: picks the season before first paint (so the reserved strip never shifts
// layout), sets html classes and data-season, and loads seasonal.js only while a season is on.
export function bootScript(seasonalHash) {
  const table = JSON.stringify(SEASONS.map((s) => [s.id, s.start, s.end, s.priority, s.layers]));
  return `(function(d){var e=d.documentElement,c='js',n=Date.now(),S=${table},m=location.search.match(/[?&]season=([a-z-]+)/),id=null,p=-1,L,i;` +
    `for(i=0;i<S.length;i++){if(m?S[i][0]===m[1]:n>=S[i][1]&&n<S[i][2]&&S[i][3]>p){id=S[i][0];p=S[i][3];L=S[i][4]}}` +
    `if(id){c+=' fest s-'+L.split(' ').join(' s-');e.setAttribute('data-season',id);var s=d.createElement('script');s.src='/assets/seasonal.js?v=${seasonalHash}';d.head.appendChild(s)}e.className=c})(document)`;
}
