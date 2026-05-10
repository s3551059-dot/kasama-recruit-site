export default function SchedulePage() {
  return (
    <main className="min-h-screen bg-[#F5F7FA] text-[#0E2244]">
      <section className="max-w-5xl mx-auto px-6 py-20">

        {/* 上部ラベル */}
        <p className="text-[#4CA6C7] tracking-[0.25em] text-sm mb-4">
          A DAY IN THE LIFE
        </p>

        {/* タイトル */}
        <h1 className="text-5xl font-bold leading-tight mb-12">
          社員の1日 — タイムライン
        </h1>

        {/* 説明文 */}
        <p className="text-gray-600 leading-8 text-lg max-w-3xl mb-12">
          入社後の働き方をリアルにイメージできるよう、
          デジタルPR部・2年目社員の1日を公開します。
        </p>

        {/* プロフィール */}
        <div className="flex items-center gap-4 mb-10">
          <div className="w-16 h-16 rounded-full bg-cyan-400 flex items-center justify-center text-3xl">
            👤
          </div>

          <div>
            <h2 className="text-2xl font-bold">
              鈴木健太（仮名）
            </h2>

            <p className="text-gray-500">
              デジタルPR部 / 入社2年目
            </p>
          </div>
        </div>

        {/* 補足文 */}
        <p className="text-gray-600 mb-16 leading-8">
          在宅勤務日のスケジュール例です。
          オフィス出社日はクライアント先への取材同行や
          社内ブレストが加わります。
        </p>

        {/* タイムライン */}
        <div className="relative border-l-4 border-cyan-500 ml-10 space-y-16">

          {/* 9:30 */}
          <div className="relative pl-16">
            {/* 時間 */}
            <div className="absolute -left-[38px] top-0 w-20 h-20 rounded-full bg-white border-4 border-cyan-500 flex flex-col items-center justify-center text-sm font-bold text-[#0E2244] shadow-sm">
              <span>9:30</span>
              <span className="text-xs text-gray-500">
                start
              </span>
            </div>

            {/* 内容 */}
            <div className="bg-white rounded-2xl p-8 shadow-sm border border-gray-200">
              <h3 className="text-2xl font-bold mb-4">
                始業・メールチェック・朝会
              </h3>

              <p className="text-gray-600 leading-8 mb-4">
                Slackで各担当の進捗を確認。
                クライアントからの急ぎ対応があれば優先。
                チームの朝会は15分程度で終了。
              </p>

              <span className="inline-block bg-cyan-100 text-cyan-700 text-sm px-4 py-1 rounded-md font-bold">
                ミーティング
              </span>
            </div>
          </div>

          {/* 10:00 */}
          <div className="relative pl-16">
            <div className="absolute -left-[38px] top-0 w-20 h-20 rounded-full bg-white border-4 border-cyan-500 flex items-center justify-center text-sm font-bold text-[#0E2244] shadow-sm">
              10:00
            </div>

            <div className="bg-white rounded-2xl p-8 shadow-sm border border-gray-200">
              <h3 className="text-2xl font-bold mb-4">
                プレスリリース作成・AI活用
              </h3>

              <p className="text-gray-600 leading-8 mb-4">
                AIで初稿を生成 →
                メディアの読者像に合わせて文章を調整。
                完成度を高めながらも
                作業時間を大幅に短縮。
              </p>

              <span className="inline-block bg-purple-100 text-purple-700 text-sm px-4 py-1 rounded-md font-bold">
                アウトプット
              </span>
            </div>
          </div>

          {/* 12:00 */}
          <div className="relative pl-16">
            <div className="absolute -left-[38px] top-0 w-20 h-20 rounded-full bg-white border-4 border-cyan-500 flex items-center justify-center text-sm font-bold text-[#0E2244] shadow-sm">
              12:00
            </div>

            <div className="bg-white rounded-2xl p-8 shadow-sm border border-gray-200">
              <h3 className="text-2xl font-bold mb-4">
                昼休み（1時間）
              </h3>

              <p className="text-gray-600 leading-8 mb-4">
                在宅日は自炊ランチが多め。
                銀座出社日は周辺のカフェや定食屋で
                リフレッシュ。
              </p>

              <span className="inline-block bg-orange-100 text-orange-700 text-sm px-4 py-1 rounded-md font-bold">
                休憩
              </span>
            </div>
          </div>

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