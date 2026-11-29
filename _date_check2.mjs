const MIN = 140, MAX = 155;
const NOBRAND = 'We are a Canadian software development company building web, mobile and AI products for businesses in Edmonton, Calgary, Toronto and Vancouver.';
function twb(t) {
  const i = t.lastIndexOf(' ', MAX);
  const c = i >= MIN ? t.slice(0, i) : t.slice(0, MAX);
  return c.replace(/[.,;:!?\-–—]+$/, '').trim();
}
function sd(t) {
  t = t.trim();
  if (t.length > MAX) {
    const c = twb(t);
    if (c.length >= MIN) return c;
    return t.slice(0, MAX).replace(/[.,;:!?\-–—]+$/, '').trim();
  }
  if (t.length >= MIN) return t;
  const ctx = /mapletech/i.test(t) ? NOBRAND : 'X';
  const e = (t + ' ' + ctx).trim();
  if (e.length <= MAX) return e;
  const c = twb(e);
  if (c.length >= MIN) return c;
  return e.slice(0, MAX).replace(/[.,;:!?\-–—]+$/, '').trim();
}
const r = sd('2026-09-08');
console.log('len', r.length);
console.log(r);
