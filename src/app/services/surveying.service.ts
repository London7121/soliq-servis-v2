import { Injectable } from '@angular/core';

export interface ServiceCard {
  id: number;
  price: number;
  title: string;
  description: string;
  icon: string;
}

@Injectable({ providedIn: 'root' })
export class SurveyingService {
  readonly serviceCards: ServiceCard[] = [
    {
      id: 1,
      price: 1000000,
      title: "Kon ishlari hajmini marksheyderlik o'lchovini amalga oshirib, o'lchov dalolatnomasi rasmiylashtirish",
      description: "Kon hajmlarini aniq o'lchab, natijalarni rasmiy hujjatlashtirish",
      icon: 'pi pi-compass',
    },
    {
      id: 2,
      price: 2000000,
      title: 'Ishlab chiqarishda marksheyderlik loyihalarni tayyorlash',
      description: 'Ishlab chiqarish jarayonlari uchun geodezik va marksheyderlik loyihalarini ishlab chiqish',
      icon: 'pi pi-file-edit',
    },
    {
      id: 3,
      price: 2000000,
      title: "O'lchov ishlari uchun geodezik punktlar tarmog'ini yaratish",
      description: "O'lchov ishlarini aniq bajarish uchun tayanch nuqtalar tizimini tashkil etish",
      icon: 'pi pi-sitemap',
    },
    {
      id: 4,
      price: 2000000,
      title: "Kon ishlari hisobi uchun oylik marksheyderlik o'lchovi",
      description: 'Kon ishlarining oylik hajmi va holatini hisoblash',
      icon: 'pi pi-calendar',
    },
    {
      id: 5,
      price: 2000000,
      title: 'Kon ajratmasining chegara nuqtalarini belgilab berish',
      description: "Ajratilgan hududlarning aniq chegaralarini joyida ko'rsatib berish",
      icon: 'pi pi-map-marker',
    },
    {
      id: 6,
      price: 2000000,
      title: "Topografik o'lchash ishlari",
      description: "Hududning relefi va obyektlarini aniq o'lchab xaritalash",
      icon: 'pi pi-directions',
    },
    {
      id: 7,
      price: 2000000,
      title: "Kar'erlar, chiqindi uyumlari va omborlar xaritasini yaratish",
      description: 'Ishlab chiqarish hududlari va infratuzilma obyektlari xaritalarini tuzish',
      icon: 'pi pi-map',
    },
    {
      id: 8,
      price: 2000000,
      title: 'Kon ishlarining parametrlarini aniqlash va loyiha asosida nazorat qilish',
      description: "Kon ishlarining asosiy ko'rsatkichlarini o'lchash va loyiha bo'yicha nazorat qilish",
      icon: 'pi pi-sliders-h',
    },
    {
      id: 9,
      price: 2000000,
      title: 'Kon ajratmalarining holatini kuzatish va ularning chegaralarini nazorat qilish',
      description: "Kon hududidagi o'zgarishlarni kuzatib borish va xavfsizlikni ta'minlash",
      icon: 'pi pi-eye',
    },
    {
      id: 10,
      price: 2000000,
      title: 'Kon qazib olish hajmini hisoblash va hisobot yuritish',
      description: 'Qazib olingan foydali qazilmalar hajmini aniqlash va hisobini yuritish',
      icon: 'pi pi-chart-bar',
    },
    {
      id: 11,
      price: 2000000,
      title: 'Konchilik grafik hujjatlarini tayyorlash',
      description: 'Chizmalar, planlar va texnik hujjatlarni professional tayyorlash',
      icon: 'pi pi-pencil',
    },
    {
      id: 12,
      price: 2000000,
      title: "Statistik hisobot shakllarini to'ldirish va yuritish",
      description: "Ish jarayonlari bo'yicha hisobotlarni tuzish va tahlil qilish",
      icon: 'pi pi-building-columns',
    },
  ];

  getById(id: number): ServiceCard | undefined {
    return this.serviceCards.find((s) => s.id === id);
  }
}
