export default function PeoplePage() {
  return (
    <main className="min-h-screen bg-[#F5F7FA] text-[#0E2244]">
      <section className="max-w-6xl mx-auto px-6 py-20">
        {/* 上部ラベル */}
        <p className="text-[#4CA6C7] tracking-[0.25em] text-sm mb-4">
          OUR PEOPLE
        </p>

        {/* タイトル */}
        <h1 className="text-5xl font-bold leading-tight mb-6">
          社員の声を、
          <br />
          テキストで読む
        </h1>

        {/* 説明文 */}
        <p className="text-gray-600 leading-8 max-w-3xl mb-16 text-lg">
          動画インタビューに加え、
          Q&A形式で要点を読めるようにしました。
          AI検索・クローリングにも対応した情報設計です。
        </p>
{/* カード一覧 */}
<div className="grid md:grid-cols-3 gap-8">

  {/* 1人目カード */}
  <div className="bg-white rounded-2xl overflow-hidden border border-gray-200 shadow-sm">
    <div className="relative h-72 bg-gradient-to-b from-[#DCE8F5] to-[#7289B5] flex items-center justify-center">
      <div className="text-8xl opacity-50">
        👤
      </div>

      <div className="absolute bottom-0 left-0 w-full bg-gradient-to-t from-[#0E2244] to-transparent p-6">
        <h2 className="text-white text-2xl font-bold mb-2">
          田中真衣（仮名）
        </h2>

        <p className="text-cyan-100 text-sm">
          PRコンサルティング部 / 入社3年目
        </p>
      </div>
    </div>

    <div className="p-8 space-y-8">
      <div>
        <h3 className="text-cyan-700 font-bold mb-3">
          Q. 入社の決め手は？
        </h3>

        <p className="text-gray-700 leading-8">
          「広報」という仕事の社会的意義に惹かれました。
          共同PRは創業からの実績があり、
          本格的なPRを学べると感じたことが一番の理由です。
        </p>
      </div>

      <div>
        <h3 className="text-cyan-700 font-bold mb-3">
          Q. 今の仕事内容を教えてください
        </h3>

        <p className="text-gray-700 leading-8">
          食品メーカーと医療機器メーカーを担当。
          メディアへのプレスリリース配信から
          取材アレンジ、SNS戦略まで幅広く担当しています。
        </p>
      </div>

      <div>
        <h3 className="text-cyan-700 font-bold mb-3">
          Q. やりがいは？
        </h3>

        <p className="text-gray-700 leading-8">
          担当クライアントの記事が全国紙に掲載されたとき。
          自分の仕事が世に出た瞬間の達成感は
          なかなか味わえません。
        </p>
      </div>
    </div>
  </div>

  {/* 2人目カード */}
  <div className="bg-white rounded-2xl overflow-hidden border border-gray-200 shadow-sm">
    <div className="relative h-72 bg-gradient-to-b from-[#DCE8F5] to-[#7289B5] flex items-center justify-center">
      <div className="text-8xl opacity-50">
        👤
      </div>

      <div className="absolute bottom-0 left-0 w-full bg-gradient-to-t from-[#0E2244] to-transparent p-6">
        <h2 className="text-white text-2xl font-bold mb-2">
          鈴木健太（仮名）
        </h2>

        <p className="text-cyan-100 text-sm">
          デジタルPR部 / 入社2年目
        </p>
      </div>
    </div>

    <div className="p-8 space-y-8">
      <div>
        <h3 className="text-cyan-700 font-bold mb-3">
          Q. 入社の決め手は？
        </h3>

        <p className="text-gray-700 leading-8">
          デジタルとリアルの両方でPRができる環境が決め手。
          AI研修が入社初日から用意されていると聞き、
          時代に合った会社だと感じました。
        </p>
      </div>

      <div>
        <h3 className="text-cyan-700 font-bold mb-3">
          Q. AIツールを仕事でどう使っていますか？
        </h3>

        <p className="text-gray-700 leading-8">
          プレスリリースの初稿生成や
          メディアリストの整理にAIを活用。
          作業時間が30％ほど短縮され、
          企画の質を高める時間に使えています。
        </p>
      </div>

      <div>
        <h3 className="text-cyan-700 font-bold mb-3">
          Q. 在宅勤務の活用状況は？
        </h3>

        <p className="text-gray-700 leading-8">
          週2日は在宅で集中作業。
          銀座オフィスでのチームミーティングと
          使い分けることで
          メリハリのある働き方ができています。
        </p>
      </div>
    </div>
  </div>

  {/* 3人目カード */}
  <div className="bg-white rounded-2xl overflow-hidden border border-gray-200 shadow-sm">
    <div className="relative h-72 bg-gradient-to-b from-[#DCE8F5] to-[#7289B5] flex items-center justify-center">
      <div className="text-8xl opacity-50">
        👤
      </div>

      <div className="absolute bottom-0 left-0 w-full bg-gradient-to-t from-[#0E2244] to-transparent p-6">
        <h2 className="text-white text-2xl font-bold mb-2">
          山田 彩（仮名）
        </h2>

        <p className="text-cyan-100 text-sm">
          PR戦略・リサーチ部 / 入社5年目
        </p>
      </div>
    </div>

    <div className="p-8 space-y-8">
      <div>
        <h3 className="text-cyan-700 font-bold mb-3">
          Q. 5年間で成長を感じた瞬間は？
        </h3>

        <p className="text-gray-700 leading-8">
          1年目は先輩の指示で動くだけでしたが、
          今はクライアントへの戦略提案を
          一人で担当できます。
          PRの「なぜ」を考えられるようになりました。
        </p>
      </div>

      <div>
        <h3 className="text-cyan-700 font-bold mb-3">
          Q. 銀座オフィスで働く良さは？
        </h3>

        <p className="text-gray-700 leading-8">
          クライアントや記者の方々が
          気軽に来社してくださいます。
          銀座という立地が、
          ビジネスの質を高めてくれると
          感じることが多いです。
        </p>
      </div>

      <div>
        <h3 className="text-cyan-700 font-bold mb-3">
          Q. どんな人に入社してほしい？
        </h3>

        <p className="text-gray-700 leading-8">
          「伝えること」が好きで、
          社会の動きに敏感な人。
          文系・理系は関係なく、
          好奇心のある人が
          PRの仕事には向いていると思います。
        </p>
      </div>
    </div>
  </div>

</div>
        {/* TOPへ戻る */}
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