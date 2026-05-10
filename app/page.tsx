import Link from "next/link";

export default function Home() {
  return (
    <main className="min-h-screen bg-[#0E2244] text-white">
      <section className="max-w-6xl mx-auto px-6 py-24">
        <p className="text-blue-300 tracking-[0.3em] text-sm mb-6">
          RECRUIT 2027 — NEW GRADUATES & MID-CAREER
        </p>

        <h1 className="text-5xl font-bold leading-tight mb-8">
          PRのプロとして、
          <br />
          <span className="text-cyan-400">
            社会を動かす仕事を。
          </span>
        </h1>

        <p className="text-gray-300 leading-8 max-w-2xl mb-16">
          銀座から日本と世界へ。
          パブリックリレーションズを武器に、
          企業・社会・メディアをつなぐ仕事があります。
        </p>

        <div className="grid md:grid-cols-3 gap-6">
          <Link
            href="/conditions"
            className="bg-[#16345F] p-6 rounded-xl hover:bg-[#1D467D] transition"
          >
            労働条件
          </Link>

          <Link
            href="/workstyle"
            className="bg-[#16345F] p-6 rounded-xl hover:bg-[#1D467D] transition"
          >
            働き方
          </Link>

          <Link
            href="/staff"
            className="bg-[#16345F] p-6 rounded-xl hover:bg-[#1D467D] transition"
          >
            社員紹介
          </Link>

          <Link
            href="/schedule"
            className="bg-[#16345F] p-6 rounded-xl hover:bg-[#1D467D] transition"
          >
            スケジュール
          </Link>

          <Link
            href="/office"
            className="bg-[#16345F] p-6 rounded-xl hover:bg-[#1D467D] transition"
          >
            オフィス紹介
          </Link>

          <Link
            href="/flow"
            className="bg-[#16345F] p-6 rounded-xl hover:bg-[#1D467D] transition"
          >
            採用フロー
          </Link>
        </div>
      </section>
    </main>
  );
}