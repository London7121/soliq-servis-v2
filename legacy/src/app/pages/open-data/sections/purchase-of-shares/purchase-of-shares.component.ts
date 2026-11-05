import { Component } from '@angular/core';
import { Card } from "primeng/card";

interface SubCondition {
  letter: string;
  text: string;
}

interface Condition {
  num: number;
  text: string;
  subConditions?: SubCondition[];
}

@Component({
  selector: 'app-purchase-of-shares',
  imports: [Card],
  templateUrl: './purchase-of-shares.component.html',
  styleUrl: './purchase-of-shares.component.css',
})
export class PurchaseOfSharesComponent {
  title = `"Soliq-servis" AJ tomonidan o'z aksiyalarining sotib olinishi to'g'risidagi ma'lumotlar`;

  intro = `"Soliq-servis" AJ tomonidan o'z aksiyalarini sotib olish quyidagi hollarda amalga oshiriladi, aksiyalar O'zbekiston Respublikasi qonunchiligiga va jamiyat ustaviga muvofiq joylashtiriladi:`;

  conditions: Condition[] = [
    {
      num: 1,
      text: `Aksiyadorlar umumiy yig'ilishining jamiyatning ustav kapitalini ularning umumiy sonini qisqartirish yo'li bilan kamaytirish to'g'risidagi qarori;`,
    },
    {
      num: 2,
      text: `Jamiyat kuzatuv Kengashining aksiyalarni keyinchalik qayta sotish to'g'risidagi tegishli qarori;`,
    },
    {
      num: 3,
      text: `Aksiyadorlarning umumiy yig'ilishi qaror qabul qilganda, agar ular uzrli sabablarga ko'ra ovoz berishga qarshi ovoz bergan yoki qatnashmagan bo'lsa, quyidagi talablar qo'yiladi:`,
      subConditions: [
        { letter: 'a', text: `Jamiyatni qayta tashkil etish;` },
        { letter: 'b', text: `Joylashtirilgan aksiyalarni birlashtirish;` },
        {
          letter: 'c',
          text: `"Aksiyadorlik jamiyatlari va aksiyadorlarning huquqlarini himoya qilish to'g'risidagi" O'zbekiston Respublikasi Qonunining 84-moddasi ikkinchi va uchinchi bandlariga muvofiq jamiyat tomonidan mol-mulkni sotib olish yoki begonalashtirish to'g'risida yirik bitim tuzish;`,
        },
        {
          letter: 'd',
          text: `Jamiyat aksiyadorlarining huquqlarini cheklaydigan yangi tahrirdagi Ustavga o'zgartirish va qo'shimchalar kiritish yoki ustavni tasdiqlash.`,
        },
      ],
    },
  ];

  additionalInfo = `"Soliq-servis" AJning o'z aksiyalarini sotib olishi mustaqil yoki qimmatli qog'ozlar bozori ishtirokchilari (brokerlar) orqali amalga oshiriladi.`;

  currentStatus = `Hozirgi vaqtda jamiyat joylashtirilgan aksiyalarni sotib olmaydi (qaytarmaydi).`;
}
