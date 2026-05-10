export default function ConditionsPage() {
  return (
    <main className="min-h-screen bg-[#F5F7FA] text-[#0E2244]">
      <section className="max-w-6xl mx-auto px-6 py-20">
        <p className="text-[#4CA6C7] tracking-[0.25em] text-sm mb-4">
          WORKING CONDITIONS
        </p>

        <h1 className="text-5xl font-bold leading-tight mb-6">
          待遇・労働条件を
          <br />
          すべて公開します
        </h1>

        <p className="text-gray-600 leading-8 max-w-3xl mb-16">
          学生の方が最初に知りたい「働き方・給与・休暇」の情報を隠しません。
          入社後のリアルをここで確認してください。
        </p>

        <div className="grid md:grid-cols-2 gap-8">
          {/* 給与 */}
          <div className="bg-white rounded-2xl p-8 border-t-4 border-cyan-400 shadow-sm">
            <div className="text-3xl mb-6">💴</div>

            <p className="text-gray-500 text-sm mb-3">
              給与
            </p>

            <h2 className="text-5xl font-bold mb-6">
              ¥263,544
              <span className="text-xl ml-2 font-medium">
                /月
              </span>
            </h2>

            <div className="border-t pt-4 text-gray-500 leading-7 text-sm">
              <p>月給 ¥188,000 + 時間外手当 ¥75,544（45h分含む）</p>
              <p>※超過分は追加支給 / 年1回の給与改定あり</p>
            </div>
          </div>

          {/* 休日 */}
          <div className="bg-white rounded-2xl p-8 border-t-4 border-cyan-400 shadow-sm">
            <div className="text-3xl mb-6">🗓️</div>

            <p className="text-gray-500 text-sm mb-3">
              休暇・休日
            </p>

            <h2 className="text-5xl font-bold mb-6">
              128
              <span className="text-xl ml-2 font-medium">
                日/年
              </span>
            </h2>

            <div className="border-t pt-4 text-gray-500 leading-7 text-sm">
              <p>完全週休2日制（土・日）+ 祝日</p>
              <p>有給休暇 年10日〜（法定通り付与）</p>
              <p>夏季・年末年始休暇あり</p>
            </div>
          </div>

          {/* 在宅勤務 */}
          <div className="bg-white rounded-2xl p-8 border-t-4 border-cyan-400 shadow-sm">
            <div className="text-3xl mb-6">🏠</div>

            <p className="text-gray-500 text-sm mb-3">
              在宅勤務
            </p>

            <h2 className="text-5xl font-bold mb-6">
              リモート可
            </h2>

            <div className="border-t pt-4 text-gray-500 leading-7 text-sm">
              <p>入社後、業務習熟に応じて在宅勤務を利用可能</p>
              <p>チーム方針により柔軟に対応</p>
            </div>
          </div>

          {/* 勤務時間 */}
          <div className="bg-white rounded-2xl p-8 border-t-4 border-cyan-400 shadow-sm">
            <div className="text-3xl mb-6">🕘</div>

            <p className="text-gray-500 text-sm mb-3">
              勤務時間
            </p>

            <h2 className="text-5xl font-bold mb-6">
              9:30〜17:30
            </h2>

            <div className="border-t pt-4 text-gray-500 leading-7 text-sm">
              <p>所定労働時間 7時間 / 日</p>
              <p>実残業の目安：月20〜30h程度</p>
            </div>
          </div>

          {/* 賞与 */}
          <div className="bg-white rounded-2xl p-8 border-t-4 border-cyan-400 shadow-sm">
            <div className="text-3xl mb-6">🎁</div>

            <p className="text-gray-500 text-sm mb-3">
              賞与・昇給
            </p>

            <h2 className="text-5xl font-bold mb-6">
              ¥330,000
              <span className="text-xl ml-2 font-medium">
                （2024実績）
              </span>
            </h2>

            <div className="border-t pt-4 text-gray-500 leading-7 text-sm">
              <p>年1回（1月査定）</p>
              <p>業績・個人評価に連動して昇給あり</p>
            </div>
          </div>

          {/* 福利厚生 */}
          <div className="bg-white rounded-2xl p-8 border-t-4 border-cyan-400 shadow-sm">
            <div className="text-3xl mb-6">🏢</div>

            <p className="text-gray-500 text-sm mb-3">
              福利厚生
            </p>

            <h2 className="text-5xl font-bold mb-6">
              各種完備
            </h2>

            <div className="border-t pt-4 text-gray-500 leading-7 text-sm">
              <p>健康保険（映像・メディア産業連合会）</p>
              <p>厚生年金・雇用保険・労災保険</p>
              <p>育児支援パートナーシップ制度</p>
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