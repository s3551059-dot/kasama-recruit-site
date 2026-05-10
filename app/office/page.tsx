import Image from "next/image";
export default function OfficePage() {
  return (
    <main className="min-h-screen bg-[#0E2244] text-white">
      <section className="max-w-6xl mx-auto px-6 py-20">

        {/* 上部ラベル */}
        <p className="text-[#4CA6C7] tracking-[0.25em] text-sm mb-4">
          GINZA OFFICE
        </p>

        {/* タイトル */}
        <h1 className="text-5xl font-bold leading-tight mb-8">
          銀座という、
          <br />
          ブランドのある場所で働く。
        </h1>

        {/* 説明文 */}
        <p className="text-gray-300 leading-8 text-lg max-w-4xl mb-16">
          洗練された銀座の街並みが、
          私たちの仕事の質を高めてくれます。
          クライアント・記者・パートナーが集まるオフィスで、
          リアルなビジネスを学べます。
        </p>

        {/* オフィス画像グリッド */}
        <div className="grid md:grid-cols-3 gap-6 mb-12">

          {/* 大きいカード */}
          <div className="bg-[#17376D] rounded-2xl h-[380px] relative overflow-hidden border border-blue-800">
  
  <Image
    src="/images/ginza-entrance.png"
    alt="銀座オフィス エントランス"
    fill
    className="object-cover"
  />

  <div className="absolute bottom-4 left-4 bg-[#0A2454]/90 px-4 py-2 rounded-lg text-sm font-semibold">
    銀座オフィス エントランス
  </div>
</div>  

          {/* 右側4分割 */}
          <div className="md:col-span-2 grid grid-cols-2 gap-6">

            {/* ミーティング */}
            <div className="bg-[#17376D] rounded-2xl h-[180px] relative overflow-hidden border border-blue-800">

  <Image
    src="/images/meeting-space.png"
    alt="ミーティングスペース"
    fill
    className="object-cover"
  />

  <div className="absolute bottom-4 left-4 bg-[#0A2454]/90 px-4 py-2 rounded-lg text-sm font-semibold">
    ミーティングスペース
  </div>

</div>

            {/* ワークスペース */}
            <div className="bg-[#17376D] rounded-2xl h-[180px] relative overflow-hidden border border-blue-800">

  <Image
    src="/images/workspace.png"
    alt="エントランス"
    fill
    className="object-cover"
  />

  <div className="absolute bottom-4 left-4 bg-[#0A2454]/90 px-4 py-2 rounded-lg text-sm font-semibold">
    エントランス
  </div>

</div>

            {/* ラウンジ */}
            <div className="bg-[#17376D] rounded-2xl h-[180px] relative overflow-hidden border border-blue-800">

  <Image
    src="/images/lounge-area.png"
    alt="ラウンジエリア"
    fill
    className="object-cover"
  />

  <div className="absolute bottom-4 left-4 bg-[#0A2454]/90 px-4 py-2 rounded-lg text-sm font-semibold">
    ラウンジエリア
  </div>

</div>

            {/* 弊社ロゴ */}
            <div className="bg-[#17376D] rounded-2xl h-[180px] relative overflow-hidden border border-blue-800">

  <Image
    src="/images/ginza-view.png"
    alt="弊社ロゴ"
    fill
    className="object-cover"
  />

  <div className="absolute bottom-4 left-4 bg-[#0A2454]/90 px-4 py-2 rounded-lg text-sm font-semibold">
    弊社ロゴ
  </div>

</div>

          </div>
        </div>

        {/* コメント */}
        <div className="border-l-4 border-cyan-400 bg-[#17345F] rounded-r-2xl p-10">
          <p className="text-2xl leading-loose text-gray-100 mb-8">
            「銀座オフィスに来てくれるクライアントや記者の方々と、
            対面でアイデアを練る時間が、
            PRの核だと思っています。
            この場所だから生まれる信頼関係があります。」
          </p>

          <p className="text-cyan-300 font-bold">
            ― 山田 彩（仮名） / PR戦略リサーチ部 / 入社5年目
          </p>
        </div>

        {/* TOPへ戻る */}
        <div className="flex justify-end mt-20">
          <a
            href="/"
            className="bg-cyan-400 hover:bg-cyan-300 text-[#0E2244] font-bold px-8 py-4 rounded-xl transition duration-300"
          >
            TOPへ戻る
          </a>
        </div>

      </section>
    </main>
  );
}