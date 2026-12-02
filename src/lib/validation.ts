/**
 * Lightweight, dependency-free validators shared by the request wizard and
 * the contact form. Messages are user-facing Arabic copy.
 */

/** Egyptian mobile: 010 / 011 / 012 / 015 + 8 digits (spaces & dashes ignored). */
export const EG_MOBILE = /^01[0125]\d{8}$/;

/** Strip spaces/dashes and convert Arabic-Indic digits to Western ones. */
export function normalizeDigits(value: string): string {
  return value
    .replace(/[٠-٩]/g, (d) => String("٠١٢٣٤٥٦٧٨٩".indexOf(d)))
    .replace(/[\s-]/g, "");
}

export function validateMobile(value: string, { required = true } = {}): string | undefined {
  const v = normalizeDigits(value);
  if (!v) return required ? "رقم الهاتف مطلوب" : undefined;
  if (!EG_MOBILE.test(v)) return "أدخل رقم موبايل مصري صحيح من 11 رقماً (مثال: 01012345678)";
  return undefined;
}

/** Optional alternative number: mobile or landline (e.g. 097-xxxxxxx). */
export function validateAltPhone(value: string): string | undefined {
  const v = normalizeDigits(value);
  if (!v) return undefined;
  if (EG_MOBILE.test(v) || /^0\d{8,9}$/.test(v)) return undefined;
  return "رقم غير صحيح — أدخل موبايل أو رقماً أرضياً بكود المحافظة";
}

export function validateName(value: string): string | undefined {
  const v = value.trim();
  if (!v) return "الاسم مطلوب";
  if (v.split(/\s+/).length < 2) return "اكتب الاسم ثنائياً على الأقل";
  return undefined;
}

export function validateEmail(value: string): string | undefined {
  if (!value.trim()) return undefined;
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value.trim()) ? undefined : "البريد الإلكتروني غير صحيح";
}

export function validateRequired(value: string, message: string, minLength = 1): string | undefined {
  return value.trim().length >= minLength ? undefined : message;
}
