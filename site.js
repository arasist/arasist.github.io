{
  // İletişim adresi yazılınca sayfanın altında görünür. Örnek: 'arasist@ornek.com'
  const ILETISIM = 'm.talha.gullu42@gmail.com';
  const i = document.getElementById('iletisim');
  if (ILETISIM) { i.href = 'mailto:' + ILETISIM; i.textContent = ILETISIM; i.hidden = false }

  // Giriş örneği: Kevser sûresi, 1. âyet. Açıklamalar uygulamadaki tahlilden alındı.
  const A = [
    ['إِنَّا', 'şüphesiz biz', 'إِنَّ harfi ile نَا zamirinin birleşmesidir. نَا, onun ismi olarak mahallen mansûbdur.'],
    ['أَعْطَيْنَاكَ', 'sana verdik', 'İf‘âl babından mâlûm mâzî, mütekellim maa’l-gayr. Kökü ع ط و, vezni أَفْعَلَ. İki mef‘ûl alır.'],
    ['الْكَوْثَرَ', 'Kevser’i', 'İsim, müfred müzekker, ال ile marife. Kökü ك ث ر, vezni فَوْعَل.']];
  const k = document.querySelector('.ayet'), p = document.querySelector('.acik');
  const sec = n => { [...k.children].forEach((b, i) => b.setAttribute('aria-pressed', i === n)); p.textContent = A[n][2] };
  A.forEach(([a, t], n) => { const b = document.createElement('button'), s = document.createElement('span'), x = document.createElement('small'); b.type = 'button'; s.lang = 'ar'; s.textContent = a; x.textContent = t; b.append(s, x); b.onclick = () => sec(n); k.append(b) });
  sec(1);
}
