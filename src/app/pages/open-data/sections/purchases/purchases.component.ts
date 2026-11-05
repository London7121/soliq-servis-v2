import { Component } from '@angular/core';
import { TranslateModule } from '@ngx-translate/core';
import { TableModule } from 'primeng/table';

interface Purchase {
  id: number;
  productName: string;
  description: string;
  quantity: number;
}

@Component({
  selector: 'app-purchases',
  imports: [TableModule, TranslateModule],
  templateUrl: './purchases.component.html',
  styleUrl: './purchases.component.css',
})
export class PurchasesComponent {
  purchases: Purchase[] = [];
  loading = false;

  ngOnInit(): void {
    this.loadPurchases();
  }

  loadPurchases(): void {
    this.loading = true;
    // TODO: backend API bilan almashtiring
    this.purchases = [
      {
        id: 1,
        productName: 'HP Pavilion monoblok',
        description:
          'Monoblok HP Pavilion 32-b1001ci (7Y033EA) Ekran 27" IPS (3840 x 2160) / Protsessor Intel® Core™ i7-13700T (30 Mb kesh-xotira, 4,90 GGts gacha) / RAM 16 GB DDR4',
        quantity: 2,
      },
      {
        id: 2,
        productName: 'Telefon apparati Zycoo',
        description:
          "IP telefon, HD formatdagi tiniq va baland ovoz, Chaqiruvni ushlab turish, boshqaga yo'naltirish, ovozni o'chirish va kutish, Ko'p tomonlama (masalan, 3 tomonlama) ovozli konferensiya, Katta hajmli telefon kitobchasi va qo'ng'iroqlar tarixi (kiruvchi, chiquvchi, javobsiz).",
        quantity: 10,
      },
      {
        id: 3,
        productName: 'RJ-45 konnektori (Cat6)',
        description:
          "RJ-45 konnektori (Cat 6) — Cat6 turidagi UTP/STP twisted pair tarmoq kabellarini Ethernet va LAN tarmoq qurilmalariga ulash uchun mo'ljallangan 8P8C standartidagi konnektor. Konnektor T568A/T568B ulanish standartlariga mos bo'lib, kompyuter, switch, router, patch panel va boshqa Ethernet qurilmalari bilan ishlashga mo'ljallangan. Metall kontaktlarga ega bo'lib, tarmoq kabelining ishonchli va barqaror ulanishini ta'minlaydi.",
        quantity: 50,
      },
      {
        id: 4,
        productName: 'UTP Patch Cord (1,5 metr)',
        description:
          "UTP Patch Cord (Cat5e) — kompyuter, switch, router, patch panel va boshqa Ethernet qurilmalarini tarmoqqa ulash uchun mo'ljallangan tayyor tarmoq kabeli. Kabel UTP turida, Cat5e kategoriyali, 2 juftlik va 24 AWG o'tkazgichga ega bo'lib, RJ-45 konnektorlari bilan jihozlangan. Uzunligi 1,5 m. Ethernet/LAN tarmoqlarida ishonchli va barqaror ma'lumot uzatishni ta'minlash uchun qo'llaniladi.",
        quantity: 10,
      },
      {
        id: 5,
        productName: 'UTP Patch Cord (3 metr)',
        description:
          "UTP Patch Cord (Cat5e) — kompyuter, switch, router, patch panel va boshqa Ethernet qurilmalarini tarmoqqa ulash uchun mo'ljallangan tayyor tarmoq kabeli. Kabel UTP turida, Cat5e kategoriyali, 2 juftlik va 24 AWG o'tkazgichga ega bo'lib, RJ-45 konnektorlari bilan jihozlangan. Uzunligi 3 m. Ethernet/LAN tarmoqlarida ishonchli va barqaror ma'lumot uzatishni ta'minlash uchun qo'llaniladi.",
        quantity: 10,
      },
      {
        id: 6,
        productName: 'UTP Patch Cord (5 metr)',
        description:
          "UTP Patch Cord (Cat5e) — kompyuter, switch, router, patch panel va boshqa Ethernet qurilmalarini tarmoqqa ulash uchun mo'ljallangan tayyor tarmoq kabeli. Kabel UTP turida, Cat5e kategoriyali, 2 juftlik va 24 AWG o'tkazgichga ega bo'lib, RJ-45 konnektorlari bilan jihozlangan. Uzunligi 5 m. Ethernet/LAN tarmoqlarida ishonchli va barqaror ma'lumot uzatishni ta'minlash uchun qo'llaniladi.",
        quantity: 10,
      },
      {
        id: 7,
        productName: 'WiFi router',
        description:
          "Ikki diapazonli Wi-Fi 5 router, 2,4 GGts va 5 GGts chastotalarda ishlaydi, simsiz ma'lumot uzatish tezligi 1200 Mbit/s gacha. 1 ta Gigabit WAN va 4 ta Gigabit LAN portlari, 4 ta tashqi antenna hamda MU-MIMO, Beamforming texnologiyalari bilan jihozlangan. Router va Access Point rejimlarini qo'llab-quvvatlaydi, WPA/WPA2/WPA3 himoyasi, IPv6, IPTV, mehmonlar tarmog'i, QoS va ota-ona nazorati funksiyalariga ega.",
        quantity: 130,
      },
      {
        id: 8,
        productName: 'Batareyka (kichik)',
        description:
          "Batareyka (AA/AAA) — 1,5 V nominal kuchlanishga ega bo'lib, pultlar, kompyuter sichqonchasi, soatlar va boshqa mos qurilmalarda foydalanish uchun mo'ljallangan. Uzoq muddat ishlash imkoniyatiga ega, oqib ketishdan himoyalangan va ishonchli quvvat manbai hisoblanadi.",
        quantity: 70,
      },
      {
        id: 9,
        productName: 'Batareyka (kattasi)',
        description:
          "Batareyka (AA/AAA) — 1,5 V nominal kuchlanishga ega bo'lib, pultlar, kompyuter sichqonchasi, soatlar va boshqa mos qurilmalarda foydalanish uchun mo'ljallangan.",
        quantity: 30,
      },
      {
        id: 10,
        productName: 'Bodi kamera',
        description:
          "Bodi-kamera — xizmat faoliyati jarayonini video va audio shaklda qayd etish uchun mo'ljallangan ixcham raqamli qurilma. Full HD 1920×1080 videoyozuv, 2560×1440 foto. Ichki 2 GB xotira va 256 GB gacha MicroSD kartani qo'llab-quvvatlaydi, USB 2.0 interfeysiga ega.",
        quantity: 12,
      },
      {
        id: 11,
        productName: 'Bref osvejitel (sharik)',
        description:
          "Hojatxona uchun havo va noxush hidlarni neytrallovchi sharik — hojatxona xonalaridagi noxush hidlarni kamaytirish va havoga yoqimli hid berish uchun mo'ljallangan sanitar-gigienik vosita.",
        quantity: 10,
      },
      {
        id: 12,
        productName: 'Domestos',
        description:
          "DOMESTOS «Ignabargli salqinlik» 1250 ml — uy tozaligi uchun universal vosita. Kir, yog' va bakteriyalarni samarali tozalaydi, yuzalarni toza va gigienik saqlaydi. Yoqimli ignabargli hidga ega. Oshxona, hammom va boshqa yuzalarni muntazam tozalash uchun mo'ljallangan.",
        quantity: 10,
      },
      {
        id: 13,
        productName: 'Kartrij RTC 206 A (Canon)',
        description:
          "Printer kartriji — Canon brendidagi lazerli printer va ko'p funksiyali qurilmalarda foydalanish uchun mo'ljallangan toner kartriji. Mahsulot RTC 206 A modeliga mos bo'lib, tegishli qurilmalarda sifatli, aniq va barqaror bosma natijasini ta'minlaydi.",
        quantity: 2,
      },
      {
        id: 14,
        productName: 'Kartrij RTC 207 A (Canon)',
        description:
          "Printer kartriji — Canon brendidagi lazerli printerlar va ko'p funksiyali qurilmalarda foydalanish uchun mo'ljallangan toner kartriji. Mahsulot RTC 207 A modeliga mos bo'lib, qurilmalarda sifatli, aniq va barqaror bosma natijasini ta'minlaydi.",
        quantity: 2,
      },
      {
        id: 15,
        productName: 'Kartrij Tuba C-EVX-49 Y, M, S, B',
        description:
          "Printer kartriji — rangli va oq-qora hujjatlarni sifatli bosib chiqarish uchun mo'ljallangan tonerli kartrijlar to'plami. Mahsulot TubaS-EVX-49 modeliga mos bo'lib, Yellow (Y), Magenta (M), Cyan (C) va Black (B) ranglaridan iborat 4 ta kartrijdan tashkil topadi.",
        quantity: 1,
      },
      {
        id: 16,
        productName: 'Konditsioner',
        description:
          "ARTEL konditsioneri — zamonaviy invertorli iqlim tizimi bo'lib, xonada samarali sovitish va isitishni ta'minlaydi. AI intellektual boshqaruvi, aniq harorat nazorati, o'z-o'zini tozalash, antikorroziya himoyasi va energiyani tejash funksiyalariga ega. Tizim past kuchlanishda ham barqaror ishlaydi, havoni bir tekis taqsimlaydi va shovqinsiz ishlashni ta'minlaydi.",
        quantity: 155,
      },
      {
        id: 17,
        productName: 'Kreslo rahbarlar uchun',
        description:
          "Ofis kreslosi «Elegant» — qulay va funksional ish joyi uchun mo'ljallangan. Maksimal yuklama — 130 kg. Kreslo mustahkam po'lat krestovina, shovqinsiz g'ildiraklar va yeyilishga chidamli ekokoja bilan jihozlangan. Balandligi sozlanadi, orqa qismi 90–135° oralig'ida egilishi mumkin.",
        quantity: 155,
      },
      {
        id: 18,
        productName: 'Maxsus soat',
        description:
          "Maxsus qo'l soati sifati a'lo ichida Soliq Qo'mitasining logosi aks etgan",
        quantity: 80,
      },
      {
        id: 19,
        productName: 'Multivarka',
        description:
          "Multivarka — Artel MC-105. 5 litr sig'imga va 700 Vt quvvatga ega zamonaviy multivarka. Elektron boshqaruv, displey, avtomatik dasturlar, taymer va haroratni saqlash funksiyalari bilan jihozlangan.",
        quantity: 24,
      },
      {
        id: 20,
        productName: 'Organayzer',
        description:
          "Yog'och yoki MDF materialidan tayyorlangan, 4–6 ta bo'limli stol usti organayzeri. Ruchka, qalam, marker va boshqa kantselyariya buyumlarini tartibli saqlash uchun mo'ljallangan. O'lchami — 20 × 10 × 10 sm, rangi — och jigarrang.",
        quantity: 40,
      },
      {
        id: 21,
        productName: 'Rahbar stoli uchun nabor',
        description:
          "Rahbar stoli uchun ish yuritish to'plami — ish stolida kantselyariya buyumlari va hujjatlarni tartibli saqlash uchun mo'ljallangan stol usti aksessuarlari to'plami. Yog'och yoki MDF materialidan tayyorlangan, zamonaviy, ixcham va rasmiy uslubdagi, to'q jigarrang mahsulot. To'plam tarkibida ruchka, qalam, vizitka qutisi va hujjatlar uchun idish kabi zarur aksessuarlar mavjud.",
        quantity: 1,
      },
      {
        id: 22,
        productName: 'Ruchka',
        description:
          "Sharikli ruchka Linc Maxo — 0,7 mm yozuv uchiga ega, ko'k rangli siyoh bilan yoziladigan. Qulay ergonomik korpusi va shaffof dizayni yozuv jarayonida qulaylik yaratadi. Kundalik ish, o'qish va ofis faoliyati uchun mos.",
        quantity: 150,
      },
      {
        id: 23,
        productName: 'Stol rahbarlar uchun',
        description:
          "Loft uslubidagi stol — zamonaviy dizayn va funksionallikni uyg'unlashtirgan universal mebel. Mustahkam metall karkas va yog'och yuzadan tayyorlangan. Ishlash, o'qish yoki oshxona uchun foydalanish mumkin. Uzunligi — 150 sm, kengligi — 105 sm, balandligi — 75 sm. Ixcham o'lchami va minimalistik dizayni tufayli turli interyerlarga mos keladi.",
        quantity: 150,
      },
      {
        id: 24,
        productName: 'Stol xodimlar uchun',
        description:
          "Loft uslubidagi stol — zamonaviy dizayn va funksionallikni uyg'unlashtirgan universal mebel. Mustahkam metall karkas va yog'och yuzadan tayyorlangan. Ishlash, o'qish yoki oshxona uchun foydalanish mumkin.",
        quantity: 810,
      },
      {
        id: 25,
        productName: 'Stul xodimlar uchun',
        description:
          "Ergonomik kompyuter kreslosi — ish, o'qish va kundalik foydalanish uchun mo'ljallangan qulay kreslo. Mustahkam konstruksiyasi 150 kg gacha yuklamani ko'taradi. Havo o'tkazuvchi to'rli orqa qismi, S-simon anatomik shakl va belni qo'llab-quvvatlovchi qismi uzoq vaqt o'tirishda qulaylik yaratadi.",
        quantity: 1010,
      },
      {
        id: 26,
        productName: 'Suyuq sovun',
        description:
          "Uzunligi — 150 sm, kengligi — 105 sm, balandligi — 75 sm. Ixcham o'lchami va minimalistik dizayni tufayli turli interyerlarga mos keladi.",
        quantity: 20,
      },
      {
        id: 27,
        productName: 'TV',
        description:
          "Televizor — Artel A43KF5500. 43 dyuymli LED Full HD Smart TV. Wi-Fi, Bluetooth, HDMI, USB va DVB-T2/DVB-S2/DVB-C standartlarini qo'llab-quvvatlaydi. Ovoz quvvati — 20 Vt.",
        quantity: 9,
      },
      {
        id: 28,
        productName: 'TP-Link Smart Svich',
        description:
          'TP-Link T3700G-28TQ — 3-darajali, 28 portli gigabitli Smart stekirlash kommutatori. Qurilma 24 ta RJ45 10/100/1000 Mbit/s port, 4 ta kombinatsiyalangan gigabit SFP slot va 10 Gbit/s gacha SFP+ slotlar bilan jihozlangan.',
        quantity: 1,
      },
      {
        id: 29,
        productName: 'Fayl (listavoy)',
        description:
          "A4 hujjat papkasi — hujjatlarni saqlash va tartibga solish uchun mo'ljallangan shaffof, ko'p martalik foydalanishga yaroqli papka. Polipropilen (PP) materialidan tayyorlangan, qalinligi 40–50 mikron, sig'imi 20–30 varaqgacha.",
        quantity: 10,
      },
      {
        id: 30,
        productName: "Etajerka qog'ozlar uchun",
        description:
          "Qog'ozlar uchun javon — ofis hujjatlari va qog'ozlarini tartibli saqlash uchun mo'ljallangan, kamida 3 qavatli javon. Mustahkam, barqaror va foydalanishga qulay bo'lib, plastmassa yoki yog'ochdan tayyorlangan. Ofis interyeriga mos neytral rangda, silliq va oson tozalanadigan yuzaga ega.",
        quantity: 50,
      },
    ];
    this.loading = false;
  }
}
