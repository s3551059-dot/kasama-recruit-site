export default function WorkStylePage() {
  return (
    <main className="min-h-screen bg-[#0E2244] text-white">
      <section className="max-w-6xl mx-auto px-6 py-20">
        {/* タイトル */}
        <h1 className="text-5xl font-bold leading-tight mb-8">
          いまの時代に必要なスキルを、
          <br />
          入社初日から。
        </h1>

        {/* 説明文 */}
        <p className="text-gray-300 leading-8 max-w-3xl mb-16 text-lg">
          AI活用能力とリモートワーク環境は、
          現代のPR会社に必須です。
          共同PRは、その両方を制度として整えています。
        </p>

        {/* カード一覧 */}
        <div className="space-y-8">
          {/* AI研修 */}
          <div className="bg-[#17345F] rounded-2xl p-10 border border-[#234A7A]">
            <div className="flex items-start gap-6">
              <div className="w-16 h-16 rounded-full bg-cyan-400 flex items-center justify-center text-3xl">
                🤖
              </div>

              <div className="flex-1">
                <span className="inline-block bg-[#1E5B91] text-cyan-200 text-sm px-4 py-1 rounded-md mb-4">
                  新卒研修
                </span>

                <h2 className="text-3xl font-bold mb-4">
                  30時間AI集中トレーニング
                </h2>

                <p className="text-gray-300 leading-8">
                  入社直後から始まる、
                  PR業界に特化したAI活用研修。
                  ChatGPTやAIツールを使った
                  メディアリレーション、コンテンツ制作、
                  リサーチ手法を30時間かけて習得します。
                  「AIを使いこなすPRパーソン」として
                  即戦力デビュー。
                </p>
              </div>
            </div>
          </div>

          {/* 在宅勤務 */}
          <div className="bg-[#17345F] rounded-2xl p-10 border border-[#234A7A]">
            <div className="flex items-start gap-6">
              <div className="w-16 h-16 rounded-full bg-cyan-400 flex items-center justify-center text-3xl">
                🏠
              </div>

              <div className="flex-1">
                <span className="inline-block bg-[#1E5B91] text-cyan-200 text-sm px-4 py-1 rounded-md mb-4">
                  勤務制度
                </span>

                <h2 className="text-3xl font-bold mb-4">
                  在宅勤務・フレキシブル勤務
                </h2>

                <p className="text-gray-300 leading-8">
                  業務に慣れ次第、
                  在宅勤務を積極的に活用可能。
                  銀座オフィスでの直接コミュニケーションと、
                  自宅での集中作業をうまく組み合わせ、
                  働きやすい環境を自分でデザインできます。
                </p>
              </div>
            </div>
          </div>

          {/* 勉強会 */}
          <div className="bg-[#17345F] rounded-2xl p-10 border border-[#234A7A]">
            <div className="flex items-start gap-6">
              <div className="w-16 h-16 rounded-full bg-cyan-400 flex items-center justify-center text-3xl">
                📚
              </div>

              <div className="flex-1">
                <span className="inline-block bg-[#1E5B91] text-cyan-200 text-sm px-4 py-1 rounded-md mb-4">
                  スキルアップ
                </span>

                <h2 className="text-3xl font-bold mb-4">
                  社内勉強会・知識共有セッション
                </h2>

                <p className="text-gray-300 leading-8">
                  月次の社内勉強会で
                  最新のPRトレンド・AI動向を共有。
                  「広報の学校」をはじめとする
                  外部セミナーへの参加支援制度もあり、
                  常にアップデートし続ける
                  プロフェッショナル環境です。
                </p>
              </div>
            </div>
          </div>

          {/* グローバル */}
          <div className="bg-[#17345F] rounded-2xl p-10 border border-[#234A7A]">
            <div className="flex items-start gap-6">
              <div className="w-16 h-16 rounded-full bg-cyan-400 flex items-center justify-center text-3xl">
                🌍
              </div>

              <div className="flex-1">
                <span className="inline-block bg-[#1E5B91] text-cyan-200 text-sm px-4 py-1 rounded-md mb-4">
                  グローバル
                </span>

                <h2 className="text-3xl font-bold mb-4">
                  海外PR・グローバル案件の経験
                </h2>

                <p className="text-gray-300 leading-8">
                  海外パブリックリレーションズサービスを展開し、
                  グローバルブランドのPR戦略に携わるチャンスがあります。
                  英語を活かしたい方、
                  海外市場に関心のある方も
                  活躍できるフィールドがあります。
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* TOPへ戻るボタン */}
        <div className="flex justify-end mt-16">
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