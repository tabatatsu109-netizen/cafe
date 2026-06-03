/* ============================================================
   CAFE TERRACE — DATA.JS
   ============================================================
   🎨 テンプレートカスタマイズガイド
   -----------------------------------------------------------
   このファイルを編集するだけでサイト全体が更新されます。
   HTMLやCSSを触る必要はありません。

   📦 CMS化予定データ（@cms タグ付き）:
      NEWS_DATA    → ニュース記事
      MENU_DATA    → メニューカード
      GALLERY_DATA → ギャラリー写真

   🏪 店舗カスタマイズ（@config タグ付き）:
      SHOP_DATA    → 店舗情報・営業時間・SNS
      CONCEPT_DATA → こだわりカード4枚
   ============================================================ */

/* ── @config 店舗情報（ここを変えれば全体に反映） ─────────── */
const SHOP_DATA = {
  name:    "CAFE TERRACE",
  catch:   "一杯のコーヒーから、心ほどける時間を。",
  address: "〒000-0000 ○○県○○市○○町1-2-3",
  tel:     "000-0000-0000",
  email:   "hello@cafe-terrace.example",

  hours: [
    { day: "月〜金",   time: "8:00 – 19:00" },
    { day: "土・日・祝", time: "9:00 – 20:00" },
  ],
  closed: "毎週水曜日（祝日は営業）",
  access: "○○駅より徒歩5分 / ○○バス停より徒歩1分",
  parking: "店舗前に2台分あり",

  sns: {
    instagram: "https://www.instagram.com/",
    twitter:   "https://twitter.com/",
    facebook:  "",          /* 使用しない場合は空文字にする */
    youtube:   "",
  }
};

/* ── @config こだわりカード ─────────────────────────────────── */
const CONCEPT_DATA = [
  {
    icon: "☕",
    title: "コーヒー",
    desc: "エチオピア・グアテマラなど産地にこだわった豆を、毎朝自家焙煎。ハンドドリップ1杯1杯に想いを込めます。"
  },
  {
    icon: "🌿",
    title: "食材",
    desc: "地元農家との直接契約で仕入れた野菜と、国産小麦のパン。素材の力を活かしたシンプルな味付けで。"
  },
  {
    icon: "🪴",
    title: "空間",
    desc: "大きな窓から入る自然光と、天井まで届くグリーン。時間を忘れてくつろげる空間づくりを大切にしています。"
  },
  {
    icon: "🤲",
    title: "接客",
    desc: "常連さんもはじめての方も、同じように温かく。スタッフ全員がお客様の「いつもの」を大切に覚えています。"
  }
];

