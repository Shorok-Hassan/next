import Link from "next/link";

const workingHours = [
  { day: "السبت - الأربعاء", time: "12:00 ظهراً – 11:30 مساءً", note: "يومياً" },
  { day: "الخميس", time: "12:00 ظهراً – 1:00 بعد منتصف الليل", note: "نهاية الأسبوع" },
  { day: "الجمعة", time: "1:30 ظهراً – 1:00 بعد منتصف الليل", note: "بعد الصلاة" },
];

const infoCards = [
  { icon: "📍", label: "العنوان", value: "شارع النيل، القاهرة" },
  { icon: "📞", label: "للحجز والطلبات", value: "0100-123-4567" },
];

export default function AboutPage() {
  return (
    <section className="space-y-8">
      <div className="rounded-3xl border border-stone-200/90 bg-white p-8 shadow-sm sm:p-10">
        <span className="mb-3 inline-block rounded-full bg-amber-100 px-4 py-1 text-xs font-bold text-spice">
          قصتنا
        </span>
        <h1 className="mb-4 text-3xl font-bold text-ink sm:text-4xl">
          عن مطعم نار وزيتون (About)
        </h1>
        <p className="mb-4 text-lg leading-relaxed text-stone-700">
          تأسس مطعم <strong>نار وزيتون</strong> ليجمع بين أصالة المطبخ الشرقي
          وأجواء الضيافة الدافئة. نختار مكوناتنا بعناية يومياً من المزارع
          المحلية لنضمن لكل ضيف تجربة طعم لا تُنسى.
        </p>
        <p className="text-base leading-relaxed text-stone-600">
          سواء كنت تبحث عن وجبة عائلية مميزة أو عشاء هادئ مع الأصدقاء، فريقنا
          دائماً سعيد بخدمتكم وتقديم أفضل جودة في كل طبق.
        </p>

        <div className="mt-8 grid gap-4 sm:grid-cols-2">
          {infoCards.map((info) => (
            <div
              key={info.label}
              className="flex items-center gap-3 rounded-2xl border border-stone-200/70 bg-cream/70 p-4"
            >
              <span
                aria-hidden="true"
                className="flex h-10 w-10 items-center justify-center rounded-xl bg-white text-xl shadow-sm"
              >
                {info.icon}
              </span>
              <div>
                <p className="text-xs font-semibold text-stone-500">
                  {info.label}
                </p>
                <p className="font-bold text-ink">{info.value}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="rounded-3xl border border-stone-200/90 bg-white p-8 shadow-sm sm:p-10">
        <div className="mb-6 flex items-center gap-3">
          <span
            aria-hidden="true"
            className="flex h-10 w-10 items-center justify-center rounded-xl bg-olive/10 text-xl"
          >
            🕒
          </span>
          <h2 className="text-2xl font-bold text-olive">مواعيد العمل</h2>
        </div>

        <ul className="divide-y divide-stone-100">
          {workingHours.map((slot) => (
            <li
              key={slot.day}
              className="flex flex-col justify-between gap-2 py-4 sm:flex-row sm:items-center"
            >
              <div className="flex items-center gap-3">
                <span className="font-bold text-ink">{slot.day}</span>
                <span className="rounded-full bg-amber-50 px-2.5 py-0.5 text-xs font-semibold text-spice">
                  {slot.note}
                </span>
              </div>
              <span className="font-medium text-stone-600">{slot.time}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="text-center">
        <Link
          href="/menu"
          className="inline-block rounded-full bg-olive px-7 py-3 text-sm font-semibold text-white shadow-sm transition hover:opacity-90"
        >
          تصفّح قائمة الطعام (Menu)
        </Link>
      </div>
    </section>
  );
}
