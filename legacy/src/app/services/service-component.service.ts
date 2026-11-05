import { Component, Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})

export class ServicesComponentService {

  private services = [
    {
      title: 'HOME.PROD.HELP',
      description: "Soliq masalalari bo‘yicha maslahat, yordam va buxgalteriya xizmatlari",
      icon: "assets/icons/services-icons/Simplification.svg",
      route: "/services/help-taxpayers"
    },
    {
      title: "HOME.PROD.ESF",
      description: "Hisobotlarni onlayn topshirish va nazorat qilish",
      icon: "assets/icons/services-icons/Simplification(1).svg",
      route: "/services/esf"
    },
    {
      title: 'HOME.PROD.VCASH',
      description: "Qarzdorlikni tekshirish va to‘lovlarni amalga oshirish",
      icon: "assets/icons/services-icons/Simplification(4).svg",
      route: "/services/virtual-cashbox"
    },
    {
      title: 'HOME.PROD.CALL-CENTER',
      description: "Call-markaz",
      icon: "pi pi-headphones",
      route: "/services/call-center"
    },
    {
      title: 'HOME.PROD.APP',
      description: "Mavjud imtiyozlar va preferensiyalar haqida ma’lumot",
      icon: "assets/icons/services-icons/Simplification(5).svg",
      route: "/services/soliq-app"
    },
    {
      title: 'HOME.PROD.TAXFREE',
      description: "Soliq summasini avtomatik hisoblash",
      icon: "assets/icons/services-icons/Simplification(3).svg",
      route: "/en"
    },
    {
      title: 'HOME.PROD.SURVEYING',
      description: "Soliqlarni xavfsiz va tezkor to‘lash",
      icon: "assets/icons/services-icons/Simplification(6).svg",
      route: "/services/surveying"
    },
    {
      title: 'HOME.PROD.RESIDENCY',
      description: "Eng ko‘p beriladigan savollarga javoblar",
      icon: "assets/icons/services-icons/Simplification(7).svg",
      route: "/services/residency-certificate"
    }
  ];

  getServices(): Promise<any[]> {
    return Promise.resolve(this.services);
  }
}
