import Link from "next/link";

const menuItems = [
  {
    name: "طبق مشاوي مشكّل",
    description:
      "كفتة، شيش طاووق، وكباب مشوي على الفحم مع أرز بسمتي وسلطة طحينة.",
    price: "280 جنيه",
    category: "المشويات",
    icon: "🍢",
    featured: true,
  },
  {
    name: "فتة شاورما دجاج",
    description: "شاورما دجاج متبّلة على أرز أصفر، خبز محمص، وصوص ثومية كريمي.",
    price: "165 جنيه",
    category: "الأطباق الرئيسية",
    icon: "🍛",
    featured: false,
  },
  {
    name: "مكرونة بالبشاميل",
    description: "مكرونة فرن بحشوة اللحم المفروم وطبقة بشاميل ذهبية غنية.",
    price: "140 جنيه",
    category: "الطواجن",
    icon: "🍝",
    featured: false,
  },
  {
    name: "بيتزا مارجريتا",
    description:
      "عجينة مخبوزة في الفرن مع صوص طماطم طبيعي، جبن موزاريلا، وريحان طازج.",
    price: "155 جنيه",
    category: "المخبوزات",
    icon: "🍕",
    featured: false,
  },
  {
    name: "سلطة فتوش بالرمان",
    description: "خضروات طازجة مع خبز مقرمش ودبس رمان وزيت زيتون بكر.",
    price: "75 جنيه",
    category: "المقبلات",
    icon: "🥗",
    featured: false,
  },
];

export default function MenuPage() {
  return (
    <section className="space-y-10">
      <div className="text-center">
        <span className="mb-3 inline-block rounded-full bg-amber-100 px-4 py-1 text-xs font-bold text-spice">
          5 أصناف مختارة
        </span>
        <h1 className="mb-3 text-3xl font-bold text-ink sm:text-4xl">
          قائمة الطعام (Menu)
        </h1>
        <p className="mx-auto max-w-lg text-stone-600">
          تشكيلة مختارة من أشهر أطباقنا المحضّرة طازجة يومياً بأعلى جودة.
        </p>
      </div>

      <div className="grid gap-6 sm:grid-cols-2">
        {menuItems.map((item) => (
          <article
            key={item.name}
            className={`flex flex-col justify-between rounded-2xl border p-6 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md ${
              item.featured
                ? "border-amber-300 bg-gradient-to-l from-amber-50/90 to-white sm:col-span-2 sm:p-8"
                : "border-stone-200/90 bg-white"
            }`}
          >
            <div>
              <div className="mb-3 flex flex-wrap items-start justify-between gap-4">
                <div className="flex items-center gap-3">
                  <span
                    aria-hidden="true"
                    className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl text-2xl ${
                      item.featured ? "bg-amber-200/60" : "bg-stone-100"
                    }`}
                  >
                    {item.icon}
                  </span>
                  <div>
                    <h2 className="text-xl font-bold text-ink">{item.name}</h2>
                    {item.featured && (
                      <span className="text-xs font-bold text-spice">
                        ★ الأكثر طلباً
                      </span>
                    )}
                  </div>
                </div>

                <span className="shrink-0 rounded-full bg-olive px-4 py-1.5 text-sm font-bold text-white shadow-sm">
                  {item.price}
                </span>
              </div>

              <p className="text-sm leading-relaxed text-stone-600 sm:text-base">
                {item.description}
              </p>
            </div>

            <div className="mt-5 flex items-center justify-between border-t border-stone-100 pt-3">
              <span className="rounded-full bg-stone-100 px-3 py-1 text-xs font-semibold text-olive">
                {item.category}
              </span>
              <span className="text-xs text-stone-400">يُحضّر عند الطلب</span>
            </div>
          </article>
        ))}
      </div>

      <div className="text-center">
        <Link
          href="/about"
          className="inline-block rounded-full border border-olive px-6 py-2.5 text-sm font-semibold text-olive transition hover:bg-olive hover:text-white"
        >
          تعرّف على مواعيد العمل وعن المطعم ←
        </Link>
      </div>
    </section>
  );
}
