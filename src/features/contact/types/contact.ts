export interface ContactInfo {
  email: string;
  /** format yang mudah dibaca, mis. "0812-4974-6332" */
  phoneDisplay: string;
  /** format internasional TANPA "+" dan spasi, mis. "6281249746332" (dipakai untuk tel: dan wa.me) */
  phoneIntl: string;
  location: string;
  timezone: string;
}
