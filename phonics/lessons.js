// build.py が lessons_data.py から作る。直接 直さない。
const DATA = {
 "words": {
  "alligator": {
   "pic": "🐊",
   "ipa": "/ˈæləˌɡeɪtər/",
   "mean": "わに",
   "file": "alligator"
  },
  "ant": {
   "pic": "🐜",
   "ipa": "/ˈænt/",
   "mean": "あり",
   "file": "ant"
  },
  "apple": {
   "pic": "🍎",
   "ipa": "/ˈæpəl/",
   "mean": "りんご",
   "file": "apple"
  },
  "arm": {
   "pic": "💪",
   "ipa": "/ˈɑrm/",
   "mean": "うで",
   "file": "arm"
  },
  "astronaut": {
   "pic": "👩‍🚀",
   "ipa": "/ˈæstrəˌnɔt/",
   "mean": "うちゅうひこうし",
   "file": "astronaut"
  },
  "axe": {
   "pic": "🪓",
   "ipa": "/ˈæks/",
   "mean": "おの",
   "file": "axe"
  },
  "bag": {
   "pic": "👜",
   "ipa": "/ˈbæɡ/",
   "mean": "かばん",
   "file": "bag"
  },
  "ball": {
   "pic": "⚽",
   "ipa": "/ˈbɔl/",
   "mean": "ボール",
   "file": "ball"
  },
  "banana": {
   "pic": "🍌",
   "ipa": "/bəˈnænə/",
   "mean": "バナナ",
   "file": "banana"
  },
  "barbecue": {
   "pic": "🍖",
   "ipa": "/ˈbɑrbɪˌkju/",
   "mean": "バーベキュー",
   "file": "barbecue"
  },
  "bath": {
   "pic": "🛁",
   "ipa": "/ˈbæθ/",
   "mean": "おふろ",
   "file": "bath"
  },
  "bear": {
   "pic": "🐻",
   "ipa": "/ˈbɛr/",
   "mean": "くま",
   "file": "bear"
  },
  "bed": {
   "pic": "🛏️",
   "ipa": "/ˈbɛd/",
   "mean": "ベッド",
   "file": "bed"
  },
  "bee": {
   "pic": "🐝",
   "ipa": "/ˈbi/",
   "mean": "はち",
   "file": "bee"
  },
  "bike": {
   "pic": "🚲",
   "ipa": "/ˈbaɪk/",
   "mean": "じてんしゃ",
   "file": "bike"
  },
  "boat": {
   "pic": "🚣",
   "ipa": "/ˈboʊt/",
   "mean": "ボート",
   "file": "boat"
  },
  "book": {
   "pic": "📖",
   "ipa": "/ˈbʊk/",
   "mean": "ほん",
   "file": "book"
  },
  "boot": {
   "pic": "👢",
   "ipa": "/ˈbut/",
   "mean": "ブーツ",
   "file": "boot"
  },
  "box": {
   "pic": "📦",
   "ipa": "/ˈbɑks/",
   "mean": "はこ",
   "file": "box"
  },
  "boy": {
   "pic": "👦",
   "ipa": "/ˈbɔɪ/",
   "mean": "おとこのこ",
   "file": "boy"
  },
  "broom": {
   "pic": "🧹",
   "ipa": "/ˈbrum/",
   "mean": "ほうき",
   "file": "broom"
  },
  "brother": {
   "pic": "👦",
   "ipa": "/ˈbrʌðər/",
   "mean": "おにいさん・おとうと",
   "file": "brother"
  },
  "bug": {
   "pic": "🪲",
   "ipa": "/ˈbʌɡ/",
   "mean": "むし（てんとうむし）",
   "file": "bug"
  },
  "bus": {
   "pic": "🚌",
   "ipa": "/ˈbʌs/",
   "mean": "バス",
   "file": "bus"
  },
  "butter": {
   "pic": "🧈",
   "ipa": "/ˈbʌtər/",
   "mean": "バター",
   "file": "butter"
  },
  "cake": {
   "pic": "🍰",
   "ipa": "/ˈkeɪk/",
   "mean": "ケーキ",
   "file": "cake"
  },
  "car": {
   "pic": "🚗",
   "ipa": "/ˈkɑr/",
   "mean": "くるま",
   "file": "car"
  },
  "cart": {
   "pic": "🛒",
   "ipa": "/ˈkɑrt/",
   "mean": "カート",
   "file": "cart"
  },
  "cat": {
   "pic": "🐱",
   "ipa": "/ˈkæt/",
   "mean": "ねこ",
   "file": "cat"
  },
  "chain": {
   "pic": "⛓️",
   "ipa": "/ˈtʃeɪn/",
   "mean": "くさり",
   "file": "chain"
  },
  "chair": {
   "pic": "🪑",
   "ipa": "/ˈtʃɛr/",
   "mean": "いす",
   "file": "chair"
  },
  "cheese": {
   "pic": "🧀",
   "ipa": "/ˈtʃiz/",
   "mean": "チーズ",
   "file": "cheese"
  },
  "cherry": {
   "pic": "🍒",
   "ipa": "/ˈtʃɛri/",
   "mean": "さくらんぼ",
   "file": "cherry"
  },
  "chick": {
   "pic": "🐤",
   "ipa": "/ˈtʃɪk/",
   "mean": "ひよこ",
   "file": "chick"
  },
  "chicken": {
   "pic": "🐓",
   "ipa": "/ˈtʃɪkɪn/",
   "mean": "にわとり",
   "file": "chicken"
  },
  "chocolate": {
   "pic": "🍫",
   "ipa": "/ˈtʃɔklət/",
   "mean": "チョコレート",
   "file": "chocolate"
  },
  "chopsticks": {
   "pic": "🥢",
   "ipa": "/ˈtʃɑpˌstɪks/",
   "mean": "おはし",
   "file": "chopsticks"
  },
  "church": {
   "pic": "⛪",
   "ipa": "/ˈtʃɜrtʃ/",
   "mean": "きょうかい",
   "file": "church"
  },
  "clock": {
   "pic": "🕰️",
   "ipa": "/ˈklɑk/",
   "mean": "とけい",
   "file": "clock"
  },
  "cloud": {
   "pic": "☁️",
   "ipa": "/ˈklaʊd/",
   "mean": "くも",
   "file": "cloud"
  },
  "clown": {
   "pic": "🤡",
   "ipa": "/ˈklaʊn/",
   "mean": "ピエロ",
   "file": "clown"
  },
  "club": {
   "pic": "♣️",
   "ipa": "/ˈklʌb/",
   "mean": "クラブ（クローバー）",
   "file": "club"
  },
  "coat": {
   "pic": "🧥",
   "ipa": "/ˈkoʊt/",
   "mean": "コート",
   "file": "coat"
  },
  "coin": {
   "pic": "🪙",
   "ipa": "/ˈkɔɪn/",
   "mean": "コイン",
   "file": "coin"
  },
  "computer": {
   "pic": "💻",
   "ipa": "/kəmˈpjutər/",
   "mean": "コンピューター",
   "file": "computer"
  },
  "cook": {
   "pic": "🧑‍🍳",
   "ipa": "/ˈkʊk/",
   "mean": "コック",
   "file": "cook"
  },
  "cookie": {
   "pic": "🍪",
   "ipa": "/ˈkʊki/",
   "mean": "クッキー",
   "file": "cookie"
  },
  "corn": {
   "pic": "🌽",
   "ipa": "/ˈkɔrn/",
   "mean": "とうもろこし",
   "file": "corn"
  },
  "couch": {
   "pic": "🛋️",
   "ipa": "/ˈkaʊtʃ/",
   "mean": "ソファ",
   "file": "couch"
  },
  "cow": {
   "pic": "🐄",
   "ipa": "/ˈkaʊ/",
   "mean": "うし",
   "file": "cow"
  },
  "cucumber": {
   "pic": "🥒",
   "ipa": "/ˈkjuˌkʌmbər/",
   "mean": "きゅうり",
   "file": "cucumber"
  },
  "cup": {
   "pic": "🥤",
   "ipa": "/ˈkʌp/",
   "mean": "コップ",
   "file": "cup"
  },
  "cute": {
   "pic": "🥰",
   "ipa": "/ˈkjut/",
   "mean": "かわいい",
   "file": "cute"
  },
  "deer": {
   "pic": "🦌",
   "ipa": "/ˈdɪr/",
   "mean": "しか",
   "file": "deer"
  },
  "diamond": {
   "pic": "♦️",
   "ipa": "/ˈdaɪmənd/",
   "mean": "ダイヤ",
   "file": "diamond"
  },
  "dice": {
   "pic": "🎲",
   "ipa": "/ˈdaɪs/",
   "mean": "サイコロ",
   "file": "dice"
  },
  "dinosaur": {
   "pic": "🦕",
   "ipa": "/ˈdaɪnəˌsɔr/",
   "mean": "きょうりゅう",
   "file": "dinosaur"
  },
  "dog": {
   "pic": "🐶",
   "ipa": "/ˈdɔɡ/",
   "mean": "いぬ",
   "file": "dog"
  },
  "dolphin": {
   "pic": "🐬",
   "ipa": "/ˈdɑlfɪn/",
   "mean": "イルカ",
   "file": "dolphin"
  },
  "door": {
   "pic": "🚪",
   "ipa": "/ˈdɔr/",
   "mean": "ドア",
   "file": "door"
  },
  "doughnut": {
   "pic": "🍩",
   "ipa": "/ˈdoʊˌnʌt/",
   "mean": "ドーナツ",
   "file": "doughnut"
  },
  "drum": {
   "pic": "🥁",
   "ipa": "/ˈdrʌm/",
   "mean": "たいこ",
   "file": "drum"
  },
  "duck": {
   "pic": "🦆",
   "ipa": "/ˈdʌk/",
   "mean": "あひる",
   "file": "duck"
  },
  "egg": {
   "pic": "🥚",
   "ipa": "/ˈɛɡ/",
   "mean": "たまご",
   "file": "egg"
  },
  "elephant": {
   "pic": "🐘",
   "ipa": "/ˈɛləfənt/",
   "mean": "ぞう",
   "file": "elephant"
  },
  "elevator": {
   "pic": "🛗",
   "ipa": "/ˈɛləˌveɪtər/",
   "mean": "エレベーター",
   "file": "elevator"
  },
  "elf": {
   "pic": "🧝",
   "ipa": "/ˈɛlf/",
   "mean": "エルフ（こびと）",
   "file": "elf"
  },
  "fan": {
   "pic": "🪭",
   "ipa": "/ˈfæn/",
   "mean": "せんす",
   "file": "fan"
  },
  "father": {
   "pic": "👨",
   "ipa": "/ˈfɑðər/",
   "mean": "おとうさん",
   "file": "father"
  },
  "feather": {
   "pic": "🪶",
   "ipa": "/ˈfɛðər/",
   "mean": "はね",
   "file": "feather"
  },
  "feet": {
   "pic": "👣",
   "ipa": "/ˈfit/",
   "mean": "あし（りょうあし）",
   "file": "feet"
  },
  "fire": {
   "pic": "🔥",
   "ipa": "/ˈfaɪər/",
   "mean": "ひ",
   "file": "fire"
  },
  "fish": {
   "pic": "🐟",
   "ipa": "/ˈfɪʃ/",
   "mean": "さかな",
   "file": "fish"
  },
  "five": {
   "pic": "5",
   "ipa": "/ˈfaɪv/",
   "mean": "ご",
   "file": "five"
  },
  "flower": {
   "pic": "🌸",
   "ipa": "/ˈflaʊər/",
   "mean": "はな",
   "file": "flower"
  },
  "food": {
   "pic": "🍱",
   "ipa": "/ˈfud/",
   "mean": "たべもの",
   "file": "food"
  },
  "foot": {
   "pic": "🦶",
   "ipa": "/ˈfʊt/",
   "mean": "あし",
   "file": "foot"
  },
  "football": {
   "pic": "🏈",
   "ipa": "/ˈfʊtˌbɔl/",
   "mean": "フットボール",
   "file": "football"
  },
  "fork": {
   "pic": "🍴",
   "ipa": "/ˈfɔrk/",
   "mean": "フォーク",
   "file": "fork"
  },
  "four": {
   "pic": "4",
   "ipa": "/ˈfɔr/",
   "mean": "よん",
   "file": "four"
  },
  "fox": {
   "pic": "🦊",
   "ipa": "/ˈfɑks/",
   "mean": "きつね",
   "file": "fox"
  },
  "fries": {
   "pic": "🍟",
   "ipa": "/ˈfraɪz/",
   "mean": "フライドポテト",
   "file": "fries"
  },
  "frog": {
   "pic": "🐸",
   "ipa": "/ˈfrɔɡ/",
   "mean": "かえる",
   "file": "frog"
  },
  "game": {
   "pic": "🎮",
   "ipa": "/ˈɡeɪm/",
   "mean": "ゲーム",
   "file": "game"
  },
  "ghost": {
   "pic": "👻",
   "ipa": "/ˈɡoʊst/",
   "mean": "おばけ",
   "file": "ghost"
  },
  "gift": {
   "pic": "🎁",
   "ipa": "/ˈɡɪft/",
   "mean": "プレゼント",
   "file": "gift"
  },
  "glasses": {
   "pic": "👓",
   "ipa": "/ˈɡlæsɪz/",
   "mean": "めがね",
   "file": "glasses"
  },
  "goat": {
   "pic": "🐐",
   "ipa": "/ˈɡoʊt/",
   "mean": "やぎ",
   "file": "goat"
  },
  "gorilla": {
   "pic": "🦍",
   "ipa": "/ɡəˈrɪlə/",
   "mean": "ゴリラ",
   "file": "gorilla"
  },
  "grandmother": {
   "pic": "👵",
   "ipa": "/ˈɡrænˌmʌðər/",
   "mean": "おばあさん",
   "file": "grandmother"
  },
  "grapes": {
   "pic": "🍇",
   "ipa": "/ˈɡreɪps/",
   "mean": "ぶどう",
   "file": "grapes"
  },
  "guitar": {
   "pic": "🎸",
   "ipa": "/ɡɪˈtɑr/",
   "mean": "ギター",
   "file": "guitar"
  },
  "hamburger": {
   "pic": "🍔",
   "ipa": "/ˈhæmˌbɜrɡər/",
   "mean": "ハンバーガー",
   "file": "hamburger"
  },
  "hammer": {
   "pic": "🔨",
   "ipa": "/ˈhæmər/",
   "mean": "かなづち",
   "file": "hammer"
  },
  "hand": {
   "pic": "✋",
   "ipa": "/ˈhænd/",
   "mean": "て",
   "file": "hand"
  },
  "hat": {
   "pic": "🎩",
   "ipa": "/ˈhæt/",
   "mean": "ぼうし",
   "file": "hat"
  },
  "heart": {
   "pic": "♥️",
   "ipa": "/ˈhɑrt/",
   "mean": "ハート",
   "file": "heart"
  },
  "helicopter": {
   "pic": "🚁",
   "ipa": "/ˈhɛlɪˌkɑptər/",
   "mean": "ヘリコプター",
   "file": "helicopter"
  },
  "hen": {
   "pic": "🐔",
   "ipa": "/ˈhɛn/",
   "mean": "めんどり",
   "file": "hen"
  },
  "hook": {
   "pic": "🪝",
   "ipa": "/ˈhʊk/",
   "mean": "フック",
   "file": "hook"
  },
  "horse": {
   "pic": "🐴",
   "ipa": "/ˈhɔrs/",
   "mean": "うま",
   "file": "horse"
  },
  "house": {
   "pic": "🏠",
   "ipa": "/ˈhaʊs/",
   "mean": "いえ",
   "file": "house"
  },
  "ice": {
   "pic": "🧊",
   "ipa": "/ˈaɪs/",
   "mean": "こおり",
   "file": "ice"
  },
  "iguana": {
   "pic": "🦎",
   "ipa": "/ɪˈɡwɑnə/",
   "mean": "イグアナ",
   "file": "iguana"
  },
  "ill": {
   "pic": "🤒",
   "ipa": "/ˈɪl/",
   "mean": "びょうき",
   "file": "ill"
  },
  "ink": {
   "pic": "🖋️",
   "ipa": "/ˈɪŋk/",
   "mean": "インク",
   "file": "ink"
  },
  "insect": {
   "pic": "🐛",
   "ipa": "/ˈɪnˌsɛkt/",
   "mean": "むし",
   "file": "insect"
  },
  "jack": {
   "pic": "card:J♠",
   "ipa": "/ˈdʒæk/",
   "mean": "ジャック（トランプ）",
   "file": "jack"
  },
  "jacket": {
   "pic": "🧥",
   "ipa": "/ˈdʒækɪt/",
   "mean": "うわぎ",
   "file": "jacket"
  },
  "jar": {
   "pic": "🫙",
   "ipa": "/ˈdʒɑr/",
   "mean": "びん",
   "file": "jar"
  },
  "jellyfish": {
   "pic": "🪼",
   "ipa": "/ˈdʒɛliˌfɪʃ/",
   "mean": "くらげ",
   "file": "jellyfish"
  },
  "jet": {
   "pic": "✈️",
   "ipa": "/ˈdʒɛt/",
   "mean": "ジェットき",
   "file": "jet"
  },
  "joker": {
   "pic": "🃏",
   "ipa": "/ˈdʒoʊkər/",
   "mean": "ジョーカー",
   "file": "joker"
  },
  "juice": {
   "pic": "🧃",
   "ipa": "/ˈdʒus/",
   "mean": "ジュース",
   "file": "juice"
  },
  "kangaroo": {
   "pic": "🦘",
   "ipa": "/ˌkæŋɡəˈru/",
   "mean": "カンガルー",
   "file": "kangaroo"
  },
  "key": {
   "pic": "🔑",
   "ipa": "/ˈki/",
   "mean": "かぎ",
   "file": "key"
  },
  "kid": {
   "pic": "🧒",
   "ipa": "/ˈkɪd/",
   "mean": "こども",
   "file": "kid"
  },
  "king": {
   "pic": "card:K♦",
   "ipa": "/ˈkɪŋ/",
   "mean": "キング（おうさま）",
   "file": "king"
  },
  "kite": {
   "pic": "🪁",
   "ipa": "/ˈkaɪt/",
   "mean": "たこ（あげる たこ）",
   "file": "kite"
  },
  "ladder": {
   "pic": "🪜",
   "ipa": "/ˈlædər/",
   "mean": "はしご",
   "file": "ladder"
  },
  "ladybug": {
   "pic": "🐞",
   "ipa": "/ˈleɪdiˌbʌɡ/",
   "mean": "てんとうむし",
   "file": "ladybug"
  },
  "leaf": {
   "pic": "🍃",
   "ipa": "/ˈlif/",
   "mean": "はっぱ",
   "file": "leaf"
  },
  "leg": {
   "pic": "🦵",
   "ipa": "/ˈlɛɡ/",
   "mean": "あし",
   "file": "leg"
  },
  "lemon": {
   "pic": "🍋",
   "ipa": "/ˈlɛmən/",
   "mean": "レモン",
   "file": "lemon"
  },
  "letter": {
   "pic": "✉️",
   "ipa": "/ˈlɛtər/",
   "mean": "てがみ",
   "file": "letter"
  },
  "lion": {
   "pic": "🦁",
   "ipa": "/ˈlaɪən/",
   "mean": "ライオン",
   "file": "lion"
  },
  "lips": {
   "pic": "👄",
   "ipa": "/ˈlɪps/",
   "mean": "くちびる",
   "file": "lips"
  },
  "lock": {
   "pic": "🔒",
   "ipa": "/ˈlɑk/",
   "mean": "かぎ（じょう）",
   "file": "lock"
  },
  "log": {
   "pic": "🪵",
   "ipa": "/ˈlɔɡ/",
   "mean": "まるた",
   "file": "log"
  },
  "lollipop": {
   "pic": "🍭",
   "ipa": "/ˈlɑliˌpɑp/",
   "mean": "ぺろぺろキャンディ",
   "file": "lollipop"
  },
  "mail": {
   "pic": "📬",
   "ipa": "/ˈmeɪl/",
   "mean": "ゆうびん",
   "file": "mail"
  },
  "mango": {
   "pic": "🥭",
   "ipa": "/ˈmæŋɡoʊ/",
   "mean": "マンゴー",
   "file": "mango"
  },
  "map": {
   "pic": "🗺️",
   "ipa": "/ˈmæp/",
   "mean": "ちず",
   "file": "map"
  },
  "mask": {
   "pic": "😷",
   "ipa": "/ˈmæsk/",
   "mean": "マスク",
   "file": "mask"
  },
  "milk": {
   "pic": "🥛",
   "ipa": "/ˈmɪlk/",
   "mean": "ぎゅうにゅう",
   "file": "milk"
  },
  "monkey": {
   "pic": "🐵",
   "ipa": "/ˈmʌŋki/",
   "mean": "さる",
   "file": "monkey"
  },
  "moon": {
   "pic": "🌙",
   "ipa": "/ˈmun/",
   "mean": "つき",
   "file": "moon"
  },
  "mother": {
   "pic": "👩",
   "ipa": "/ˈmʌðər/",
   "mean": "おかあさん",
   "file": "mother"
  },
  "mouse": {
   "pic": "🐭",
   "ipa": "/ˈmaʊs/",
   "mean": "ねずみ",
   "file": "mouse"
  },
  "mouth": {
   "pic": "👄",
   "ipa": "/ˈmaʊθ/",
   "mean": "くち",
   "file": "mouth"
  },
  "mushroom": {
   "pic": "🍄",
   "ipa": "/ˈmʌʃrum/",
   "mean": "きのこ",
   "file": "mushroom"
  },
  "music": {
   "pic": "🎵",
   "ipa": "/ˈmjuzɪk/",
   "mean": "おんがく",
   "file": "music"
  },
  "nail": {
   "pic": "💅",
   "ipa": "/ˈneɪl/",
   "mean": "つめ",
   "file": "nail"
  },
  "nap": {
   "pic": "😴",
   "ipa": "/ˈnæp/",
   "mean": "ひるね",
   "file": "nap"
  },
  "nest": {
   "pic": "🪺",
   "ipa": "/ˈnɛst/",
   "mean": "す（とりの いえ）",
   "file": "nest"
  },
  "net": {
   "pic": "🥅",
   "ipa": "/ˈnɛt/",
   "mean": "あみ",
   "file": "net"
  },
  "nine": {
   "pic": "9",
   "ipa": "/ˈnaɪn/",
   "mean": "きゅう",
   "file": "nine"
  },
  "noodles": {
   "pic": "🍜",
   "ipa": "/ˈnudəlz/",
   "mean": "めん",
   "file": "noodles"
  },
  "nose": {
   "pic": "👃",
   "ipa": "/ˈnoʊz/",
   "mean": "はな",
   "file": "nose"
  },
  "notebook": {
   "pic": "📓",
   "ipa": "/ˈnoʊtˌbʊk/",
   "mean": "ノート",
   "file": "notebook"
  },
  "nurse": {
   "pic": "🧑‍⚕️",
   "ipa": "/ˈnɜrs/",
   "mean": "かんごし",
   "file": "nurse"
  },
  "nut": {
   "pic": "🥜",
   "ipa": "/ˈnʌt/",
   "mean": "ナッツ",
   "file": "nut"
  },
  "octopus": {
   "pic": "🐙",
   "ipa": "/ˈɑktəpəs/",
   "mean": "たこ",
   "file": "octopus"
  },
  "oil": {
   "pic": "🛢️",
   "ipa": "/ˈɔɪl/",
   "mean": "あぶら",
   "file": "oil"
  },
  "orange": {
   "pic": "🍊",
   "ipa": "/ˈɔrɪndʒ/",
   "mean": "オレンジ",
   "file": "orange"
  },
  "otter": {
   "pic": "🦦",
   "ipa": "/ˈɑtər/",
   "mean": "かわうそ",
   "file": "otter"
  },
  "owl": {
   "pic": "🦉",
   "ipa": "/ˈaʊl/",
   "mean": "ふくろう",
   "file": "owl"
  },
  "ox": {
   "pic": "🐂",
   "ipa": "/ˈɑks/",
   "mean": "おうし",
   "file": "ox"
  },
  "paint": {
   "pic": "🎨",
   "ipa": "/ˈpeɪnt/",
   "mean": "えのぐ",
   "file": "paint"
  },
  "pan": {
   "pic": "🍳",
   "ipa": "/ˈpæn/",
   "mean": "フライパン",
   "file": "pan"
  },
  "panda": {
   "pic": "🐼",
   "ipa": "/ˈpændə/",
   "mean": "パンダ",
   "file": "panda"
  },
  "pear": {
   "pic": "🍐",
   "ipa": "/ˈpɛr/",
   "mean": "なし",
   "file": "pear"
  },
  "pen": {
   "pic": "🖊️",
   "ipa": "/ˈpɛn/",
   "mean": "ペン",
   "file": "pen"
  },
  "phone": {
   "pic": "📱",
   "ipa": "/ˈfoʊn/",
   "mean": "でんわ",
   "file": "phone"
  },
  "pie": {
   "pic": "🥧",
   "ipa": "/ˈpaɪ/",
   "mean": "パイ",
   "file": "pie"
  },
  "pig": {
   "pic": "🐷",
   "ipa": "/ˈpɪɡ/",
   "mean": "ぶた",
   "file": "pig"
  },
  "pin": {
   "pic": "📌",
   "ipa": "/ˈpɪn/",
   "mean": "ピン",
   "file": "pin"
  },
  "ping-pong": {
   "pic": "🏓",
   "ipa": "/ˈpɪŋˌpɑŋ/",
   "mean": "たっきゅう",
   "file": "ping-pong"
  },
  "pizza": {
   "pic": "🍕",
   "ipa": "/ˈpitsə/",
   "mean": "ピザ",
   "file": "pizza"
  },
  "point": {
   "pic": "👉",
   "ipa": "/ˈpɔɪnt/",
   "mean": "ゆびさす",
   "file": "point"
  },
  "popcorn": {
   "pic": "🍿",
   "ipa": "/ˈpɑpˌkɔrn/",
   "mean": "ポップコーン",
   "file": "popcorn"
  },
  "pot": {
   "pic": "🍲",
   "ipa": "/ˈpɑt/",
   "mean": "なべ",
   "file": "pot"
  },
  "queen": {
   "pic": "card:Q♥",
   "ipa": "/ˈkwin/",
   "mean": "クイーン（じょおう）",
   "file": "queen"
  },
  "question": {
   "pic": "❓",
   "ipa": "/ˈkwɛstʃən/",
   "mean": "しつもん",
   "file": "question"
  },
  "rabbit": {
   "pic": "🐰",
   "ipa": "/ˈræbɪt/",
   "mean": "うさぎ",
   "file": "rabbit"
  },
  "rain": {
   "pic": "🌧️",
   "ipa": "/ˈreɪn/",
   "mean": "あめ",
   "file": "rain"
  },
  "rat": {
   "pic": "🐀",
   "ipa": "/ˈræt/",
   "mean": "ねずみ",
   "file": "rat"
  },
  "rescue": {
   "pic": "🛟",
   "ipa": "/ˈrɛskju/",
   "mean": "たすける",
   "file": "rescue"
  },
  "rice": {
   "pic": "🍚",
   "ipa": "/ˈraɪs/",
   "mean": "ごはん",
   "file": "rice"
  },
  "ring": {
   "pic": "💍",
   "ipa": "/ˈrɪŋ/",
   "mean": "ゆびわ",
   "file": "ring"
  },
  "road": {
   "pic": "🛣️",
   "ipa": "/ˈroʊd/",
   "mean": "みち",
   "file": "road"
  },
  "robot": {
   "pic": "🤖",
   "ipa": "/ˈroʊˌbɑt/",
   "mean": "ロボット",
   "file": "robot"
  },
  "rock": {
   "pic": "🪨",
   "ipa": "/ˈrɑk/",
   "mean": "いわ",
   "file": "rock"
  },
  "rocket": {
   "pic": "🚀",
   "ipa": "/ˈrɑkɪt/",
   "mean": "ロケット",
   "file": "rocket"
  },
  "rose": {
   "pic": "🌹",
   "ipa": "/ˈroʊz/",
   "mean": "ばら",
   "file": "rose"
  },
  "sand": {
   "pic": "🏖️",
   "ipa": "/ˈsænd/",
   "mean": "すな",
   "file": "sand"
  },
  "saxophone": {
   "pic": "🎷",
   "ipa": "/ˈsæksəˌfoʊn/",
   "mean": "サックス",
   "file": "saxophone"
  },
  "scarf": {
   "pic": "🧣",
   "ipa": "/ˈskɑrf/",
   "mean": "マフラー",
   "file": "scarf"
  },
  "school": {
   "pic": "🏫",
   "ipa": "/ˈskul/",
   "mean": "がっこう",
   "file": "school"
  },
  "sea": {
   "pic": "🌊",
   "ipa": "/ˈsi/",
   "mean": "うみ",
   "file": "sea"
  },
  "seal": {
   "pic": "🦭",
   "ipa": "/ˈsil/",
   "mean": "あざらし",
   "file": "seal"
  },
  "shark": {
   "pic": "🦈",
   "ipa": "/ˈʃɑrk/",
   "mean": "さめ",
   "file": "shark"
  },
  "sheep": {
   "pic": "🐑",
   "ipa": "/ˈʃip/",
   "mean": "ひつじ",
   "file": "sheep"
  },
  "shell": {
   "pic": "🐚",
   "ipa": "/ˈʃɛl/",
   "mean": "かいがら",
   "file": "shell"
  },
  "ship": {
   "pic": "🚢",
   "ipa": "/ˈʃɪp/",
   "mean": "ふね",
   "file": "ship"
  },
  "shirt": {
   "pic": "👕",
   "ipa": "/ˈʃɜrt/",
   "mean": "シャツ",
   "file": "shirt"
  },
  "shoe": {
   "pic": "👟",
   "ipa": "/ˈʃu/",
   "mean": "くつ",
   "file": "shoe"
  },
  "sing": {
   "pic": "🎤",
   "ipa": "/ˈsɪŋ/",
   "mean": "うたう",
   "file": "sing"
  },
  "sister": {
   "pic": "👧",
   "ipa": "/ˈsɪstər/",
   "mean": "おねえさん・いもうと",
   "file": "sister"
  },
  "six": {
   "pic": "6",
   "ipa": "/ˈsɪks/",
   "mean": "ろく",
   "file": "six"
  },
  "slide": {
   "pic": "🛝",
   "ipa": "/ˈslaɪd/",
   "mean": "すべりだい",
   "file": "slide"
  },
  "snail": {
   "pic": "🐌",
   "ipa": "/ˈsneɪl/",
   "mean": "かたつむり",
   "file": "snail"
  },
  "snake": {
   "pic": "🐍",
   "ipa": "/ˈsneɪk/",
   "mean": "へび",
   "file": "snake"
  },
  "snow": {
   "pic": "❄️",
   "ipa": "/ˈsnoʊ/",
   "mean": "ゆき",
   "file": "snow"
  },
  "soap": {
   "pic": "🧼",
   "ipa": "/ˈsoʊp/",
   "mean": "せっけん",
   "file": "soap"
  },
  "sock": {
   "pic": "🧦",
   "ipa": "/ˈsɑk/",
   "mean": "くつした",
   "file": "sock"
  },
  "spade": {
   "pic": "♠️",
   "ipa": "/ˈspeɪd/",
   "mean": "スペード",
   "file": "spade"
  },
  "spider": {
   "pic": "🕷️",
   "ipa": "/ˈspaɪdər/",
   "mean": "くも（むし）",
   "file": "spider"
  },
  "spoon": {
   "pic": "🥄",
   "ipa": "/ˈspun/",
   "mean": "スプーン",
   "file": "spoon"
  },
  "squid": {
   "pic": "🦑",
   "ipa": "/ˈskwɪd/",
   "mean": "いか",
   "file": "squid"
  },
  "squirrel": {
   "pic": "🐿️",
   "ipa": "/ˈskwɜrəl/",
   "mean": "りす",
   "file": "squirrel"
  },
  "star": {
   "pic": "⭐",
   "ipa": "/ˈstɑr/",
   "mean": "ほし",
   "file": "star"
  },
  "storm": {
   "pic": "⛈️",
   "ipa": "/ˈstɔrm/",
   "mean": "あらし",
   "file": "storm"
  },
  "sun": {
   "pic": "☀️",
   "ipa": "/ˈsʌn/",
   "mean": "たいよう",
   "file": "sun"
  },
  "tap": {
   "pic": "🚰",
   "ipa": "/ˈtæp/",
   "mean": "じゃぐち",
   "file": "tap"
  },
  "taxi": {
   "pic": "🚕",
   "ipa": "/ˈtæksi/",
   "mean": "タクシー",
   "file": "taxi"
  },
  "tea": {
   "pic": "🍵",
   "ipa": "/ˈti/",
   "mean": "おちゃ",
   "file": "tea"
  },
  "ten": {
   "pic": "10",
   "ipa": "/ˈtɛn/",
   "mean": "じゅう",
   "file": "ten"
  },
  "tent": {
   "pic": "⛺",
   "ipa": "/ˈtɛnt/",
   "mean": "テント",
   "file": "tent"
  },
  "this": {
   "pic": "👇",
   "ipa": "/ˈðɪs/",
   "mean": "これ",
   "file": "this"
  },
  "thread": {
   "pic": "🧵",
   "ipa": "/ˈθrɛd/",
   "mean": "いと",
   "file": "thread"
  },
  "three": {
   "pic": "3",
   "ipa": "/ˈθri/",
   "mean": "さん",
   "file": "three"
  },
  "thumb": {
   "pic": "👍",
   "ipa": "/ˈθʌm/",
   "mean": "おやゆび",
   "file": "thumb"
  },
  "thunder": {
   "pic": "🌩️",
   "ipa": "/ˈθʌndər/",
   "mean": "かみなり",
   "file": "thunder"
  },
  "tie": {
   "pic": "👔",
   "ipa": "/ˈtaɪ/",
   "mean": "ネクタイ",
   "file": "tie"
  },
  "tiger": {
   "pic": "🐯",
   "ipa": "/ˈtaɪɡər/",
   "mean": "とら",
   "file": "tiger"
  },
  "toast": {
   "pic": "🍞",
   "ipa": "/ˈtoʊst/",
   "mean": "トースト",
   "file": "toast"
  },
  "toilet": {
   "pic": "🚽",
   "ipa": "/ˈtɔɪlət/",
   "mean": "トイレ",
   "file": "toilet"
  },
  "tomato": {
   "pic": "🍅",
   "ipa": "/təˈmeɪtoʊ/",
   "mean": "トマト",
   "file": "tomato"
  },
  "tooth": {
   "pic": "🦷",
   "ipa": "/ˈtuθ/",
   "mean": "は",
   "file": "tooth"
  },
  "toothbrush": {
   "pic": "🪥",
   "ipa": "/ˈtuθˌbrʌʃ/",
   "mean": "はブラシ",
   "file": "toothbrush"
  },
  "train": {
   "pic": "🚆",
   "ipa": "/ˈtreɪn/",
   "mean": "でんしゃ",
   "file": "train"
  },
  "tree": {
   "pic": "🌳",
   "ipa": "/ˈtri/",
   "mean": "き",
   "file": "tree"
  },
  "turtle": {
   "pic": "🐢",
   "ipa": "/ˈtɜrtəl/",
   "mean": "かめ",
   "file": "turtle"
  },
  "umbrella": {
   "pic": "☂️",
   "ipa": "/ʌmˈbrɛlə/",
   "mean": "かさ",
   "file": "umbrella"
  },
  "underwear": {
   "pic": "🩲",
   "ipa": "/ˈʌndərˌwɛr/",
   "mean": "したぎ",
   "file": "underwear"
  },
  "unhappy": {
   "pic": "😢",
   "ipa": "/ʌnˈhæpi/",
   "mean": "かなしい",
   "file": "unhappy"
  },
  "unicorn": {
   "pic": "🦄",
   "ipa": "/ˈjunɪˌkɔrn/",
   "mean": "ユニコーン",
   "file": "unicorn"
  },
  "up": {
   "pic": "⬆️",
   "ipa": "/ˈʌp/",
   "mean": "うえ",
   "file": "up"
  },
  "vampire": {
   "pic": "🧛",
   "ipa": "/ˈvæmˌpaɪər/",
   "mean": "きゅうけつき",
   "file": "vampire"
  },
  "van": {
   "pic": "🚐",
   "ipa": "/ˈvæn/",
   "mean": "ワゴンしゃ",
   "file": "van"
  },
  "vase": {
   "pic": "🏺",
   "ipa": "/ˈveɪs/",
   "mean": "かびん",
   "file": "vase"
  },
  "vegetables": {
   "pic": "🥦",
   "ipa": "/ˈvɛdʒtəbəlz/",
   "mean": "やさい",
   "file": "vegetables"
  },
  "vest": {
   "pic": "🦺",
   "ipa": "/ˈvɛst/",
   "mean": "ベスト",
   "file": "vest"
  },
  "violin": {
   "pic": "🎻",
   "ipa": "/ˌvaɪəˈlɪn/",
   "mean": "バイオリン",
   "file": "violin"
  },
  "volcano": {
   "pic": "🌋",
   "ipa": "/vɑlˈkeɪnoʊ/",
   "mean": "かざん",
   "file": "volcano"
  },
  "watch": {
   "pic": "⌚",
   "ipa": "/ˈwɑtʃ/",
   "mean": "うでどけい",
   "file": "watch"
  },
  "watermelon": {
   "pic": "🍉",
   "ipa": "/ˈwɔtərˌmɛlən/",
   "mean": "すいか",
   "file": "watermelon"
  },
  "web": {
   "pic": "🕸️",
   "ipa": "/ˈwɛb/",
   "mean": "くものす",
   "file": "web"
  },
  "whale": {
   "pic": "🐳",
   "ipa": "/ˈweɪl/",
   "mean": "くじら",
   "file": "whale"
  },
  "window": {
   "pic": "🪟",
   "ipa": "/ˈwɪndoʊ/",
   "mean": "まど",
   "file": "window"
  },
  "wing": {
   "pic": "🪽",
   "ipa": "/ˈwɪŋ/",
   "mean": "つばさ",
   "file": "wing"
  },
  "wolf": {
   "pic": "🐺",
   "ipa": "/ˈwʊlf/",
   "mean": "おおかみ",
   "file": "wolf"
  },
  "wood": {
   "pic": "🪵",
   "ipa": "/ˈwʊd/",
   "mean": "き（ざいもく）",
   "file": "wood"
  },
  "worm": {
   "pic": "🪱",
   "ipa": "/ˈwɜrm/",
   "mean": "みみず",
   "file": "worm"
  },
  "yacht": {
   "pic": "⛵",
   "ipa": "/ˈjɑt/",
   "mean": "ヨット",
   "file": "yacht"
  },
  "yarn": {
   "pic": "🧶",
   "ipa": "/ˈjɑrn/",
   "mean": "けいと",
   "file": "yarn"
  },
  "yawn": {
   "pic": "🥱",
   "ipa": "/ˈjɔn/",
   "mean": "あくび",
   "file": "yawn"
  },
  "yellow": {
   "pic": "🟨",
   "ipa": "/ˈjɛloʊ/",
   "mean": "きいろ",
   "file": "yellow"
  },
  "yen": {
   "pic": "💴",
   "ipa": "/ˈjɛn/",
   "mean": "えん（おかね）",
   "file": "yen"
  },
  "yo-yo": {
   "pic": "🪀",
   "ipa": "/ˈjoʊjoʊ/",
   "mean": "ヨーヨー",
   "file": "yo-yo"
  },
  "yoga": {
   "pic": "🧘",
   "ipa": "/ˈjoʊɡə/",
   "mean": "ヨガ",
   "file": "yoga"
  },
  "zebra": {
   "pic": "🦓",
   "ipa": "/ˈzibrə/",
   "mean": "しまうま",
   "file": "zebra"
  },
  "zero": {
   "pic": "0",
   "ipa": "/ˈzɪroʊ/",
   "mean": "ゼロ",
   "file": "zero"
  },
  "zip": {
   "pic": "🤐",
   "ipa": "/ˈzɪp/",
   "mean": "チャック（ファスナー）",
   "file": "zip"
  },
  "zombie": {
   "pic": "🧟",
   "ipa": "/ˈzɑmbi/",
   "mean": "ゾンビ",
   "file": "zombie"
  }
 },
 "lessons": [
  {
   "id": "s",
   "label": "s",
   "sub": null,
   "letters": "s",
   "g": 1,
   "mode": "start",
   "hold": true,
   "note": "「ス」ではなく、母音をつけずに「ssss」と息を出しつづけます。",
   "intro": [
    "sun",
    "snake",
    "sock",
    "six",
    "seal"
   ],
   "yes": [
    "sea",
    "soap",
    "sand",
    "spade"
   ],
   "no": [
    "cat",
    "moon",
    "fish"
   ],
   "src": "sun"
  },
  {
   "id": "a",
   "label": "a",
   "sub": null,
   "letters": "a",
   "g": 1,
   "mode": "start",
   "hold": false,
   "note": "「ア」と「エ」の間。口を横に大きく開けて短く「æ」。",
   "intro": [
    "ant",
    "apple",
    "alligator",
    "cat",
    "hat"
   ],
   "yes": [
    "axe",
    "astronaut",
    "ant"
   ],
   "no": [
    "egg",
    "sun",
    "pig"
   ],
   "src": "cat"
  },
  {
   "id": "t",
   "label": "t",
   "sub": null,
   "letters": "t",
   "g": 1,
   "mode": "start",
   "hold": false,
   "note": "舌先を上の歯ぐき（歯のすぐ後ろ）につけて、短く息だけ「t」。「ト」にしない。",
   "intro": [
    "tiger",
    "tent",
    "ten",
    "tomato",
    "turtle"
   ],
   "yes": [
    "taxi",
    "tooth",
    "tomato"
   ],
   "no": [
    "dog",
    "pig",
    "sun"
   ],
   "src": "ten"
  },
  {
   "id": "i",
   "label": "i",
   "sub": null,
   "letters": "i",
   "g": 1,
   "mode": "start",
   "hold": false,
   "note": "「イ」より口をゆるめて短く「ɪ」。「イー」と伸ばさない。",
   "intro": [
    "insect",
    "iguana",
    "ink",
    "pig",
    "six"
   ],
   "yes": [
    "ink",
    "insect",
    "ill"
   ],
   "no": [
    "apple",
    "sun",
    "bed"
   ],
   "src": "pig"
  },
  {
   "id": "p",
   "label": "p",
   "sub": null,
   "letters": "p",
   "g": 1,
   "mode": "start",
   "hold": false,
   "note": "くちびるを閉じて、ぱっと息だけ「p」。「プ」にしない。",
   "intro": [
    "pig",
    "pen",
    "panda",
    "pizza",
    "pear"
   ],
   "yes": [
    "pan",
    "pie",
    "popcorn"
   ],
   "no": [
    "bear",
    "sun",
    "moon"
   ],
   "src": "pen"
  },
  {
   "id": "n",
   "label": "n",
   "sub": null,
   "letters": "n",
   "g": 1,
   "mode": "start",
   "hold": true,
   "note": "舌先を上の歯ぐきにつけたまま、鼻から「nnnn」。",
   "intro": [
    "net",
    "nest",
    "nose",
    "nine",
    "nut"
   ],
   "yes": [
    "notebook",
    "noodles",
    "nurse"
   ],
   "no": [
    "map",
    "dog",
    "fish"
   ],
   "src": "net"
  },
  {
   "id": "ck",
   "label": "c k",
   "sub": null,
   "letters": "ck",
   "g": 2,
   "mode": "start",
   "hold": false,
   "note": "c と k は同じ音。舌の奥を上あごにつけて、短く息だけ「k」。単語の終わりの ck（duck、sock）も同じ音です。",
   "intro": [
    "cat",
    "cup",
    "kite",
    "king",
    "key"
   ],
   "yes": [
    "cake",
    "cow",
    "kangaroo",
    "club"
   ],
   "no": [
    "dog",
    "sun",
    "pig"
   ],
   "src": "kite"
  },
  {
   "id": "e",
   "label": "e",
   "sub": null,
   "letters": "e",
   "g": 2,
   "mode": "start",
   "hold": false,
   "note": "「エ」に近い短い音「ɛ」。",
   "intro": [
    "egg",
    "elephant",
    "elevator",
    "bed",
    "ten"
   ],
   "yes": [
    "elephant",
    "elf",
    "egg"
   ],
   "no": [
    "ant",
    "ink",
    "dog"
   ],
   "src": "bed"
  },
  {
   "id": "h",
   "label": "h",
   "sub": null,
   "letters": "h",
   "g": 2,
   "mode": "start",
   "hold": false,
   "note": "窓をくもらせるように「h」と息だけ。「ハ」にしない。",
   "intro": [
    "hat",
    "hen",
    "hand",
    "horse",
    "house"
   ],
   "yes": [
    "hamburger",
    "heart",
    "helicopter"
   ],
   "no": [
    "fish",
    "fan",
    "apple"
   ],
   "src": "hat"
  },
  {
   "id": "r",
   "label": "r",
   "sub": null,
   "letters": "r",
   "g": 2,
   "mode": "start",
   "hold": true,
   "note": "舌をどこにもつけず、少し奥に引いて「rrrr」。日本語の「ラ」とちがいます。",
   "intro": [
    "rabbit",
    "ring",
    "rock",
    "rain",
    "rose"
   ],
   "yes": [
    "rocket",
    "robot",
    "rice"
   ],
   "no": [
    "lion",
    "sun",
    "moon"
   ],
   "src": "rock"
  },
  {
   "id": "m",
   "label": "m",
   "sub": null,
   "letters": "m",
   "g": 2,
   "mode": "start",
   "hold": true,
   "note": "口を閉じて、ハミングのように「mmmm」。",
   "intro": [
    "map",
    "moon",
    "mouse",
    "milk",
    "monkey"
   ],
   "yes": [
    "mushroom",
    "mango",
    "mask"
   ],
   "no": [
    "nose",
    "sun",
    "dog"
   ],
   "src": "moon"
  },
  {
   "id": "d",
   "label": "d",
   "sub": null,
   "letters": "d",
   "g": 2,
   "mode": "start",
   "hold": false,
   "note": "舌先を上の歯ぐきにつけて、短く「d」。「ド」にしない。",
   "intro": [
    "dog",
    "duck",
    "door",
    "dolphin",
    "dinosaur"
   ],
   "yes": [
    "doughnut",
    "dice",
    "deer",
    "diamond"
   ],
   "no": [
    "tiger",
    "cat",
    "sun"
   ],
   "src": "dog"
  },
  {
   "id": "g",
   "label": "g",
   "sub": null,
   "letters": "g",
   "g": 3,
   "mode": "start",
   "hold": false,
   "note": "舌の奥を上あごにつけて、短く「g」。「グ」にしない。",
   "intro": [
    "goat",
    "gorilla",
    "gift",
    "guitar",
    "grapes"
   ],
   "yes": [
    "game",
    "ghost",
    "glasses"
   ],
   "no": [
    "cat",
    "duck",
    "king"
   ],
   "src": "goat"
  },
  {
   "id": "o",
   "label": "o",
   "sub": null,
   "letters": "o",
   "g": 3,
   "mode": "start",
   "hold": false,
   "note": "口を縦に大きく開けて「ɑ」。アメリカ英語では「ア」に近い音です。",
   "intro": [
    "octopus",
    "ox",
    "otter",
    "sock",
    "box"
   ],
   "yes": [
    "octopus",
    "otter",
    "ox"
   ],
   "no": [
    "umbrella",
    "apple",
    "moon"
   ],
   "src": "box"
  },
  {
   "id": "u",
   "label": "u",
   "sub": null,
   "letters": "u",
   "g": 3,
   "mode": "start",
   "hold": false,
   "note": "口をあまり開けずに、短く「ʌ」。「ア」に近い音です。",
   "intro": [
    "umbrella",
    "up",
    "unhappy",
    "cup",
    "bus"
   ],
   "yes": [
    "underwear",
    "up",
    "umbrella"
   ],
   "no": [
    "octopus",
    "apple",
    "egg"
   ],
   "src": "cup"
  },
  {
   "id": "l",
   "label": "l",
   "sub": null,
   "letters": "l",
   "g": 3,
   "mode": "start",
   "hold": true,
   "note": "舌先を上の歯ぐきにつけたまま「llll」。r とのちがいに気をつけます。",
   "intro": [
    "leg",
    "lion",
    "lemon",
    "leaf",
    "lollipop"
   ],
   "yes": [
    "ladybug",
    "ladder",
    "log"
   ],
   "no": [
    "rabbit",
    "moon",
    "sun"
   ],
   "src": "leg"
  },
  {
   "id": "f",
   "label": "f",
   "sub": null,
   "letters": "f",
   "g": 3,
   "mode": "start",
   "hold": true,
   "note": "上の歯を下くちびるに軽く当てて「ffff」と息を出します。「フ」にしない。",
   "intro": [
    "fish",
    "fan",
    "frog",
    "fox",
    "fire"
   ],
   "yes": [
    "feather",
    "fork",
    "football"
   ],
   "no": [
    "horse",
    "hat",
    "pig"
   ],
   "src": "fan"
  },
  {
   "id": "b",
   "label": "b",
   "sub": null,
   "letters": "b",
   "g": 3,
   "mode": "start",
   "hold": false,
   "note": "くちびるを閉じて、短く「b」。「ブ」にしない。",
   "intro": [
    "bed",
    "bus",
    "ball",
    "bag",
    "bear"
   ],
   "yes": [
    "banana",
    "bee",
    "boat"
   ],
   "no": [
    "van",
    "pig",
    "moon"
   ],
   "src": "bed"
  },
  {
   "id": "ai",
   "label": "ai",
   "sub": null,
   "letters": "ai",
   "g": 4,
   "mode": "has",
   "hold": false,
   "note": "2 文字で 1 つの音「eɪ」（エイ）。",
   "intro": [
    "rain",
    "snail",
    "train",
    "nail",
    "paint"
   ],
   "yes": [
    "chain",
    "mail",
    "cake"
   ],
   "no": [
    "tree",
    "boat",
    "moon"
   ],
   "src": "day"
  },
  {
   "id": "j",
   "label": "j",
   "sub": null,
   "letters": "j",
   "g": 4,
   "mode": "start",
   "hold": false,
   "note": "「ヂュ」の最初の音「dʒ」。短く言います。",
   "intro": [
    "jet",
    "juice",
    "jellyfish",
    "jack",
    "jar"
   ],
   "yes": [
    "jacket",
    "joker",
    "jet",
    "jack"
   ],
   "no": [
    "dog",
    "sun",
    "fish"
   ],
   "src": "jet"
  },
  {
   "id": "oa",
   "label": "oa",
   "sub": null,
   "letters": "oa",
   "g": 4,
   "mode": "has",
   "hold": false,
   "note": "2 文字で 1 つの音「oʊ」（オウ）。",
   "intro": [
    "boat",
    "goat",
    "coat",
    "soap",
    "road"
   ],
   "yes": [
    "toast",
    "phone",
    "snow"
   ],
   "no": [
    "cat",
    "tree",
    "moon"
   ],
   "src": "go"
  },
  {
   "id": "ie",
   "label": "ie",
   "sub": null,
   "letters": "ie",
   "g": 4,
   "mode": "has",
   "hold": false,
   "note": "2 文字で 1 つの音「aɪ」（アイ）。",
   "intro": [
    "pie",
    "tie",
    "fries",
    "kite",
    "bike"
   ],
   "yes": [
    "ice",
    "nine",
    "slide",
    "five"
   ],
   "no": [
    "cat",
    "bee",
    "boat"
   ],
   "src": "pie"
  },
  {
   "id": "ee",
   "label": "ee",
   "sub": null,
   "letters": "ee",
   "g": 4,
   "mode": "has",
   "hold": true,
   "note": "2 文字で 1 つの音「i」（イー）。口を横に引きます。",
   "intro": [
    "tree",
    "bee",
    "feet",
    "sheep",
    "cheese"
   ],
   "yes": [
    "key",
    "tea",
    "three"
   ],
   "no": [
    "pie",
    "boat",
    "cat"
   ],
   "src": "feet"
  },
  {
   "id": "or",
   "label": "or",
   "sub": null,
   "letters": "or",
   "g": 4,
   "mode": "has",
   "hold": false,
   "note": "2 文字で 1 つの音「ɔr」。「オー」と言いながら舌を奥に引きます。",
   "intro": [
    "fork",
    "corn",
    "horse",
    "popcorn",
    "orange"
   ],
   "yes": [
    "door",
    "four",
    "storm"
   ],
   "no": [
    "car",
    "bee",
    "cat"
   ],
   "src": "four"
  },
  {
   "id": "z",
   "label": "z",
   "sub": null,
   "letters": "z",
   "g": 5,
   "mode": "start",
   "hold": true,
   "note": "s の口のまま声を出して「zzzz」（はちの音）。",
   "intro": [
    "zebra",
    "zero",
    "zombie"
   ],
   "yes": [
    "zebra",
    "zero",
    "zombie"
   ],
   "no": [
    "sun",
    "bee",
    "cat"
   ],
   "src": "zoo"
  },
  {
   "id": "w",
   "label": "w",
   "sub": null,
   "letters": "w",
   "g": 5,
   "mode": "start",
   "hold": false,
   "note": "くちびるを丸くつき出してから「w」。",
   "intro": [
    "web",
    "window",
    "watch",
    "whale",
    "wolf"
   ],
   "yes": [
    "watermelon",
    "worm",
    "wing"
   ],
   "no": [
    "van",
    "moon",
    "egg"
   ],
   "src": "web"
  },
  {
   "id": "ng",
   "label": "ng",
   "sub": null,
   "letters": "ng",
   "g": 5,
   "mode": "has",
   "hold": true,
   "note": "単語の終わりに出る鼻の音「ŋ」。舌の奥を上につけて鼻から。「グ」は言いません。",
   "intro": [
    "king",
    "ring",
    "wing",
    "sing"
   ],
   "yes": [
    "ping-pong",
    "sing",
    "ring"
   ],
   "no": [
    "pin",
    "sun",
    "dog"
   ],
   "src": "king"
  },
  {
   "id": "v",
   "label": "v",
   "sub": null,
   "letters": "v",
   "g": 5,
   "mode": "start",
   "hold": true,
   "note": "f の口のまま声を出して「vvvv」。b とちがい、くちびるを閉じません。",
   "intro": [
    "van",
    "vest",
    "violin",
    "volcano",
    "vase"
   ],
   "yes": [
    "vampire",
    "violin",
    "vegetables"
   ],
   "no": [
    "bus",
    "bed",
    "fish"
   ],
   "src": "van"
  },
  {
   "id": "oo_s",
   "label": "oo",
   "sub": "みじかい",
   "letters": "oo",
   "g": 5,
   "mode": "has",
   "hold": false,
   "note": "短い「ʊ」（ウ）。口の力をぬいて短く。",
   "intro": [
    "book",
    "foot",
    "cook",
    "wood",
    "hook"
   ],
   "yes": [
    "cookie",
    "wolf",
    "hook"
   ],
   "no": [
    "moon",
    "cat",
    "bee"
   ],
   "src": "book"
  },
  {
   "id": "oo_l",
   "label": "oo",
   "sub": "ながい",
   "letters": "oo",
   "g": 5,
   "mode": "has",
   "hold": true,
   "note": "長い「u」（ウー）。くちびるを丸くつき出します。",
   "intro": [
    "moon",
    "spoon",
    "food",
    "boot"
   ],
   "yes": [
    "tooth",
    "broom",
    "school"
   ],
   "no": [
    "book",
    "cat",
    "boat"
   ],
   "src": "boot"
  },
  {
   "id": "y",
   "label": "y",
   "sub": null,
   "letters": "y",
   "g": 6,
   "mode": "start",
   "hold": false,
   "note": "「ヤ」の最初の音（発音記号では j。文字 j の音ではありません）。短く言います。",
   "intro": [
    "yo-yo",
    "yellow",
    "yacht",
    "yarn"
   ],
   "yes": [
    "yawn",
    "yen",
    "yoga"
   ],
   "no": [
    "jet",
    "egg",
    "moon"
   ],
   "src": "yarn"
  },
  {
   "id": "x",
   "label": "x",
   "sub": null,
   "letters": "x",
   "g": 6,
   "mode": "has",
   "hold": false,
   "note": "k と s をつなげた「ks」。単語の終わりによく出ます。",
   "intro": [
    "box",
    "fox",
    "six",
    "ox",
    "axe"
   ],
   "yes": [
    "taxi",
    "saxophone",
    "fox"
   ],
   "no": [
    "sock",
    "bus",
    "cat"
   ],
   "src": "box"
  },
  {
   "id": "ch",
   "label": "ch",
   "sub": null,
   "letters": "ch",
   "g": 6,
   "mode": "start",
   "hold": false,
   "note": "2 文字で 1 つの音「tʃ」（チ）。短く言います。",
   "intro": [
    "chair",
    "cheese",
    "chick",
    "chopsticks",
    "cherry"
   ],
   "yes": [
    "chicken",
    "chocolate",
    "church"
   ],
   "no": [
    "ship",
    "sun",
    "cat"
   ],
   "src": "chick"
  },
  {
   "id": "sh",
   "label": "sh",
   "sub": null,
   "letters": "sh",
   "g": 6,
   "mode": "has",
   "hold": true,
   "note": "2 文字で 1 つの音「ʃ」。「しーっ」と静かにさせるときの音。",
   "intro": [
    "ship",
    "shoe",
    "shell",
    "sheep",
    "fish"
   ],
   "yes": [
    "shirt",
    "shark",
    "toothbrush"
   ],
   "no": [
    "chair",
    "sun",
    "sock"
   ],
   "src": "ship"
  },
  {
   "id": "th_v",
   "label": "th",
   "sub": "こえあり",
   "letters": "th",
   "g": 6,
   "mode": "has",
   "hold": true,
   "note": "舌先を歯の間に軽くはさんで、声を出して「ð」。",
   "intro": [
    "feather",
    "mother",
    "brother"
   ],
   "yes": [
    "father",
    "brother",
    "grandmother"
   ],
   "no": [
    "zebra",
    "dog",
    "cat"
   ],
   "src": "other"
  },
  {
   "id": "th_u",
   "label": "th",
   "sub": "いきだけ",
   "letters": "th",
   "g": 6,
   "mode": "has",
   "hold": true,
   "note": "舌先を歯の間に軽くはさんで、息だけ「θ」。s とちがいます。",
   "intro": [
    "thumb",
    "three",
    "bath",
    "thunder"
   ],
   "yes": [
    "tooth",
    "mouth",
    "thread"
   ],
   "no": [
    "sun",
    "sock",
    "fish"
   ],
   "src": "bath"
  },
  {
   "id": "qu",
   "label": "qu",
   "sub": null,
   "letters": "qu",
   "g": 7,
   "mode": "has",
   "hold": false,
   "note": "k と w をつなげた「kw」。",
   "intro": [
    "queen",
    "question",
    "squid"
   ],
   "yes": [
    "squid",
    "squirrel",
    "queen"
   ],
   "no": [
    "cat",
    "whale",
    "moon"
   ],
   "src": "queen"
  },
  {
   "id": "ou",
   "label": "ou",
   "sub": null,
   "letters": "ou",
   "g": 7,
   "mode": "has",
   "hold": false,
   "note": "2 文字で 1 つの音「aʊ」（アウ）。",
   "intro": [
    "house",
    "mouse",
    "cloud",
    "mouth",
    "couch"
   ],
   "yes": [
    "cow",
    "flower",
    "clown",
    "owl"
   ],
   "no": [
    "boat",
    "moon",
    "car"
   ],
   "src": "cow"
  },
  {
   "id": "oi",
   "label": "oi",
   "sub": null,
   "letters": "oi",
   "g": 7,
   "mode": "has",
   "hold": false,
   "note": "2 文字で 1 つの音「ɔɪ」（オイ）。",
   "intro": [
    "coin",
    "oil",
    "point",
    "toilet"
   ],
   "yes": [
    "coin",
    "toilet",
    "boy"
   ],
   "no": [
    "owl",
    "bee",
    "cat"
   ],
   "src": "boy"
  },
  {
   "id": "ue",
   "label": "ue",
   "sub": null,
   "letters": "ue",
   "g": 7,
   "mode": "has",
   "hold": false,
   "note": "2 文字で 1 つの音「ju」（ユー）。",
   "intro": [
    "cute",
    "rescue",
    "barbecue",
    "unicorn",
    "music"
   ],
   "yes": [
    "computer",
    "cucumber",
    "music"
   ],
   "no": [
    "boat",
    "cat",
    "bee"
   ],
   "src": "cue"
  },
  {
   "id": "er",
   "label": "er",
   "sub": null,
   "letters": "er",
   "g": 7,
   "mode": "has",
   "hold": false,
   "note": "2 文字で 1 つの音「ər」。舌を奥に引いて、あいまいに「アー」。",
   "intro": [
    "hammer",
    "ladder",
    "sister",
    "butter"
   ],
   "yes": [
    "tiger",
    "spider",
    "letter"
   ],
   "no": [
    "car",
    "cat",
    "moon"
   ],
   "src": "bird"
  },
  {
   "id": "ar",
   "label": "ar",
   "sub": null,
   "letters": "ar",
   "g": 7,
   "mode": "has",
   "hold": false,
   "note": "2 文字で 1 つの音「ɑr」。口を大きく開けて「アー」と舌を引きます。",
   "intro": [
    "car",
    "star",
    "jar",
    "arm",
    "shark"
   ],
   "yes": [
    "guitar",
    "scarf",
    "cart"
   ],
   "no": [
    "fork",
    "bee",
    "cat"
   ],
   "src": "car"
  }
 ],
 "blend": [
  {
   "w": "sun",
   "parts": [
    [
     "s",
     "s"
    ],
    [
     "u",
     "u"
    ],
    [
     "n",
     "n"
    ]
   ]
  },
  {
   "w": "ant",
   "parts": [
    [
     "a",
     "a"
    ],
    [
     "n",
     "n"
    ],
    [
     "t",
     "t"
    ]
   ]
  },
  {
   "w": "pan",
   "parts": [
    [
     "p",
     "p"
    ],
    [
     "a",
     "a"
    ],
    [
     "n",
     "n"
    ]
   ]
  },
  {
   "w": "pin",
   "parts": [
    [
     "p",
     "p"
    ],
    [
     "i",
     "i"
    ],
    [
     "n",
     "n"
    ]
   ]
  },
  {
   "w": "tap",
   "parts": [
    [
     "t",
     "t"
    ],
    [
     "a",
     "a"
    ],
    [
     "p",
     "p"
    ]
   ]
  },
  {
   "w": "nap",
   "parts": [
    [
     "n",
     "n"
    ],
    [
     "a",
     "a"
    ],
    [
     "p",
     "p"
    ]
   ]
  },
  {
   "w": "cat",
   "parts": [
    [
     "c",
     "ck"
    ],
    [
     "a",
     "a"
    ],
    [
     "t",
     "t"
    ]
   ]
  },
  {
   "w": "hat",
   "parts": [
    [
     "h",
     "h"
    ],
    [
     "a",
     "a"
    ],
    [
     "t",
     "t"
    ]
   ]
  },
  {
   "w": "map",
   "parts": [
    [
     "m",
     "m"
    ],
    [
     "a",
     "a"
    ],
    [
     "p",
     "p"
    ]
   ]
  },
  {
   "w": "pen",
   "parts": [
    [
     "p",
     "p"
    ],
    [
     "e",
     "e"
    ],
    [
     "n",
     "n"
    ]
   ]
  },
  {
   "w": "ten",
   "parts": [
    [
     "t",
     "t"
    ],
    [
     "e",
     "e"
    ],
    [
     "n",
     "n"
    ]
   ]
  },
  {
   "w": "net",
   "parts": [
    [
     "n",
     "n"
    ],
    [
     "e",
     "e"
    ],
    [
     "t",
     "t"
    ]
   ]
  },
  {
   "w": "hen",
   "parts": [
    [
     "h",
     "h"
    ],
    [
     "e",
     "e"
    ],
    [
     "n",
     "n"
    ]
   ]
  },
  {
   "w": "bed",
   "parts": [
    [
     "b",
     "b"
    ],
    [
     "e",
     "e"
    ],
    [
     "d",
     "d"
    ]
   ]
  },
  {
   "w": "web",
   "parts": [
    [
     "w",
     "w"
    ],
    [
     "e",
     "e"
    ],
    [
     "b",
     "b"
    ]
   ]
  },
  {
   "w": "pig",
   "parts": [
    [
     "p",
     "p"
    ],
    [
     "i",
     "i"
    ],
    [
     "g",
     "g"
    ]
   ]
  },
  {
   "w": "kid",
   "parts": [
    [
     "k",
     "ck"
    ],
    [
     "i",
     "i"
    ],
    [
     "d",
     "d"
    ]
   ]
  },
  {
   "w": "lips",
   "parts": [
    [
     "l",
     "l"
    ],
    [
     "i",
     "i"
    ],
    [
     "p",
     "p"
    ],
    [
     "s",
     "s"
    ]
   ]
  },
  {
   "w": "six",
   "parts": [
    [
     "s",
     "s"
    ],
    [
     "i",
     "i"
    ],
    [
     "x",
     "x"
    ]
   ]
  },
  {
   "w": "pot",
   "parts": [
    [
     "p",
     "p"
    ],
    [
     "o",
     "o"
    ],
    [
     "t",
     "t"
    ]
   ]
  },
  {
   "w": "rock",
   "parts": [
    [
     "r",
     "r"
    ],
    [
     "o",
     "o"
    ],
    [
     "ck",
     "ck"
    ]
   ]
  },
  {
   "w": "box",
   "parts": [
    [
     "b",
     "b"
    ],
    [
     "o",
     "o"
    ],
    [
     "x",
     "x"
    ]
   ]
  },
  {
   "w": "fox",
   "parts": [
    [
     "f",
     "f"
    ],
    [
     "o",
     "o"
    ],
    [
     "x",
     "x"
    ]
   ]
  },
  {
   "w": "sock",
   "parts": [
    [
     "s",
     "s"
    ],
    [
     "o",
     "o"
    ],
    [
     "ck",
     "ck"
    ]
   ]
  },
  {
   "w": "lock",
   "parts": [
    [
     "l",
     "l"
    ],
    [
     "o",
     "o"
    ],
    [
     "ck",
     "ck"
    ]
   ]
  },
  {
   "w": "cup",
   "parts": [
    [
     "c",
     "ck"
    ],
    [
     "u",
     "u"
    ],
    [
     "p",
     "p"
    ]
   ]
  },
  {
   "w": "bus",
   "parts": [
    [
     "b",
     "b"
    ],
    [
     "u",
     "u"
    ],
    [
     "s",
     "s"
    ]
   ]
  },
  {
   "w": "nut",
   "parts": [
    [
     "n",
     "n"
    ],
    [
     "u",
     "u"
    ],
    [
     "t",
     "t"
    ]
   ]
  },
  {
   "w": "bug",
   "parts": [
    [
     "b",
     "b"
    ],
    [
     "u",
     "u"
    ],
    [
     "g",
     "g"
    ]
   ]
  },
  {
   "w": "drum",
   "parts": [
    [
     "d",
     "d"
    ],
    [
     "r",
     "r"
    ],
    [
     "u",
     "u"
    ],
    [
     "m",
     "m"
    ]
   ]
  },
  {
   "w": "duck",
   "parts": [
    [
     "d",
     "d"
    ],
    [
     "u",
     "u"
    ],
    [
     "ck",
     "ck"
    ]
   ]
  },
  {
   "w": "leg",
   "parts": [
    [
     "l",
     "l"
    ],
    [
     "e",
     "e"
    ],
    [
     "g",
     "g"
    ]
   ]
  },
  {
   "w": "bag",
   "parts": [
    [
     "b",
     "b"
    ],
    [
     "a",
     "a"
    ],
    [
     "g",
     "g"
    ]
   ]
  },
  {
   "w": "jack",
   "parts": [
    [
     "j",
     "j"
    ],
    [
     "a",
     "a"
    ],
    [
     "ck",
     "ck"
    ]
   ]
  },
  {
   "w": "club",
   "parts": [
    [
     "c",
     "ck"
    ],
    [
     "l",
     "l"
    ],
    [
     "u",
     "u"
    ],
    [
     "b",
     "b"
    ]
   ]
  },
  {
   "w": "fan",
   "parts": [
    [
     "f",
     "f"
    ],
    [
     "a",
     "a"
    ],
    [
     "n",
     "n"
    ]
   ]
  },
  {
   "w": "hand",
   "parts": [
    [
     "h",
     "h"
    ],
    [
     "a",
     "a"
    ],
    [
     "n",
     "n"
    ],
    [
     "d",
     "d"
    ]
   ]
  },
  {
   "w": "tent",
   "parts": [
    [
     "t",
     "t"
    ],
    [
     "e",
     "e"
    ],
    [
     "n",
     "n"
    ],
    [
     "t",
     "t"
    ]
   ]
  },
  {
   "w": "nest",
   "parts": [
    [
     "n",
     "n"
    ],
    [
     "e",
     "e"
    ],
    [
     "s",
     "s"
    ],
    [
     "t",
     "t"
    ]
   ]
  },
  {
   "w": "milk",
   "parts": [
    [
     "m",
     "m"
    ],
    [
     "i",
     "i"
    ],
    [
     "l",
     "l"
    ],
    [
     "k",
     "ck"
    ]
   ]
  },
  {
   "w": "rat",
   "parts": [
    [
     "r",
     "r"
    ],
    [
     "a",
     "a"
    ],
    [
     "t",
     "t"
    ]
   ]
  },
  {
   "w": "clock",
   "parts": [
    [
     "c",
     "ck"
    ],
    [
     "l",
     "l"
    ],
    [
     "o",
     "o"
    ],
    [
     "ck",
     "ck"
    ]
   ]
  },
  {
   "w": "jet",
   "parts": [
    [
     "j",
     "j"
    ],
    [
     "e",
     "e"
    ],
    [
     "t",
     "t"
    ]
   ]
  },
  {
   "w": "van",
   "parts": [
    [
     "v",
     "v"
    ],
    [
     "a",
     "a"
    ],
    [
     "n",
     "n"
    ]
   ]
  },
  {
   "w": "yen",
   "parts": [
    [
     "y",
     "y"
    ],
    [
     "e",
     "e"
    ],
    [
     "n",
     "n"
    ]
   ]
  },
  {
   "w": "rain",
   "parts": [
    [
     "r",
     "r"
    ],
    [
     "ai",
     "ai"
    ],
    [
     "n",
     "n"
    ]
   ]
  },
  {
   "w": "snail",
   "parts": [
    [
     "s",
     "s"
    ],
    [
     "n",
     "n"
    ],
    [
     "ai",
     "ai"
    ],
    [
     "l",
     "l"
    ]
   ]
  },
  {
   "w": "goat",
   "parts": [
    [
     "g",
     "g"
    ],
    [
     "oa",
     "oa"
    ],
    [
     "t",
     "t"
    ]
   ]
  },
  {
   "w": "boat",
   "parts": [
    [
     "b",
     "b"
    ],
    [
     "oa",
     "oa"
    ],
    [
     "t",
     "t"
    ]
   ]
  },
  {
   "w": "coat",
   "parts": [
    [
     "c",
     "ck"
    ],
    [
     "oa",
     "oa"
    ],
    [
     "t",
     "t"
    ]
   ]
  },
  {
   "w": "pie",
   "parts": [
    [
     "p",
     "p"
    ],
    [
     "ie",
     "ie"
    ]
   ]
  },
  {
   "w": "tie",
   "parts": [
    [
     "t",
     "t"
    ],
    [
     "ie",
     "ie"
    ]
   ]
  },
  {
   "w": "bee",
   "parts": [
    [
     "b",
     "b"
    ],
    [
     "ee",
     "ee"
    ]
   ]
  },
  {
   "w": "tree",
   "parts": [
    [
     "t",
     "t"
    ],
    [
     "r",
     "r"
    ],
    [
     "ee",
     "ee"
    ]
   ]
  },
  {
   "w": "feet",
   "parts": [
    [
     "f",
     "f"
    ],
    [
     "ee",
     "ee"
    ],
    [
     "t",
     "t"
    ]
   ]
  },
  {
   "w": "fork",
   "parts": [
    [
     "f",
     "f"
    ],
    [
     "or",
     "or"
    ],
    [
     "k",
     "ck"
    ]
   ]
  },
  {
   "w": "corn",
   "parts": [
    [
     "c",
     "ck"
    ],
    [
     "or",
     "or"
    ],
    [
     "n",
     "n"
    ]
   ]
  },
  {
   "w": "king",
   "parts": [
    [
     "k",
     "ck"
    ],
    [
     "i",
     "i"
    ],
    [
     "ng",
     "ng"
    ]
   ]
  },
  {
   "w": "ring",
   "parts": [
    [
     "r",
     "r"
    ],
    [
     "i",
     "i"
    ],
    [
     "ng",
     "ng"
    ]
   ]
  },
  {
   "w": "wing",
   "parts": [
    [
     "w",
     "w"
    ],
    [
     "i",
     "i"
    ],
    [
     "ng",
     "ng"
    ]
   ]
  },
  {
   "w": "moon",
   "parts": [
    [
     "m",
     "m"
    ],
    [
     "oo",
     "oo_l"
    ],
    [
     "n",
     "n"
    ]
   ]
  },
  {
   "w": "spoon",
   "parts": [
    [
     "s",
     "s"
    ],
    [
     "p",
     "p"
    ],
    [
     "oo",
     "oo_l"
    ],
    [
     "n",
     "n"
    ]
   ]
  },
  {
   "w": "book",
   "parts": [
    [
     "b",
     "b"
    ],
    [
     "oo",
     "oo_s"
    ],
    [
     "k",
     "ck"
    ]
   ]
  },
  {
   "w": "foot",
   "parts": [
    [
     "f",
     "f"
    ],
    [
     "oo",
     "oo_s"
    ],
    [
     "t",
     "t"
    ]
   ]
  },
  {
   "w": "ship",
   "parts": [
    [
     "sh",
     "sh"
    ],
    [
     "i",
     "i"
    ],
    [
     "p",
     "p"
    ]
   ]
  },
  {
   "w": "fish",
   "parts": [
    [
     "f",
     "f"
    ],
    [
     "i",
     "i"
    ],
    [
     "sh",
     "sh"
    ]
   ]
  },
  {
   "w": "sheep",
   "parts": [
    [
     "sh",
     "sh"
    ],
    [
     "ee",
     "ee"
    ],
    [
     "p",
     "p"
    ]
   ]
  },
  {
   "w": "chick",
   "parts": [
    [
     "ch",
     "ch"
    ],
    [
     "i",
     "i"
    ],
    [
     "ck",
     "ck"
    ]
   ]
  },
  {
   "w": "chain",
   "parts": [
    [
     "ch",
     "ch"
    ],
    [
     "ai",
     "ai"
    ],
    [
     "n",
     "n"
    ]
   ]
  },
  {
   "w": "bath",
   "parts": [
    [
     "b",
     "b"
    ],
    [
     "a",
     "a"
    ],
    [
     "th",
     "th_u"
    ]
   ]
  },
  {
   "w": "mouth",
   "parts": [
    [
     "m",
     "m"
    ],
    [
     "ou",
     "ou"
    ],
    [
     "th",
     "th_u"
    ]
   ]
  },
  {
   "w": "queen",
   "parts": [
    [
     "qu",
     "qu"
    ],
    [
     "ee",
     "ee"
    ],
    [
     "n",
     "n"
    ]
   ]
  },
  {
   "w": "coin",
   "parts": [
    [
     "c",
     "ck"
    ],
    [
     "oi",
     "oi"
    ],
    [
     "n",
     "n"
    ]
   ]
  },
  {
   "w": "car",
   "parts": [
    [
     "c",
     "ck"
    ],
    [
     "ar",
     "ar"
    ]
   ]
  },
  {
   "w": "sister",
   "parts": [
    [
     "s",
     "s"
    ],
    [
     "i",
     "i"
    ],
    [
     "s",
     "s"
    ],
    [
     "t",
     "t"
    ],
    [
     "er",
     "er"
    ]
   ]
  },
  {
   "w": "zip",
   "parts": [
    [
     "z",
     "z"
    ],
    [
     "i",
     "i"
    ],
    [
     "p",
     "p"
    ]
   ]
  },
  {
   "w": "this",
   "parts": [
    [
     "th",
     "th_v"
    ],
    [
     "i",
     "i"
    ],
    [
     "s",
     "s"
    ]
   ]
  },
  {
   "w": "rescue",
   "parts": [
    [
     "r",
     "r"
    ],
    [
     "e",
     "e"
    ],
    [
     "s",
     "s"
    ],
    [
     "c",
     "ck"
    ],
    [
     "ue",
     "ue"
    ]
   ]
  },
  {
   "w": "star",
   "parts": [
    [
     "s",
     "s"
    ],
    [
     "t",
     "t"
    ],
    [
     "ar",
     "ar"
    ]
   ]
  },
  {
   "w": "jar",
   "parts": [
    [
     "j",
     "j"
    ],
    [
     "ar",
     "ar"
    ]
   ]
  }
 ],
 "tricky": {
  "1": [
   {
    "w": "I",
    "mean": "わたし",
    "file": "t_i"
   },
   {
    "w": "the",
    "mean": "その",
    "file": "t_the"
   }
  ],
  "2": [
   {
    "w": "he",
    "mean": "かれ",
    "file": "t_he"
   },
   {
    "w": "she",
    "mean": "かのじょ",
    "file": "t_she"
   }
  ],
  "3": [
   {
    "w": "me",
    "mean": "わたしを・わたしに",
    "file": "t_me"
   },
   {
    "w": "we",
    "mean": "わたしたち",
    "file": "t_we"
   }
  ],
  "4": [
   {
    "w": "to",
    "mean": "〜へ",
    "file": "t_to"
   },
   {
    "w": "do",
    "mean": "する",
    "file": "t_do"
   }
  ],
  "5": [
   {
    "w": "was",
    "mean": "〜だった",
    "file": "t_was"
   },
   {
    "w": "are",
    "mean": "〜です（あなた・みんな）",
    "file": "t_are"
   }
  ],
  "6": [
   {
    "w": "you",
    "mean": "あなた",
    "file": "t_you"
   },
   {
    "w": "my",
    "mean": "わたしの",
    "file": "t_my"
   }
  ],
  "7": [
   {
    "w": "all",
    "mean": "ぜんぶ",
    "file": "t_all"
   },
   {
    "w": "said",
    "mean": "いった",
    "file": "t_said"
   }
  ]
 },
 "phrases": {
  "1": [
   {
    "t": "I sit.",
    "mean": "わたしは すわる。",
    "file": "p_1_1"
   },
   {
    "t": "an ant in a pan",
    "mean": "フライパンの 中の あり",
    "file": "p_1_2"
   }
  ],
  "2": [
   {
    "t": "a red hen",
    "mean": "あかい めんどり",
    "file": "p_2_1"
   },
   {
    "t": "a cat in a hat",
    "mean": "ぼうしの 中の ねこ",
    "file": "p_2_2"
   }
  ],
  "3": [
   {
    "t": "a big bug",
    "mean": "大きな むし",
    "file": "p_3_1"
   },
   {
    "t": "We run in the sun.",
    "mean": "わたしたちは おひさまの 下で はしる。",
    "file": "p_3_2"
   }
  ],
  "4": [
   {
    "t": "a goat in a boat",
    "mean": "ボートに のった やぎ",
    "file": "p_4_1"
   },
   {
    "t": "I see a bee in a tree.",
    "mean": "木に はちが 見える。",
    "file": "p_4_2"
   }
  ],
  "5": [
   {
    "t": "a king on the moon",
    "mean": "月の 上の おうさま",
    "file": "p_5_1"
   },
   {
    "t": "We look at a book.",
    "mean": "わたしたちは 本を 見る。",
    "file": "p_5_2"
   }
  ],
  "6": [
   {
    "t": "fish and chips",
    "mean": "フィッシュ アンド チップス（さかなと ポテトの りょうり）",
    "file": "p_6_1"
   },
   {
    "t": "a thin fox in a box",
    "mean": "はこの 中の やせた きつね",
    "file": "p_6_2"
   }
  ],
  "7": [
   {
    "t": "a queen in a car",
    "mean": "車に のった じょおう",
    "file": "p_7_1"
   },
   {
    "t": "a star in the dark",
    "mean": "くらやみの ほし",
    "file": "p_7_2"
   }
  ]
 }
};
