import type { RepairRequestData, RequestErrors, WizardStepId } from "@/types";
import { validateAltPhone, validateMobile, validateName, validateRequired } from "./validation";

/** Validate only the fields that belong to one wizard step. */
export function validateStep(step: WizardStepId, d: RepairRequestData): RequestErrors {
  const e: RequestErrors = {};
  switch (step) {
    case 1:
      e.fullName = validateName(d.fullName);
      e.phone = validateMobile(d.phone);
      e.altPhone = validateAltPhone(d.altPhone);
      break;
    case 2:
      if (!d.serviceSlug) e.serviceSlug = "اختر قسم الجهاز المطلوب صيانته";
      if (!d.deviceType) e.deviceType = "حدد نوع أو ماركة الجهاز";
      break;
    case 3:
      if (d.symptoms.length === 0 && d.description.trim().length < 10)
        e.symptoms = "اختر عَرَضاً واحداً على الأقل أو اكتب وصفاً للعطل (10 أحرف على الأقل)";
      break;
    case 4:
      if (d.visitType === "home") e.address = validateRequired(d.address, "اكتب العنوان التفصيلي لزيارة الفني", 8);
      if (!d.date) e.date = "اختر يوم الزيارة";
      if (!d.timeSlot) e.timeSlot = "اختر الفترة المناسبة";
      break;
    case 5:
      if (!d.acceptTerms) e.acceptTerms = "يجب الموافقة على شروط الخدمة لتأكيد الحجز";
      break;
  }
  // Drop undefined entries so `Object.keys(errors).length` is meaningful.
  return Object.fromEntries(Object.entries(e).filter(([, v]) => v)) as RequestErrors;
}
