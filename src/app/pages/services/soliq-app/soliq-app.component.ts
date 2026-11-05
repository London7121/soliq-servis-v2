import { Component } from '@angular/core';
import { TranslateModule } from '@ngx-translate/core';
import { NgFor } from '@angular/common';

@Component({
  selector: 'app-soliq-app',
  standalone: true,
  imports: [TranslateModule, NgFor],
  templateUrl: './soliq-app.component.html',
  styleUrl: './soliq-app.component.css'
})
export class SoliqAppComponent {
  scrollTo(sectionId: string): void {
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      try { history.pushState(null, '', `#${sectionId}`); } catch { }
    }
  }
  onAnchorClick(event: Event, sectionId: string): void {
    event.preventDefault();
    this.scrollTo(sectionId);
  }

  hero = {
    title: "SOLIQ_ILOVA.HERO.TITLE",
    desc: "SOLIQ_ILOVA.HERO.DESC",
    googlePlay: "https://play.google.com/store/apps/details?id=uz.soliq.mobile",
    appStore: "https://apps.apple.com/uz/app/soliq/id1518038410",
    stats: [
      { value: "10M+", label: "SOLIQ_ILOVA.HERO.STATS.USERS" },
      { value: "4.5", label: "SOLIQ_ILOVA.HERO.STATS.RATING" },
      { value: "24/7", label: "SOLIQ_ILOVA.HERO.STATS.SUPPORT" }
    ],
    image: "assets/images/Carusel.png"
  };

  features = [
    {
      icon: "assets/icons/pay.svg",
      title: "Onlayn To‘lov",
      desc: "Soliq to‘lovlarini bank kartalari orqali xavfsiz va tez amalga oshiring"
    },
    {
      icon: "assets/icons/report.svg",
      title: "Elektron Hisob-kitob",
      desc: "Barcha soliq hisoblaringizni real vaqtida kuzatib boring"
    },
    {
      icon: "assets/icons/bell.svg",
      title: "Eslatmalar",
      desc: "To‘lov muddatlari va muhim xabarlar haqida eslatmalar oling"
    },
    {
      icon: "assets/icons/stat.svg",
      title: "Statistika",
      desc: "To‘lovlar tarixi va moliyaviy hisobotlarni ko‘ring"
    },
    {
      icon: "assets/icons/support.svg",
      title: "Qo‘llab-quvvatlash",
      desc: "24/7 texnik yordam va maslahat xizmatlari"
    },
    {
      icon: "assets/icons/security.svg",
      title: "Xavfsizlik",
      desc: "Bank darajasidagi shifrlash va ikki bosqichli autentifikatsiya"
    }
  ];

  download = {
    title: "SOLIQ_ILOVA.DOWNLOAD.TITLE",
    desc: "SOLIQ_ILOVA.DOWNLOAD.DESC",
    googlePlay: "https://play.google.com/store/apps/details?id=uz.soliq.mobile",
    appStore: "https://apps.apple.com/uz/app/soliq/id1518038410"
  };

  tabs = [
    { id: 'all', name: 'SOLIQ_ILOVA.SERVICES.TABS.ALL' },
    { id: 'soliq', name: 'SOLIQ_ILOVA.SERVICES.TABS.TAX' },
    { id: 'cashback', name: 'SOLIQ_ILOVA.SERVICES.TABS.CASHBACK' },
    { id: 'personal', name: 'SOLIQ_ILOVA.SERVICES.TABS.PERSONAL' },
    { id: 'common', name: 'SOLIQ_ILOVA.SERVICES.TABS.COMMON' },
    { id: 'payment', name: 'SOLIQ_ILOVA.SERVICES.TABS.PAYMENT' },
    { id: 'employee', name: 'SOLIQ_ILOVA.SERVICES.TABS.EMPLOYEE' }
  ];

  activeTab = 'all';

  services = [
    // PAYMENT
    { icon: "assets/icons/pay.svg", title: "SOLIQ_ILOVA.ITEMS.TAX_PAYMENTS", desc: "", cat: "payment" },
    { icon: "assets/icons/pay.svg", title: "SOLIQ_ILOVA.ITEMS.TAX_PENALTIES", desc: "", cat: "payment" },
    { icon: "assets/icons/pay.svg", title: "SOLIQ_ILOVA.ITEMS.EDS_PAYMENT", desc: "", cat: "payment" },
    { icon: "assets/icons/pay.svg", title: "SOLIQ_ILOVA.ITEMS.FISCAL_MODULE_PAYMENT", desc: "", cat: "payment" },
    { icon: "assets/icons/pay.svg", title: "SOLIQ_ILOVA.ITEMS.MOBILE_OPERATORS", desc: "", cat: "payment" },

    // SOLIQ
    { icon: "assets/icons/report.svg", title: "SOLIQ_ILOVA.ITEMS.PAY_TAXES", desc: "", cat: "soliq" },
    { icon: "assets/icons/report.svg", title: "SOLIQ_ILOVA.ITEMS.PAY_PARENTS_TAXES", desc: "", cat: "soliq" },
    { icon: "assets/icons/report.svg", title: "SOLIQ_ILOVA.ITEMS.CLOSE_TAX_DEBT", desc: "", cat: "soliq" },
    { icon: "assets/icons/report.svg", title: "SOLIQ_ILOVA.ITEMS.TAX_DEBT_INFO", desc: "", cat: "soliq" },

    // PERSONAL
    { icon: "assets/icons/bell.svg", title: "SOLIQ_ILOVA.ITEMS.RENT_OUT", desc: "", cat: "personal" },
    { icon: "assets/icons/bell.svg", title: "SOLIQ_ILOVA.ITEMS.REGIONAL_ELECTRIC", desc: "", cat: "personal" },
    { icon: "assets/icons/bell.svg", title: "SOLIQ_ILOVA.ITEMS.E_SIGNATURE", desc: "", cat: "personal" },
    { icon: "assets/icons/bell.svg", title: "SOLIQ_ILOVA.ITEMS.SALARY_CERT", desc: "", cat: "personal" },
    { icon: "assets/icons/bell.svg", title: "SOLIQ_ILOVA.ITEMS.RESIDENCY_CERT", desc: "", cat: "personal" },
    { icon: "assets/icons/bell.svg", title: "SOLIQ_ILOVA.ITEMS.COMMISSIONER", desc: "", cat: "personal" },

    // COMMON
    { icon: "assets/icons/stat.svg", title: "SOLIQ_ILOVA.ITEMS.TAX_PARTNER", desc: "", cat: "common" },
    { icon: "assets/icons/stat.svg", title: "SOLIQ_ILOVA.ITEMS.SELF_EMPLOYED", desc: "", cat: "common" },
    { icon: "assets/icons/stat.svg", title: "SOLIQ_ILOVA.ITEMS.CHECK_MARKING", desc: "", cat: "common" },
    { icon: "assets/icons/stat.svg", title: "SOLIQ_ILOVA.ITEMS.NATIONAL_CLASSIFIER", desc: "", cat: "common" },
    { icon: "assets/icons/stat.svg", title: "SOLIQ_ILOVA.ITEMS.YOUR_TAX_SERVICE", desc: "", cat: "common" },
    { icon: "assets/icons/stat.svg", title: "SOLIQ_ILOVA.ITEMS.TAXPAYER_INFO", desc: "", cat: "common" },
    { icon: "assets/icons/stat.svg", title: "SOLIQ_ILOVA.ITEMS.CHECK_ORDER", desc: "", cat: "common" },
    { icon: "assets/icons/stat.svg", title: "SOLIQ_ILOVA.ITEMS.MY_HOME", desc: "", cat: "common" },

    // CASHBACK
    { icon: "assets/icons/cashback.svg", title: "SOLIQ_ILOVA.ITEMS.CASHBACK", desc: "", cat: "cashback" },
    { icon: "assets/icons/cashback.svg", title: "SOLIQ_ILOVA.ITEMS.SOLAR_HOME", desc: "", cat: "cashback" },
    { icon: "assets/icons/cashback.svg", title: "SOLIQ_ILOVA.ITEMS.REFUND_OVERPAYMENT", desc: "", cat: "cashback" },
    { icon: "assets/icons/cashback.svg", title: "SOLIQ_ILOVA.ITEMS.TRAVEL_CASHBACK", desc: "", cat: "cashback" },
    { icon: "assets/icons/cashback.svg", title: "SOLIQ_ILOVA.ITEMS.TAX_FREE", desc: "", cat: "cashback" },

    // EMPLOYEE
    { icon: "assets/icons/employee.svg", title: "SOLIQ_ILOVA.ITEMS.EMPLOYEE_SURVEY", desc: "", cat: "employee" },
    { icon: "assets/icons/employee.svg", title: "SOLIQ_ILOVA.ITEMS.MY_MAHALLA", desc: "", cat: "employee" }
  ];

  get filteredServices() {
    if (this.activeTab === 'all') {
      return this.services.slice(0, 15);
    }
    return this.services.filter(s => s.cat === this.activeTab);
  }
  setTab(tabId: string) {
    this.activeTab = tabId;
  }
}


