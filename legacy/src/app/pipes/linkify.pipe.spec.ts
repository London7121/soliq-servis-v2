import { TestBed } from '@angular/core/testing';
import { DomSanitizer } from '@angular/platform-browser';
import { LinkifyPipe } from './linkify.pipe';

describe('LinkifyPipe', () => {
  let pipe: LinkifyPipe;

  /** bypassSecurityTrustHtml qaytargan qiymatning ichidagi HTML */
  const html = (value: string | null | undefined): string => {
    const r = pipe.transform(value) as unknown;
    return typeof r === 'string' ? r : (r as { changingThisBreaksApplicationSecurity: string }).changingThisBreaksApplicationSecurity;
  };

  /** Brauzer aslida nima chizishini tekshirish uchun */
  const render = (value: string): HTMLElement => {
    const el = document.createElement('div');
    el.innerHTML = html(value);
    return el;
  };

  beforeEach(() => {
    TestBed.configureTestingModule({});
    pipe = new LinkifyPipe(TestBed.inject(DomSanitizer));
  });

  it('bo\'sh qiymat uchun bo\'sh qaytaradi', () => {
    expect(html('')).toBe('');
    expect(html(null)).toBe('');
    expect(html(undefined)).toBe('');
  });

  it('oddiy matnni o\'zgartirmaydi', () => {
    expect(html('Soliq-servis AJ yangiliklari')).toBe('Soliq-servis AJ yangiliklari');
  });

  it('http(s) havolani <a> ga aylantiradi', () => {
    const el = render('Batafsil: https://soliq-servis.uz/news ko\'ring');
    const a = el.querySelectorAll('a');
    expect(a.length).toBe(1);
    expect(a[0].getAttribute('href')).toBe('https://soliq-servis.uz/news');
    expect(a[0].textContent).toBe('https://soliq-servis.uz/news');
    expect(a[0].getAttribute('target')).toBe('_blank');
    expect(a[0].getAttribute('rel')).toBe('noopener noreferrer');
    expect(el.textContent).toBe('Batafsil: https://soliq-servis.uz/news ko\'ring');
  });

  it('www. havolaga https:// qo\'shadi', () => {
    const a = render('www.soliq.uz').querySelector('a')!;
    expect(a.getAttribute('href')).toBe('https://www.soliq.uz');
    expect(a.textContent).toBe('www.soliq.uz');
  });

  it('bir nechta havola va & belgisini to\'g\'ri beradi', () => {
    const el = render('a https://x.uz/?a=1&b=2 va www.y.uz');
    const a = el.querySelectorAll('a');
    expect(a.length).toBe(2);
    expect(a[0].getAttribute('href')).toBe('https://x.uz/?a=1&b=2');
  });

  it('matndagi HTML/skriptni bajarmaydi, matn sifatida ko\'rsatadi', () => {
    const payload = '<img src=x onerror="alert(1)"><script>alert(2)</script><b>qalin</b>';
    const el = render(payload);
    expect(el.querySelector('img')).toBeNull();
    expect(el.querySelector('script')).toBeNull();
    expect(el.querySelector('b')).toBeNull();
    expect(el.textContent).toBe(payload);
  });

  it('havola ichiga yashirilgan HTML atributdan chiqib keta olmaydi', () => {
    const el = render('https://x.uz/"><img src=x onerror=alert(1)>');
    expect(el.querySelector('img')).toBeNull();
    const a = el.querySelectorAll('a');
    expect(a.length).toBe(1);
    expect(a[0].getAttributeNames().sort()).toEqual(['class', 'href', 'rel', 'target']);
  });

  it('javascript: va boshqa sxemalarni havolaga aylantirmaydi', () => {
    const el = render('javascript:alert(1) data:text/html,<b>x</b>');
    expect(el.querySelector('a')).toBeNull();
    expect(el.querySelector('b')).toBeNull();
  });

  it('havola oxiridagi qavs va tinish belgilarini havolaga qo\'shmaydi', () => {
    const el = render('Farmon qabul qilindi.(https://t.me/huquqiyaxborot/19874). Batafsil: www.soliq.uz, ko\'ring!');
    const a = el.querySelectorAll('a');
    expect(a.length).toBe(2);
    expect(a[0].getAttribute('href')).toBe('https://t.me/huquqiyaxborot/19874');
    expect(a[1].getAttribute('href')).toBe('https://www.soliq.uz');
    expect(el.textContent).toBe('Farmon qabul qilindi.(https://t.me/huquqiyaxborot/19874). Batafsil: www.soliq.uz, ko\'ring!');
  });

  it('havola ichidagi juft qavslarni saqlaydi', () => {
    const a = render('https://uz.wikipedia.org/wiki/Soliq_(iqtisod)').querySelector('a')!;
    expect(a.getAttribute('href')).toBe('https://uz.wikipedia.org/wiki/Soliq_(iqtisod)');
  });

  it('query string ichidagi belgilarni buzmaydi', () => {
    const a = render('https://soliqservis.taplink.ws/?from=qr)').querySelector('a')!;
    expect(a.getAttribute('href')).toBe('https://soliqservis.taplink.ws/?from=qr');
  });
});
