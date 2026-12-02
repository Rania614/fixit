import type { Faq } from "@/types";

/** Platform-wide FAQs (the dedicated /faq page lands in Phase 2). Service-specific FAQs live in serviceDetails.ts. */
export const generalFaqs: Faq[] = [
  {
    question: "هل الأسعار المعروضة نهائية؟",
    answer: "الأسعار استرشادية، ويتم تأكيد السعر النهائي كتابياً بعد فحص الفني للجهاز وموافقتك المسبقة.",
  },
  {
    question: "متى أدفع قيمة الإصلاح؟",
    answer: "الدفع يتم بعد تمام الإصلاح وتجربة الجهاز أمامك، نقداً أو عبر وسائل الدفع الإلكتروني المتاحة.",
  },
  {
    question: "ما هي المناطق التي تغطيها المنصة؟",
    answer: "مدينة أسوان، كوم أمبو، إدفو، دراو، نصر النوبة، ومنطقة السد العالي حسب الطلب.",
  },
  {
    question: "كيف أنضم كفني معتمد؟",
    answer: "من خلال بوابة الفنيين، بعد التحقق من الهوية والخبرة واجتياز التقييم الفني.",
  },
];
