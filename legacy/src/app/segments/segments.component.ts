import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TranslateModule } from '@ngx-translate/core';
import { BadgeModule } from 'primeng/badge';
// import { Button } from 'primeng/button';

@Component({
  selector: 'app-segments',
  standalone: true,
  imports: [CommonModule, TranslateModule, BadgeModule],
  templateUrl: './segments.component.html',
  styleUrl: './segments.component.css',
})
export class SegmentsComponent {
  @Input() isDark = false;

  activeSegment: number | null = null;
  activeSubmenu: number | null = null;

  segments = [
    /* ================= INDIVIDUALS ================= */
    {
      icon: 'assets/images/segment/image 4.png',
      title: 'NAV.INDIVIDUALS',
      links: [
        { text: 'HOME.DD.PERSONAL', action: 'services' },
        // { text: 'NAV.MOBILE-APP', action: 'market' },
      ],
      dropdown: [
        {
          icon: 'assets/icons/segment-icons/Soliqni_tolash.svg',
          text: 'Soliq majburiyatlari',
          url: 'https://esi.uz/oauth2/authorize',
          blank: true,
          children: [
            {
              text: 'Davlat xizmatchilarining aktivlarini deklaratsiyalash',
              url: 'https://my3.soliq.uz/with-sidebar/services',
            },
            {
              text: 'Jismoniy shaxslarning jami yillik daromadlari to‘g‘risida deklaratsiya',
              url: 'https://my3.soliq.uz/with-sidebar/services',
            },
            {
              text: 'Jismoniy shaxslarning soliqlarini to‘lash',
              url: 'https://my3.soliq.uz/with-sidebar/services',
            },
            {
              text: 'Jismoniy shaxslarga ortiqcha to‘langan soliq summalarini qaytarish',
              url: 'https://my3.soliq.uz/with-sidebar/services',
            },
            {
              text: 'Xususiy notariuslarning soliq hisobotlarini yuborish',
              url: 'https://my3.soliq.uz/with-sidebar/services',
            },
            {
              text: 'Jismoniy shaxs (JSh)larning soliq hisobotlarini yuborish',
              url: 'https://my3.soliq.uz/with-sidebar/services',
            },
            {
              text: 'Xususiy notariuslar soliqlarini to‘lash',
              url: 'https://my3.soliq.uz/with-sidebar/services',
            },
          ],
        },
        {
          icon: 'assets/icons/segment-icons/vr-kassa.svg',
          text: 'Soliq hisobi',
          url: 'https://vk.soliqservis.uz/',
          blank: true,
          children: [
            {
              text: 'Jismoniy shaxslarning komissionerlari ro‘yxatini shakllantirish',
              url: 'https://my3.soliq.uz/with-sidebar/services',
            },
            {
              text: 'Jismoniy shaxsning profilini ko‘rish',
              url: 'https://my3.soliq.uz/with-sidebar/services',
            },
          ],
        },
        {
          icon: 'assets/icons/EHF.svg',
          text: 'Elektron hujjat aylanishi',
          url: 'https://e-imzo.soliq.uz/',
          blank: true,
          children: [
            {
              text: 'Jismoniy shaxslar tomonidan normativ-huquqiy hujjatlarda ko‘zda tutilgan xabarnomalarni yuborish',
              url: 'https://my3.soliq.uz/with-sidebar/services',
            },
            {
              text: 'Jismoniy shaxslarning murojaatlarini yuborish',
              url: 'https://my3.soliq.uz/with-sidebar/services',
            },
            {
              text: 'Jismoniy shaxslarning rezidentlik sertifikati',
              url: 'https://my3.soliq.uz/with-sidebar/services',
            },
            {
              text: 'Jismoniy shaxslarning mol-mulkini baholash natijalarini taqdim etish',
              url: 'https://my3.soliq.uz/with-sidebar/services',
            },
            {
              text: 'Alohida soliq stavkasi qo‘llaniladigan ko‘chmas mulk obyektlari',
              url: 'https://my3.soliq.uz/with-sidebar/services',
            },
            {
              text: 'Jismoniy shaxslarning elektron xo‘jalik hujjatlarini rasmiylashtirish',
              url: 'https://my3.soliq.uz/with-sidebar/services',
            },
            {
              text: 'Jismoniy shaxslar tomonidan qabulga yozilish',
              url: 'https://my3.soliq.uz/with-sidebar/services',
            },
            {
              text: 'Jismoniy shaxslarning elektron hisobvaraq-fakturalari',
              url: 'https://my3.soliq.uz/with-sidebar/services',
            },
            {
              text: 'Chet el fuqarolarining maxsus soliq rejimiga o‘tish bo‘yicha arizalarini yuborish',
              url: 'https://my3.soliq.uz/with-sidebar/services',
            },
          ],
        },
        {
          icon: 'assets/icons/segment-icons/Shaxsiymalumotlar.svg',
          text: 'Shaxsiy ma’lumotlar',
          action: 'services',
          children: [
            {
              text: 'Fuqarolarning hisoblangan ish haqlari',
              url: 'https://my3.soliq.uz/with-sidebar/services',
            },
            {
              text: 'Jismoniy shaxslarning soliqqa tortiladigan obyektlari to‘g‘risida ma’lumot',
              url: 'https://my3.soliq.uz/with-sidebar/services',
            },
            {
              text: 'Xususiy notariuslarning soliqlari bo‘yicha solishtirma dalolatnomalari',
              url: 'https://my3.soliq.uz/with-sidebar/services',
            },
            {
              text: 'Jismoniy shaxslarning soliq qarzi mavjud yoki mavjud emasligi to‘g‘risida ma’lumotnoma',
              url: 'https://my3.soliq.uz/with-sidebar/services',
            },
            {
              text: 'Jismoniy shaxslarning soliqlari bo‘yicha solishtirma dalolatnomalari',
              url: 'https://my3.soliq.uz/with-sidebar/services',
            },
          ],
        },
        {
          icon: 'pi pi-sync',
          text: 'Qayta aloqa',
          action: 'services',
          children: [
            {
              text: 'Davlat soliq xizmati organlarida stajirovka o‘tash bo‘yicha tanlovida ishtirok etish',
              url: 'https://my3.soliq.uz/with-sidebar/services',
            },
          ],
        },
      ],
    },

    /* ================= LEGAL================= */
    {
      icon: 'assets/images/segment/image 3.png',
      title: 'NAV.LEGAL',
      links: [
        { text: 'HOME.DD.PERSONAL', action: 'services' },
        // { text: 'NAV.MOBILE-APP', action: 'market' },
      ],
      dropdown: [
        {
          icon: 'assets/icons/segment-icons/Soliqni_tolash.svg',
          text: 'HOME.DD.PAY_TAXES',
          url: 'https://esi.uz/oauth2/authorize',
          blank: true,
          children: [
            {
              text: 'Alohida soliq stavkasi qo‘llaniladigan ko‘chmas mulk obyektlari',
              url: 'https://my3.soliq.uz/with-sidebar/services',
            },
            {
              text: 'Yuridik shaxslarga xodimlar uchun to‘langan ijtimoiy soliq summasini qaytarish',
              url: 'https://my3.soliq.uz/with-sidebar/services',
            },
            {
              text: 'Soliq qarzlarini bo‘lib-bo‘lib to‘lash yoki kechiktirish',
              url: 'https://my3.soliq.uz/with-sidebar/services',
            },
            {
              text: 'Norezident daromadidan to‘lov manbaida ushlab qolingan foyda solig‘ini qaytarish',
              url: 'https://my3.soliq.uz/with-sidebar/services',
            },
            {
              text: 'Yuridik shaxslarga o‘rni qoplanishi lozim bo‘lgan QQS summasini qaytarish',
              url: 'https://my3.soliq.uz/with-sidebar/services',
            },
            {
              text: 'Yuridik shaxslarning soliqlarini to‘lash',
              url: 'https://my3.soliq.uz/with-sidebar/services',
            },
            {
              text: 'Aylanmadan olinadigan soliq to‘lovchi yuridik shaxslar uchun qat’iy belgilangan summadagi soliqni to‘lash',
              url: 'https://my3.soliq.uz/with-sidebar/services',
            },
            {
              text: 'Filial yoki alohida bo‘linmalar uchun soliqlar va yig‘imlarni to‘lash',
              url: 'https://my3.soliq.uz/with-sidebar/services',
            },
            {
              text: 'Yuridik shaxslarga ortiqcha to‘langan soliq summalarini qaytarish',
              url: 'https://my3.soliq.uz/with-sidebar/services',
            },
            {
              text: 'Yuridik shaxslarga jismoniy shaxslardan olinadigan daromad solig‘i summasini qaytarish',
              url: 'https://my3.soliq.uz/with-sidebar/services',
            },
            {
              text: 'Ishlar (xizmatlar) importi yuzasidan YuShlarning soliq hisobotlarini yuborish',
              url: 'https://my3.soliq.uz/with-sidebar/services',
            },
            {
              text: 'Yuridik shaxs (YuSh)larning soliq hisobotlarini yuborish',
              url: 'https://my3.soliq.uz/with-sidebar/services',
            },
            {
              text: 'YSH xodimlarni mol-mulk va yer solig‘ini to‘lash',
              url: 'https://my3.soliq.uz/with-sidebar/services',
            },
          ],
        },
        {
          icon: 'assets/icons/segment-icons/JShShIR.svg',
          text: 'Soliq hisobi',
          url: 'https://my3.soliq.uz/individual/cabinet/find-tin/home',
          blank: true,
          children: [
            {
              text: 'Yuridik shaxslarni QQS to‘lovchilari sifatida ro‘yxatga qo‘yish',
              url: 'https://my3.soliq.uz/with-sidebar/services',
            },
            {
              text: 'Shartnomalarni ro‘yxatdan o‘tkazish',
              url: 'https://my3.soliq.uz/with-sidebar/services',
            },
            {
              text: 'E-aktiv (E-ombor): yuridik shaxslar',
              url: 'https://my3.soliq.uz/with-sidebar/services',
            },
            {
              text: 'Yuridik shaxslarning komissionerlari ro‘yxatini shakllantirish',
              url: 'https://my3.soliq.uz/with-sidebar/services',
            },
            {
              text: 'Raqamli markirovkalangan mahsulotlar aylanmasi',
              url: 'https://my3.soliq.uz/with-sidebar/services',
            },
            {
              text: 'Yuridik shaxsning profilini ko‘rish va hisob ma’lumotlarini o‘zgartirish',
              url: 'https://my3.soliq.uz/with-sidebar/services',
            },
            {
              text: 'Filiallar ro‘yxatini va matritsali shtrix-kod ma’lumotnomalarini shakllantirish',
              url: 'https://my3.soliq.uz/with-sidebar/services',
            },
            {
              text: 'YuShlarning korporativ kartalar orqali amalga oshirilgan to‘lov cheklarini ro‘yxatga olish',
              url: 'https://my3.soliq.uz/with-sidebar/services',
            },
            {
              text: 'Ko‘chmas mulk obyektlari va yer uchastkalari',
              url: 'https://my3.soliq.uz/with-sidebar/services',
            },
          ],
        },
        {
          icon: 'assets/icons/EHF.svg',
          text: 'Elektron hujjat aylanishi',
          url: 'http://soliqservice.uz/services/residency-certificate',
          children: [
            {
              text: 'Yuridik shaxslarning elektron xo‘jalik hujjatlarini rasmiylashtirish',
              url: 'https://my3.soliq.uz/with-sidebar/services',
            },
            {
              text: 'Yuridik shaxslar tomonidan normativ-huquqiy hujjatlarda ko‘rsatilgan xabarnomalarni yuborish',
              url: 'https://my3.soliq.uz/with-sidebar/services',
            },
            {
              text: 'Yuridik shaxslar uchun QQS summasiga tuzatish kiritish',
              url: 'https://my3.soliq.uz/with-sidebar/services',
            },
            {
              text: 'Yuridik shaxslarning mol-mulkini baholash natijalarini taqdim etish',
              url: 'https://my3.soliq.uz/with-sidebar/services',
            },
            {
              text: 'Yuridik shaxslarning murojaatlarini yuborish',
              url: 'https://my3.soliq.uz/with-sidebar/services',
            },
            {
              text: 'Yuridik shaxslarning rezidentlik sertifikati',
              url: 'https://my3.soliq.uz/with-sidebar/services',
            },
            {
              text: 'Yuridik shaxslarning soliq imtiyozlaridan foydalanish bo‘yicha murojaat',
              url: 'https://my3.soliq.uz/with-sidebar/services',
            },
            {
              text: 'Aylanmadan olinadigan soliq hisobotlarga avtomatlashtirilgan o‘zgartirish kiritish bo‘yicha murojaatlar',
              url: 'https://my3.soliq.uz/with-sidebar/services',
            },
            {
              text: 'Auditorlik xulosalarini yuborish',
              url: 'https://my3.soliq.uz/with-sidebar/services',
            },
            {
              text: 'Paxta xom ashyosi va undan tayyorlangan barcha turdagi mahsulotlar qoldig‘i',
              url: 'https://my3.soliq.uz/with-sidebar/services',
            },
            {
              text: 'Yuridik shaxslar tomonidan qabulga yozilish',
              url: 'https://my3.soliq.uz/with-sidebar/services',
            },
            {
              text: 'Yuridik shaxslarning elektron hisobvaraqlar-fakturalari',
              url: 'https://my3.soliq.uz/with-sidebar/services',
            },
            {
              text: 'Yuridik shaxslarning elektron xarid qilish dalolatnomalari',
              url: 'https://my3.soliq.uz/with-sidebar/services',
            },
          ],
        },
        {
          icon: 'assets/icons/segment-icons/Shaxsiymalumotlar.svg',
          text: 'Shaxsiy ma’lumotlar',
          action: 'services',
          children: [
            {
              text: 'Norezidentga soliq to‘langanligi to‘g‘risidagi ma’lumotnoma berish',
              url: 'https://my3.soliq.uz/with-sidebar/services',
            },
            {
              text: 'Yuridik shaxslarning onlayn nazorat kassa texnikasi ma’lumotlari',
              url: 'https://my3.soliq.uz/with-sidebar/services',
            },
            {
              text: 'Yuridik shaxslarning soliqlari bo‘yicha solishtirma dalolatnomalari',
              url: 'https://my3.soliq.uz/with-sidebar/services',
            },
            {
              text: 'Ma’muriy jarima to‘g‘risidagi ma’lumot',
              url: 'https://my3.soliq.uz/with-sidebar/services',
            },
            {
              text: 'Bankdagi hisob raqam to‘g‘risida ma’lumot taqdim etish',
              url: 'https://my3.soliq.uz/with-sidebar/services',
            },
            {
              text: 'Yuridik shaxslarning soliq qarzi mavjud yoki mavjud emasligi to‘g‘risida ma’lumotnoma',
              url: 'https://my3.soliq.uz/with-sidebar/services',
            },
            {
              text: 'Elektron ishonchnomalarning ro‘yxati',
              url: 'https://my3.soliq.uz/with-sidebar/services',
            },
            {
              text: 'Yuridik shaxslarning bojxona yuk deklaratsiyalari',
              url: 'https://my3.soliq.uz/with-sidebar/services',
            },
          ],
        },
        {
          icon: 'pi pi-sync',
          text: 'Qayta aloqa',
          action: 'services',
          children: [
            {
              text: 'Yuridik shaxslarga o‘tgan davrlar uchun faktura yozish (tuzatish) imkonini yaratish',
              url: 'https://my3.soliq.uz/with-sidebar/services',
            },
          ],
        },
        {
          icon: 'assets/icons/segment-icons/Tavakalsizbiznes.svg',
          text: 'Tavakkalsiz biznes',
          action: 'services',
          children: [
            {
              text: 'Kameral soliq tekshiruvidan oldingi avtomatlashtirilgan tahlil',
              url: 'https://my3.soliq.uz/with-sidebar/services',
            },
            {
              text: 'Kontragent haqida ma’lumot',
              url: 'https://my3.soliq.uz/with-sidebar/services',
            },
            {
              text: 'Soliq organlarining Markaziy ma’lumotlar bazasidan foydalanishga ruxsat berish',
              url: 'https://my3.soliq.uz/with-sidebar/services',
            },
            {
              text: 'Yuridik shaxsning maishiy chiqindilarni to‘plash va olib chiqib ketish bo‘yicha ommaviy ofertasi',
              url: 'https://my3.soliq.uz/with-sidebar/services',
            },
          ],
        },
      ],
    },

    /* ================= ENTREPRENEURS ================= */
    {
      icon: 'assets/images/segment/image 2.png',
      title: 'NAV.ENTREPRENEURS',
      links: [
        { text: 'HOME.DD.PERSONAL', action: 'services' },
      ],
      dropdown: [
        {
          icon: 'assets/icons/segment-icons/Soliqni_tolash.svg',
          text: 'Soliq majburiyatlari',
          url: 'https://esi.uz/oauth2/authorize',
          blank: true,
          children: [
            {
              text: "Aylanmadan olinadigan soliq to‘lovchi YTTlar uchun qat’iy belgilangan summadagi soliq rejimiga o'tish",
              url: 'https://my3.soliq.uz/with-sidebar/services',
            },
            {
              text: 'Yakka tartibdagi tadbirkorlarga ortiqcha to‘langan soliq summalarini qaytarish',
              url: 'https://my3.soliq.uz/with-sidebar/services',
            },
            {
              text: 'YaTTlarga xodimlar uchun to‘langan ijtimoiy soliq summasini qaytarish',
              url: 'https://my3.soliq.uz/with-sidebar/services',
            },
            {
              text: 'Yakka tartibdagi tadbirkor (YaTT)larning soliq hisobotlarini yuborish',
              url: 'https://my3.soliq.uz/with-sidebar/services',
            },
            {
              text: 'Yollanma xodimlarning soliqlarini to‘lash',
              url: 'https://my3.soliq.uz/with-sidebar/services',
            },
            {
              text: 'YTTlarga o‘rni qoplanishi lozim bo‘lgan QQS summasini qaytarish',
              url: 'https://my3.soliq.uz/with-sidebar/services',
            },
            {
              text: 'Yakka tartibdagi tadbirkorlarning soliqlarini to‘lash',
              url: 'https://my3.soliq.uz/with-sidebar/services',
            },
          ],
        },
        {
          icon: 'assets/icons/segment-icons/JShShIR.svg',
          text: 'Soliq hisobi',
          url: 'https://my3.soliq.uz/individual/cabinet/find-tin/home',
          blank: true,
          children: [
            {
              text: 'YTTlarni QQS to‘lovchilari sifatida ro‘yxatga qo‘yish',
              url: 'https://my3.soliq.uz/with-sidebar/services',
            },
            {
              text: 'Yakka tartibdagi tadbirkorlarning yollanma xodimlarini ro‘yxatdan o‘tkazish',
              url: 'https://my3.soliq.uz/with-sidebar/services',
            },
            {
              text: 'E-aktiv (E-ombor): yakka tartibdagi tadbirkorlar',
              url: 'https://my3.soliq.uz/with-sidebar/services',
            },
            {
              text: 'Yakka tartibdagi tadbirkorlarning komissionerlari ro‘yxatini shakllantirish',
              url: 'https://my3.soliq.uz/with-sidebar/services',
            },
            {
              text: 'Yakka tartibdagi tadbirkorning profilini ko‘rish',
              url: 'https://my3.soliq.uz/with-sidebar/services',
            },
            {
              text: 'YaTTlarning korporativ kartalar orqali amalga oshirilgan to‘lov cheklarини ro‘yxatga olish',
              url: 'https://my3.soliq.uz/with-sidebar/services',
            },
            {
              text: 'Elektron hujjat aylanishi',
              url: 'https://my3.soliq.uz/with-sidebar/services',
            },
          ],
        },
        {
          icon: 'assets/icons/EHF.svg',
          text: 'Elektron hujjat aylanishi',
          url: 'http://soliqservice.uz/services/residency-certificate',
          children: [
            {
              text: 'YTTlarning elektron xo‘jalik hujjatlarini rasmiylashtirish',
              url: 'https://my3.soliq.uz/with-sidebar/services',
            },
            {
              text: 'YTT tomonidan normativ-huquqiy hujjatlarda ko‘zda tutilgan xabarnomalarni yuborish',
              url: 'https://my3.soliq.uz/with-sidebar/services',
            },
            {
              text: 'Yakka tartibdagi tadbirkorlarning murojaatlarini yuborish',
              url: 'https://my3.soliq.uz/with-sidebar/services',
            },
            {
              text: 'YTTlar uchun QQS summasiga tuzatish kiritish',
              url: 'https://my3.soliq.uz/with-sidebar/services',
            },
            {
              text: 'YTTlarning soliq imtiyozlaridan foydalanish bo‘yicha murojaat',
              url: 'https://my3.soliq.uz/with-sidebar/services',
            },
            {
              text: "Aylanmadan olinadigan soliq hisobotlarga avtomatlashtirilgan o'zgartirish kiritish bo'yicha murojaatlar",
              url: 'https://my3.soliq.uz/with-sidebar/services',
            },
            {
              text: 'Yakka tartibdagi tadbirkorlarning elektron hisobvaraqlar-fakturalari',
              url: 'https://my3.soliq.uz/with-sidebar/services',
            },
            {
              text: 'Yakka tartibdagi tadbirkorlar tomonidan qabulga yozilish',
              url: 'https://my3.soliq.uz/with-sidebar/services',
            },
            {
              text: 'Yakka tartibdagi tadbirkorlarning elektron xarid qilish dalolatnomalari',
              url: 'https://my3.soliq.uz/with-sidebar/services',
            },
          ],
        },
        {
          icon: 'assets/icons/segment-icons/Shaxsiymalumotlar.svg',
          text: 'Shaxsiy ma’lumotlar',
          action: 'services',
          children: [
            {
              text: "Yakka tartibdagi tadbirkorlarning onlayn nazorat kassa texnikasi ma'lumotlari",
              url: 'https://my3.soliq.uz/with-sidebar/services',
            },
            {
              text: 'Yakka tartibdagi tadbirkorlarning soliqlari bo‘yicha solishtirma dalolatnomalari',
              url: 'https://my3.soliq.uz/with-sidebar/services',
            },
            {
              text: "Yakka tartibdagi tadbirkorlarning soliq qarzi mavjud yoki mavjud emasligi to‘g‘risida ma'lumot",
              url: 'https://my3.soliq.uz/with-sidebar/services',
            },
            {
              text: 'Yakka tartibdagi tadbirkor tomonidan to‘langan ijtimoiy soliq haqida ma’lumotnoma',
              url: 'https://my3.soliq.uz/with-sidebar/services',
            },
          ],
        },
        {
          icon: 'pi pi-sync',
          text: 'Qayta aloqa',
          action: 'services',
          children: [
            {
              text: 'YaTTlarga o‘tgan davrlar uchun faktura yozish (tuzatish) imkonini yaratish',
              url: 'https://my3.soliq.uz/with-sidebar/services',
            },
          ],
        },
        {
          icon: 'assets/icons/segment-icons/Tavakalsizbiznes.svg',
          text: 'Tavakkalsiz biznes',
          action: 'services',
          children: [
            {
              text: 'Yakka tartibdagi tadbirkorning maishiy chiqindilarni to‘plash va olib chiqib ketish bo‘yicha ommaviy ofertasi',
              url: 'https://my3.soliq.uz/with-sidebar/services',
            },
          ],
        },
      ],
    },
  ];

  activeSubmenus: { [segmentIndex: number]: number | null } = {};

  toggleSegment(si: number) {
    this.activeSegment = this.activeSegment === si ? null : si;
    this.activeSubmenus = {};
  }

  toggleSubmenu(si: number, di: number, event?: Event) {
    event?.stopPropagation();
    this.activeSubmenus[si] = this.activeSubmenus[si] === di ? null : di;
    // this.activeSubmenus[si] = this.activeSubmenus[si] === di ? null : di;
  }

  isImageIcon(icon: string): boolean {
    if (!icon) return false;

    return (
      icon.startsWith('http') ||
      icon.startsWith('/') ||
      icon.endsWith('.png') ||
      icon.endsWith('.jpg') ||
      icon.endsWith('.jpeg') ||
      icon.endsWith('.svg') ||
      icon.endsWith('.webp')
    );
  }

  onSubmenuClick(c: any, d: any) {
    if (!c?.url) return;

    if (d.blank) {
      window.open(c.url, '_blank', 'noopener,noreferrer');
    } else {
      window.location.href = c.url;
    }
  }
}
