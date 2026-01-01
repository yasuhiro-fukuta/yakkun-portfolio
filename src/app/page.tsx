import Image from "next/image";

type Biz = {
  title: string;
  subtitle: string;
  image: string;
};

const businesses: Biz[] = [
  {
    title: "柏屋 営業",
    subtitle: "100年以上の古民家を、泊まれる体験拠点として運営",
    image: "/biz-kashiwaya.jpg",
  },
  {
    title: "シェアサイクル事業",
    subtitle: "E-bike / サイクルで南木曽〜木曽谷を周遊できる仕組みづくり",
    image: "/biz-cycle.jpg",
  },
  {
    title: "ツアーガイド",
    subtitle: "自然・文化・人に深く触れるローカル体験を案内",
    image: "/biz-guide.jpg",
  },
  {
    title: "合同社員寮事業",
    subtitle: "宿・観光・地域事業者向けの共同利用型社員寮の整備・運営",
    image: "/biz-sharehouse.jpg",
  },
];

function Card({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div
      className={
        "rounded-2xl border border-zinc-800 bg-zinc-900/40 shadow-sm backdrop-blur " +
        className
      }
    >
      {children}
    </div>
  );
}

export default function Home() {
  return (
    <main className="min-h-screen bg-zinc-950 text-zinc-100">
      {/* Hero */}
      <section className="relative h-[70vh] min-h-[520px] w-full">
        <Image
          src="/hero.jpg"
          alt="Hero banner"
          fill
          priority
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-zinc-950/40 via-zinc-950/50 to-zinc-950" />

        <div className="absolute inset-0">
          <div className="mx-auto flex h-full max-w-6xl flex-col justify-end px-6 pb-14">
            <p className="text-sm text-zinc-300">NAGISO • KISO VALLEY • JAPAN</p>

            <h1 className="mt-3 text-4xl md:text-5xl font-bold tracking-tight">
              Yakkun&apos;s Portfolio
            </h1>

            <p className="mt-4 max-w-2xl text-base text-zinc-200 md:text-lg">
              Local, deep, and human. I create experiences where travelers feel like a villager.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href="#contact"
                className="rounded-xl bg-white px-4 py-2 text-sm font-semibold text-zinc-950 hover:bg-zinc-200"
              >
                Contact
              </a>
              <a
                href="#business"
                className="rounded-xl border border-zinc-700 px-4 py-2 text-sm text-zinc-200 hover:border-zinc-500 hover:text-white"
              >
                See Business
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Philosophy */}
      <section id="philosophy" className="mx-auto max-w-4xl px-6 py-20">
        <h2 className="text-2xl font-semibold mb-6">Philosophy</h2>
        <Card className="p-6 md:p-8">
          <p className="text-zinc-200 leading-relaxed">
            Let's slide your life<br />
            宿・移動・案内・住まいを通じて、南木曽の暮らしと人に深く触れる体験をつくっています。
          </p>
        </Card>
      </section>

      {/* Business (写真カード4枚) */}
      <section id="business" className="mx-auto max-w-6xl px-6 py-20">
        <h2 className="text-2xl font-semibold mb-10">Business</h2>

        <div className="grid gap-6 md:grid-cols-2">
          {businesses.map((b) => (
            <Card key={b.title} className="overflow-hidden">
              <div className="relative h-56 w-full">
                <Image
                  src={b.image}
                  alt={b.title}
                  fill
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-zinc-950/70 via-transparent to-transparent" />
              </div>

              <div className="p-6">
                <h3 className="text-lg font-semibold">{b.title}</h3>
                <p className="mt-2 text-sm text-zinc-400">{b.subtitle}</p>
              </div>
            </Card>
          ))}
        </div>
      </section>

      {/* Biography */}
      <section id="biography" className="mx-auto max-w-4xl px-6 py-20">
        <h2 className="text-2xl font-semibold mb-6">Biography</h2>
        <Card className="p-6 md:p-8">
          <div className="space-y-4 text-zinc-200 leading-relaxed">
            <p>35歳まで名古屋の製造業にて社内SEとして勤務。</p>
            <p>
              33歳で北米に1年間駐在。田舎の同僚宅に招かれた体験をきっかけに、
              「地元に深く入り込む旅」を日本で再現したいと強く思うようになる。
            </p>
            <p>
              2025年、名古屋との二拠点で宿運営の下積みを経て退職・離婚。
              同年7月、南木曽町へ正式に移住。
            </p>
          </div>
        </Card>
      </section>

      {/* Other Activities */}
      <section id="activities" className="mx-auto max-w-6xl px-6 py-20">
        <h2 className="text-2xl font-semibold mb-10">Other Activities</h2>
        <div className="grid gap-6 md:grid-cols-2">
          <Card className="p-6 md:p-8">
            <h3 className="text-lg font-semibold">アプリ・システム開発</h3>
            <p className="mt-2 text-sm text-zinc-400">
              業務改善・観光向けツールの開発（制作物リンクは後で追加）
            </p>
          </Card>
          <Card className="p-6 md:p-8">
            <h3 className="text-lg font-semibold">ITプロジェクトマネジメント</h3>
            <p className="mt-2 text-sm text-zinc-400">
              ガントチャート・進行管理（ツール/実績は後で追加）
            </p>
          </Card>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="mx-auto max-w-4xl px-6 py-20">
        <h2 className="text-2xl font-semibold mb-6">Contact</h2>
        <Card className="p-6 md:p-8">
          <ul className="space-y-2 text-zinc-200">
            <li>Mail：xxxxx@example.com</li>
            <li>WhatsApp：coming soon</li>
            <li>TEL：coming soon</li>
          </ul>
        </Card>
      </section>
    </main>
  );
}