/* ── @cms メニュー ──────────────────────────────────────────── */
const MENU_DATA = {
  "コーヒー": [
    {
      name: "ハンドドリップ コーヒー",
      desc: "本日のシングルオリジンを丁寧にドリップ。毎日豆が変わります。",
      price: "¥ 650",
      badge: "popular",
      img: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=600&q=80&auto=format&fit=crop"
    },
    {
      name: "エスプレッソ",
      desc: "深煎りブレンドをラ・マルゾッコで濃縮抽出。力強い香りと甘み。",
      price: "¥ 480",
      badge: "",
      img: "https://images.unsplash.com/photo-1510591509098-f4fdc6d0ff04?w=600&q=80&auto=format&fit=crop"
    },
    {
      name: "アイスコーヒー",
      desc: "ゆっくり水出し18時間。雑味のないクリアな味わいを冷たく。",
      price: "¥ 600",
      badge: "popular",
      img: "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=600&q=80&auto=format&fit=crop"
    }
  ],
  "ラテ・ドリンク": [
    {
      name: "カフェラテ",
      desc: "ふんわり立体的なミルクフォームと、エスプレッソのバランス。",
      price: "¥ 680",
      badge: "popular",
      img: "https://images.unsplash.com/photo-1561882468-9110d70d2a78?w=600&q=80&auto=format&fit=crop"
    },
    {
      name: "抹茶ラテ",
      desc: "宇治産の抹茶を使用。ほろ苦さと甘みのバランスが絶妙です。",
      price: "¥ 720",
      badge: "season",
      img: "https://images.unsplash.com/photo-1536256263959-770b48d82b0a?w=600&q=80&auto=format&fit=crop"
    },
    {
      name: "チャイティーラテ",
      desc: "スパイスを一から煮出した自家製チャイ。温かさが体に染みます。",
      price: "¥ 700",
      badge: "",
      img: "https://images.unsplash.com/photo-1570968915860-54d5c301fa9f?w=600&q=80&auto=format&fit=crop"
    }
  ],
  "スイーツ": [
    {
      name: "本日のケーキ",
      desc: "毎日パティシエが手作り。季節のフルーツを使ったショートケーキ他。",
      price: "¥ 580〜",
      badge: "season",
      img: "https://images.unsplash.com/photo-1565958011703-44f9829ba187?w=600&q=80&auto=format&fit=crop"
    },
    {
      name: "スコーン（2個）",
      desc: "外はサクッ、中はふっくら。クロテッドクリームとジャム添え。",
      price: "¥ 520",
      badge: "popular",
      img: "https://images.unsplash.com/photo-1558961363-fa8fdf82db35?w=600&q=80&auto=format&fit=crop"
    },
    {
      name: "ガトーショコラ",
      desc: "ベルギーチョコレート使用。濃厚でほろ苦い大人の一皿。",
      price: "¥ 620",
      badge: "new",
      img: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=600&q=80&auto=format&fit=crop"
    }
  ],
  "ランチ": [
    {
      name: "本日のプレートランチ",
      desc: "地元野菜のおかず3種＋スープ＋パン。毎日内容が変わります。",
      price: "¥ 1,200",
      badge: "popular",
      img: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=600&q=80&auto=format&fit=crop"
    },
    {
      name: "アボカドトースト",
      desc: "自家製サワードウブレッドに国産アボカドと温泉卵。",
      price: "¥ 980",
      badge: "new",
      img: "https://images.unsplash.com/photo-1588137378633-dea1336ce1e2?w=600&q=80&auto=format&fit=crop"
    },
    {
      name: "スープ & パンセット",
      desc: "季節の野菜たっぷりのポタージュと自家製パン2種のセット。",
      price: "¥ 860",
      badge: "",
      img: "https://images.unsplash.com/photo-1547592166-23ac45744acd?w=600&q=80&auto=format&fit=crop"
    }
  ]
};

/* ── @cms ギャラリー ─────────────────────────────────────────── */
const GALLERY_DATA = [
  {
    img: "https://images.unsplash.com/photo-1554118811-1e0d58224f24?w=900&q=80&auto=format&fit=crop",
    alt: "店内の様子",
    large: true   /* large: true で2倍サイズになる */
  },
  {
    img: "https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=600&q=80&auto=format&fit=crop",
    alt: "コーヒーを淹れる"
  },
  {
    img: "https://images.unsplash.com/photo-1565958011703-44f9829ba187?w=600&q=80&auto=format&fit=crop",
    alt: "ケーキ"
  },
  {
    img: "https://images.unsplash.com/photo-1558961363-fa8fdf82db35?w=600&q=80&auto=format&fit=crop",
    alt: "スコーン"
  },
  {
    img: "https://images.unsplash.com/photo-1442975631134-6f1e0e8ddf39?w=600&q=80&auto=format&fit=crop",
    alt: "テラス席"
  },
  {
    img: "https://images.unsplash.com/photo-1517231925375-bf2cb42917a5?w=600&q=80&auto=format&fit=crop",
    alt: "ラテアート"
  }
];

/* ── @cms ニュース ──────────────────────────────────────────── */
const NEWS_DATA = [
  {
    date: "2025.07.12",
    tag: "新メニュー",
    tagClass: "tag-menu",
    title: "【夏季限定】フローズン抹茶フラッペが登場しました"
  },
  {
    date: "2025.07.05",
    tag: "イベント",
    tagClass: "tag-event",
    title: "7月20日（日）｜ラテアート体験ワークショップを開催します"
  },
  {
    date: "2025.06.28",
    tag: "お知らせ",
    tagClass: "tag-info",
    title: "7月・8月の営業時間変更のご案内（夏季延長営業）"
  },
  {
    date: "2025.06.20",
    tag: "季節メニュー",
    tagClass: "tag-season",
    title: "旬のブルーベリーを使ったタルトが入荷しました"
  },
  {
    date: "2025.06.10",
    tag: "お知らせ",
    tagClass: "tag-info",
    title: "テラス席のリニューアルが完了しました。開放感がさらにアップ！"
  }
];
