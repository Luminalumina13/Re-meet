/**
 * New Year decorations (garland under the header, snow in the home hero, a snowflake in the logo).
 * They are on from 8 December to 14 January in the visitor's local time, unless the visitor
 * turned them off (localStorage "festive" = "off"). `?festive=on|off` in a link saves the choice,
 * which also lets you preview the decorations outside the season.
 */
export const FESTIVE_KEY = "festive";
export const FESTIVE_FROM = { month: 12, day: 8 };
export const FESTIVE_TO = { month: 1, day: 14 };

/** Whether a date falls in the New Year season (local time). */
export function isNewYearSeason(d: Date): boolean {
  const m = d.getMonth() + 1;
  const day = d.getDate();
  return (m === FESTIVE_FROM.month && day >= FESTIVE_FROM.day) || (m === FESTIVE_TO.month && day <= FESTIVE_TO.day);
}

/** Decorations are on in season unless turned off; "on" saved by a preview link turns them on any time. */
export function festiveOn(d: Date, saved: string | null): boolean {
  if (saved === "off") return false;
  if (saved === "on") return true;
  return isNewYearSeason(d);
}

/** Runs before paint (like the theme script) so the season colours never flash. */
export const festiveScript = `(function(){try{var k=${JSON.stringify(FESTIVE_KEY)},q=new URLSearchParams(location.search).get(k);if(q==='on'||q==='off')localStorage.setItem(k,q);var s=localStorage.getItem(k),d=new Date(),m=d.getMonth()+1,n=d.getDate();var season=(m===${FESTIVE_FROM.month}&&n>=${FESTIVE_FROM.day})||(m===${FESTIVE_TO.month}&&n<=${FESTIVE_TO.day});if(s==='on'||(s!=='off'&&season))document.documentElement.setAttribute('data-festive','ny')}catch(e){}})();`;
