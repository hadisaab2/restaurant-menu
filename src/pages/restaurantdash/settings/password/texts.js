// Labels for Settings → Password, in English and Arabic.
export const PASSWORD_TEXTS = {
  en: {
    tab: "Password",
    title: "Change your password",
    subtitle: "Enter your current password, then choose a new one. Other phones and computers signed in to this account are signed out; this one stays signed in.",
    current: "Current password",
    next: "New password",
    confirm: "Repeat the new password",
    hint: (n) => `At least ${n} characters.`,
    save: "Save new password",
    saving: "Saving…",
    done: "Your password was changed. Other devices were signed out.",
    tooShort: (n) => `Choose a new password of at least ${n} characters.`,
    mismatch: "The two new passwords do not match.",
    sameAsCurrent: "The new password must be different from the current one.",
    wrongCurrent: "The current password is not right.",
    usedBefore: "Choose a password you have not used here before.",
    tooMany: "Too many attempts. Please wait a few minutes and try again.",
    signedOut: "Your session has ended. Sign in again.",
    ownerOnly: "Only the restaurant owner can change this password, from their own sign-in.",
    failed: "The password could not be changed. Please try again.",
    language: "العربية",
  },
  ar: {
    tab: "كلمة المرور",
    title: "تغيير كلمة المرور",
    subtitle: "أدخل كلمة المرور الحالية، ثم اختر كلمة مرور جديدة. سيتم تسجيل الخروج من الهواتف والأجهزة الأخرى المتصلة بهذا الحساب، ويبقى هذا الجهاز متصلاً.",
    current: "كلمة المرور الحالية",
    next: "كلمة المرور الجديدة",
    confirm: "أعد كتابة كلمة المرور الجديدة",
    hint: (n) => `${n} أحرف على الأقل.`,
    save: "حفظ كلمة المرور الجديدة",
    saving: "جارٍ الحفظ…",
    done: "تم تغيير كلمة المرور. تم تسجيل الخروج من الأجهزة الأخرى.",
    tooShort: (n) => `اختر كلمة مرور جديدة من ${n} أحرف على الأقل.`,
    mismatch: "كلمتا المرور الجديدتان غير متطابقتين.",
    sameAsCurrent: "يجب أن تختلف كلمة المرور الجديدة عن الحالية.",
    wrongCurrent: "كلمة المرور الحالية غير صحيحة.",
    usedBefore: "اختر كلمة مرور لم تستخدمها هنا من قبل.",
    tooMany: "محاولات كثيرة جداً. يرجى الانتظار بضع دقائق ثم المحاولة مرة أخرى.",
    signedOut: "انتهت جلستك. سجّل الدخول مرة أخرى.",
    ownerOnly: "لا يمكن تغيير كلمة المرور هذه إلا من قِبل صاحب المطعم بعد تسجيل دخوله.",
    failed: "تعذّر تغيير كلمة المرور. يرجى المحاولة مرة أخرى.",
    language: "English",
  },
};

export const MIN_OWNER_PASSWORD_LENGTH = 8;

/** The restaurant's language decides the first language shown ("ar" only → Arabic). */
export const initialLang = (userInfo) => (String((userInfo && userInfo.Lang) || "en").toLowerCase() === "ar" ? "ar" : "en");

/** The message for a failed change, from the API answer. */
export const changeErrorText = (error, t) => {
  const status = error?.response?.status;
  const code = error?.response?.data?.code;
  if (status === 429) return t.tooMany;
  if (status === 401) return t.signedOut;
  if (status === 403) return t.ownerOnly;
  if (code === "wrong_current_password") return t.wrongCurrent;
  if (code === "same_password") return t.usedBefore;
  if (code === "weak_password") return t.tooShort(MIN_OWNER_PASSWORD_LENGTH);
  return t.failed;
};

/** Checks before sending; returns a message or null. */
export const checkNewPassword = ({ current, next, confirm }, t) => {
  if (next.length < MIN_OWNER_PASSWORD_LENGTH) return t.tooShort(MIN_OWNER_PASSWORD_LENGTH);
  if (next !== confirm) return t.mismatch;
  if (next === current) return t.sameAsCurrent;
  return null;
};
