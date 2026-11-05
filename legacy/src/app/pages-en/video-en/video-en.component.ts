import { Component } from '@angular/core';
import { TranslateModule } from '@ngx-translate/core';
import { NgFor, NgIf } from '@angular/common';
// import { Button } from 'primeng/button';
// import { SlicePipe } from '@angular/common';

export interface VideoItem {
  title: string;
  description: string;
  url: string;
  more: string;
  less: string;
  id: number;
  type: 'youtube' | 'mp4';
}

@Component({
  selector: 'app-video-en',
  imports: [TranslateModule, NgFor, NgIf],
  templateUrl: './video-en.component.html',
  styleUrl: './video-en.component.css',
})
export class VideoEnComponent {


  videos: VideoItem[] = [
    {
      id: 1,
      title: 'taxfree-en',
      url: 'https://cdn.soliqservis.uz/service/taxfre-en/d58ffbd2-c0f5-45c0-900b-183841e08db8.mp4',
      description: `
✈️ The Tax Free system is expanding in Uzbekistan!

📅 Starting from April 1, 2026, foreign tourists will be able to benefit from the Tax Free system for goods purchased in Uzbekistan at all international airports.

💳 Refunds can be received:
• in cash
• via transfer to a bank card

⏱ Refund processing time to a bank card — up to 3 business days.

🛍 Minimum purchase amount: 300,000 UZS
📦 Almost all types of goods are included in the system
🚫 Food products are excluded

🎯 This initiative aims to create greater convenience for international tourists, increase retail turnover, and further develop Uzbekistan’s tourism potential.
`,
      type: 'mp4',
      more: 'More',
      less: 'Less',
    },
    {
      id: 2,
      title: 'arab',
      url: 'https://cdn.soliqservis.uz/service/taxfree-arab/efcd705d-ac9c-4886-8104-5d8be308780e.mp4',
      description: `
✈️ يتم الآن توسيع نظام Tax Free في أوزبكستان!

📅 اعتبارًا من 1 أبريل 2026 سيتمكن السياح الأجانب من الاستفادة من نظام Tax Free على المشتريات في جميع المطارات الدولية في البلاد.

💳 يمكن استرداد المبالغ:
• نقدًا
• أو عن طريق التحويل إلى بطاقة مصرفية

⏱️ مدة استرداد الأموال إلى البطاقة المصرفية — حتى 3 أيام عمل.

🛍 الحد الأدنى لقيمة الشراء: 300,000 سوم
📦 يشمل النظام معظم أنواع السلع
🚫 المنتجات الغذائية مستثناة

🎯 يهدف هذا التحديث إلى توفير مزيد من الراحة للسياح الأجانب، وزيادة حجم التجارة، وتعزيز الإمكانات السياحية لأوزبكستان.
`,
      type: 'mp4',
      more: 'المزيد',
      less: 'أقل',
    },
    {
      id: 3,
      title: 'xitoy',
      url: 'https://cdn.soliqservis.uz/service/taxfree-xitoy/23796905-c1ee-401f-bc21-18c66ef820a0.mp4',
      description: `
✈️ 乌兹别克斯坦的 Tax Free（退税）系统正在扩大！

📅 自 2026年4月1日起，外国游客在全国所有国际机场购买商品后，可享受 Tax Free 退税服务。

💳 退税方式：
• 现金退还
• 或转入银行卡

⏱️ 退税至银行卡的时间：最多3个工作日。

🛍 最低消费金额：300,000 苏姆
📦 几乎所有商品都可参与该系统
🚫 食品不在退税范围内

🎯 这一举措旨在为外国游客提供更多便利，促进零售贸易增长，并进一步提升乌兹别克斯坦的旅游潜力。
`,
      type: 'mp4',
      more: '更多',
      less: '收起',
    },
    {
      id: 4,
      title: 'ru',
      url: 'https://cdn.soliqservis.uz/service/taxfree-ru/41cc514b-713e-4834-ab62-00645e97143d.mp4',
      description: `
✈️ Теперь система Tax Free в Узбекистане расширяется!

📅 С 1 апреля 2026 года во всех международных аэропортах страны иностранные туристы смогут воспользоваться системой Tax Free для возврата налога за приобретённые товары.

💳 Возврат средств возможен:
• наличными
• переводом на банковскую карту

⏱️ Срок возврата на банковскую карту — до 3 рабочих дней.

🛍 Минимальная сумма покупки: 300 000 сумов
📦 В систему включено практически все виды товаров
🚫 Продукты питания не участвуют в системе

🎯 Данное нововведение направлено на создание удобств для иностранных туристов, увеличение объёмов торговли и дальнейшее развитие туристического потенциала Узбекистана.
`,
      type: 'mp4',
      more: 'Подробнее',
      less: 'Свернуть',
    },
  ];

  expanded: Record<number, boolean> = {};

  toggleDescription(index: number) {
    this.expanded[index] = !this.expanded[index];
  }
  getYoutubeThumb(url: string): string {
    const id = url.split('v=')[1];
    return `https://img.youtube.com/vi/${id}/hqdefault.jpg`;
  }

  formatDescription(text: string) {
    return text
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/\n/g, '<br>');
  }
}
