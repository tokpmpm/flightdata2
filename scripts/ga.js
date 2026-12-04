// Shared GA4 snippet for pages that are not built from template.html
// (monthly reports, /insights/ index, holiday previews, hand-written feature pages).
const GA_ID = 'G-ZS0NCFZ2K3';

const GA_SNIPPET = '<!-- Google Analytics 4 -->\n'
  + '<script async src="https://www.googletagmanager.com/gtag/js?id=' + GA_ID + '"></script>\n'
  + '<script>window.dataLayer = window.dataLayer || []; function gtag(){dataLayer.push(arguments);} gtag(\'js\', new Date()); gtag(\'config\', \'' + GA_ID + '\');</script>';

// Idempotent: insert the snippet before </head> unless the page already loads this GA ID.
function ensureGa(html) {
  if (html.includes(GA_ID)) return html;
  const i = html.search(/<\/head>/i);
  if (i === -1) return html;
  return html.slice(0, i) + GA_SNIPPET + '\n' + html.slice(i);
}

// Owner opt-out: open any page once with ?notrack=1 to stop this browser from sending GA data
// (stored in localStorage, survives IP changes); ?notrack=0 turns tracking back on.
// Uses GA's official per-property disable flag, so it must run before the gtag.js snippet.
const OPTOUT_MARKER = 'fd2-ga-optout';
const OPTOUT_SNIPPET = '<script id="' + OPTOUT_MARKER + '">(function(){try{var k=\'fd2_notrack\',q=new URLSearchParams(location.search).get(\'notrack\');'
  + 'if(q===\'1\')localStorage.setItem(k,\'1\');else if(q===\'0\')localStorage.removeItem(k);'
  + 'if(localStorage.getItem(k)===\'1\')window[\'ga-disable-' + GA_ID + '\']=true;}catch(e){}})();</script>';

// Idempotent: put the opt-out script right before the first gtag.js loader on the page.
function ensureGaOptOut(html) {
  if (html.includes(OPTOUT_MARKER)) return html;
  const i = html.indexOf('<script async src="https://www.googletagmanager.com/gtag/js?id=' + GA_ID);
  if (i === -1) return html;
  return html.slice(0, i) + OPTOUT_SNIPPET + '\n' + html.slice(i);
}

module.exports = { GA_ID, GA_SNIPPET, ensureGa, OPTOUT_SNIPPET, ensureGaOptOut };
