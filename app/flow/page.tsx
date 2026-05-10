export default function FlowPage() {
  return (
    <main className="min-h-screen bg-[#F5F7FA] text-[#0E2244]">

      {/* 上部 */}
      <section className="max-w-6xl mx-auto px-6 py-20">

        {/* ラベル */}
        <p className="text-[#4CA6C7] tracking-[0.25em] text-sm mb-4">
          SELECTION PROCESS
        </p>

        {/* タイトル */}
        <h1 className="text-5xl font-bold mb-8">
          選考フロー
        </h1>

        {/* 説明 */}
        <p className="text-gray-600 text-lg mb-16">
          エントリーから内定まで、全体の流れをご確認ください。
        </p>

        {/* フロー */}
        <div className="grid md:grid-cols-5 gap-8 items-start mb-16">

          {/* STEP1 */}
          <div className="text-center relative">
            <div className="w-16 h-16 mx-auto rounded-full bg-[#0E2244] text-white flex items-center justify-center text-xl font-bold mb-6">
              1
            </div>

            <h2 className="text-2xl font-bold mb-3">
              エントリー
            </h2>

            <p className="text-gray-500 leading-7">
              マイナビまたは
              <br />
              Wantedlyよりエントリー
            </p>

            <div className="hidden md:block absolute top-7 -right-10 text-cyan-500 text-3xl">
              →
            </div>
          </div>

          {/* STEP2 */}
          <div className="text-center relative">
            <div className="w-16 h-16 mx-auto rounded-full bg-[#0E2244] text-white flex items-center justify-center text-xl font-bold mb-6">
              2
            </div>

            <h2 className="text-2xl font-bold mb-3">
              書類選考
            </h2>

            <p className="text-gray-500 leading-7">
              ES・履歴書を提出
              <br />
              （約1週間で結果通知）
            </p>

            <div className="hidden md:block absolute top-7 -right-10 text-cyan-500 text-3xl">
              →
            </div>
          </div>

          {/* STEP3 */}
          <div className="text-center relative">
            <div className="w-16 h-16 mx-auto rounded-full bg-[#0E2244] text-white flex items-center justify-center text-xl font-bold mb-6">
              3
            </div>

            <h2 className="text-2xl font-bold mb-3">
              一次面接
            </h2>

            <p className="text-gray-500 leading-7">
              人事担当者との面接
              <br />
              （オンライン可）
            </p>

            <div className="hidden md:block absolute top-7 -right-10 text-cyan-500 text-3xl">
              →
            </div>
          </div>

          {/* STEP4 */}
          <div className="text-center relative">
            <div className="w-16 h-16 mx-auto rounded-full bg-[#0E2244] text-white flex items-center justify-center text-xl font-bold mb-6">
              4
            </div>

            <h2 className="text-2xl font-bold mb-3">
              最終面接
            </h2>

            <p className="text-gray-500 leading-7">
              役員との面接
              <br />
              （銀座オフィスにて）
            </p>

            <div className="hidden md:block absolute top-7 -right-10 text-cyan-500 text-3xl">
              →
            </div>
          </div>

          {/* STEP5 */}
          <div className="text-center">
            <div className="w-16 h-16 mx-auto rounded-full bg-cyan-500 text-white flex items-center justify-center text-2xl font-bold mb-6">
              ✓
            </div>

            <h2 className="text-2xl font-bold text-cyan-600 mb-3">
              内定
            </h2>

            <p className="text-gray-500 leading-7">
              内定通知・条件確認
            </p>
          </div>
        </div>

        {/* 注意文 */}
        <div className="border-l-4 border-cyan-400 bg-white rounded-r-2xl p-6 shadow-sm">
          <p className="text-gray-600 leading-8">
            ⚠️ 適性検査について：
            現在選考プロセスを見直し中です。
            受験者の負担軽減を目的に、
            長時間の適性検査の運用を再検討しています。
            最新情報は採用ページでご確認ください。
          </p>
        </div>
      </section>

      {/* APPLY NOW */}
      <section className="bg-gradient-to-r from-blue-600 to-cyan-400 py-24 px-6">

        <div className="max-w-5xl mx-auto text-center text-white">

          <p className="tracking-[0.25em] text-sm mb-6">
            APPLY NOW
          </p>

          <h2 className="text-5xl font-bold leading-tight mb-8">
            PRのキャリアを、
            <br />
            ここから始めよう。
          </h2>

          <p className="text-lg text-cyan-50 mb-14">
            まずは気軽にエントリーを。
            選考に関するご質問もお気軽にどうぞ。
          </p>

          {/* ボタン */}
          <div className="grid md:grid-cols-2 gap-6 mb-12">

            <a
              href="#"
              className="bg-blue-700 hover:bg-blue-800 transition duration-300 text-white font-bold text-xl py-6 rounded-2xl shadow-lg"
            >
              マイナビ2027 でエントリー（新卒）
            </a>

            <a
              href="#"
              className="border border-cyan-100 hover:bg-white/10 transition duration-300 text-white font-bold text-xl py-6 rounded-2xl"
            >
              Wantedly で応募（中途・経験者）
            </a>
          </div>

          {/* メール */}
          <p className="text-cyan-100 text-lg">
            採用に関するお問い合わせ：
            recruit@kyodo-pr.co.jp（仮）
          </p>
        </div>
      </section>

      {/* TOPへ戻る */}
      <div className="max-w-6xl mx-auto px-6 py-12 flex justify-end">
        <a
          href="/"
          className="bg-cyan-400 hover:bg-cyan-300 text-[#0E2244] font-bold px-8 py-4 rounded-xl transition duration-300"
        >
          TOPへ戻る
        </a>
      </div>

    </main>
  );
}