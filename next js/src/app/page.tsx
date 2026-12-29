import Link from "next/link";

const highlights = [
  {
    icon: "🔥",
    title: "مشويات على الفحم",
    text: "نكهة شواء أصيلة وتتبيلة سرية محضّرة يومياً.",
  },
  {
    icon: "🌿",
    title: "مكونات طازجة",
    text: "خضروات ولحوم مختارة بعناية من أفضل الموردين.",
  },
  {
    icon: "✨",
    title: "أجواء ضيافة دافئة",
    text: "تجربة طعام مريحة ومناسبة للعائلة والأصدقاء.",
  },
];

export default function HomePage() {
  return (
    <div className="space-y-10">
      <section className="relative overflow-hidden rounded-3xl border border-olive/15 bg-gradient-to-br from-olive via-[#354432] to-[#263124] px-6 py-20 text-center text-white shadow-lg sm:px-12">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-16 -top-16 h-56 w-56 rounded-full bg-spice/25 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-20 -right-12 h-64 w-64 rounded-full bg-amber-300/15 blur-3xl"
        />

        <div className="relative mx-auto max-w-2xl">
          <span className="mb-5 inline-block rounded-full border border-amber-200/30 bg-white/10 px-4 py-1.5 text-sm font-semibold text-amber-100 backdrop-blur-sm">
            أهلاً بكم في مطعمنا
          </span>

          <h1 className="mb-4 text-4xl font-bold leading-tight sm:text-5xl">
            مطعم نار وزيتون
          </h1>

          <p className="mb-10 text-lg leading-relaxed text-stone-100/90">
            مرحباً بكم في مطعم نار وزيتون! نقدم لكم أشهى الأطباق الشرقية والمشويات
            المحضرّة يومياً بمكونات طازجة ونكهة أصيلة تليق بذوقكم.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4">
            <Link
              href="/menu"
              className="rounded-full bg-amber-500 px-8 py-3 text-base font-bold text-ink shadow-md transition hover:-translate-y-0.5 hover:bg-amber-400"
            >
              تصفّح المنيو (Menu)
            </Link>
            <Link
              href="/about"
              className="rounded-full border border-white/40 bg-white/10 px-8 py-3 text-base font-semibold text-white backdrop-blur-sm transition hover:-translate-y-0.5 hover:bg-white hover:text-olive"
            >
              عن المطعم (About)
            </Link>
          </div>
        </div>
      </section>

      <section className="grid gap-5 sm:grid-cols-3">
        {highlights.map((item) => (
          <article
            key={item.title}
            className="rounded-2xl border border-stone-200/80 bg-white p-6 text-center shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"
          >
            <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-2xl bg-amber-50 text-2xl">
              {item.icon}
            </div>
            <h2 className="mb-1.5 text-lg font-bold text-ink">{item.title}</h2>
            <p className="text-sm leading-relaxed text-stone-600">
              {item.text}
            </p>
          </article>
        ))}
      </section>
    </div>
  );
}
