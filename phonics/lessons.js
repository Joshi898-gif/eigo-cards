// build.py が lessons_data.py から作る。直接 直さない。
const DATA = {
 "words": {
  "Christmas tree": {
   "pic": "🎄",
   "ipa": "/ˈkrɪsməs ˌtri/",
   "mean": "クリスマスツリー",
   "file": "Christmas_tree"
  },
  "Japan": {
   "pic": "🗾",
   "ipa": "/dʒəˈpæn/",
   "mean": "にほん",
   "file": "Japan"
  },
  "Santa": {
   "pic": "🎅",
   "ipa": "/ˈsæntə/",
   "mean": "サンタさん",
   "file": "Santa"
  },
  "abacus": {
   "pic": "🧮",
   "ipa": "/ˈæbəkəs/",
   "mean": "そろばん",
   "file": "abacus"
  },
  "acorn": {
   "pic": "🌰",
   "ipa": "/ˈeɪˌkɔrn/",
   "mean": "どんぐり",
   "file": "acorn"
  },
  "acrobat": {
   "pic": "🤸",
   "ipa": "/ˈækrəˌbæt/",
   "mean": "アクロバット",
   "file": "acrobat"
  },
  "add": {
   "pic": "➕",
   "ipa": "/ˈæd/",
   "mean": "たす（たしざん）",
   "file": "add"
  },
  "afraid": {
   "pic": "😨",
   "ipa": "/əˈfreɪd/",
   "mean": "こわい",
   "file": "afraid"
  },
  "alarm": {
   "pic": "⏰",
   "ipa": "/əˈlɑrm/",
   "mean": "めざましどけい",
   "file": "alarm"
  },
  "alligator": {
   "pic": "🐊",
   "ipa": "/ˈæləˌɡeɪtər/",
   "mean": "わに",
   "file": "alligator"
  },
  "alphabet": {
   "pic": "🔤",
   "ipa": "/ˈælfəˌbɛt/",
   "mean": "アルファベット",
   "file": "alphabet"
  },
  "ambulance": {
   "pic": "🚑",
   "ipa": "/ˈæmbjələns/",
   "mean": "きゅうきゅうしゃ",
   "file": "ambulance"
  },
  "anchor": {
   "pic": "⚓",
   "ipa": "/ˈæŋkər/",
   "mean": "いかり（ふねの）",
   "file": "anchor"
  },
  "angry": {
   "pic": "😠",
   "ipa": "/ˈæŋɡri/",
   "mean": "おこっている",
   "file": "angry"
  },
  "annoyed": {
   "pic": "😒",
   "ipa": "/əˈnɔɪd/",
   "mean": "いやそうなかお",
   "file": "annoyed"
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
  "aquarium": {
   "pic": "🐠",
   "ipa": "/əˈkwɛriəm/",
   "mean": "すいぞくかん",
   "file": "aquarium"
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
  "avocado": {
   "pic": "🥑",
   "ipa": "/ˌævəˈkɑdoʊ/",
   "mean": "アボカド",
   "file": "avocado"
  },
  "axe": {
   "pic": "🪓",
   "ipa": "/ˈæks/",
   "mean": "おの",
   "file": "axe"
  },
  "baby": {
   "pic": "👶",
   "ipa": "/ˈbeɪbi/",
   "mean": "あかちゃん",
   "file": "baby"
  },
  "backpack": {
   "pic": "🎒",
   "ipa": "/ˈbækˌpæk/",
   "mean": "リュック",
   "file": "backpack"
  },
  "bacon": {
   "pic": "🥓",
   "ipa": "/ˈbeɪkən/",
   "mean": "ベーコン",
   "file": "bacon"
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
  "balloon": {
   "pic": "🎈",
   "ipa": "/bəˈlun/",
   "mean": "ふうせん",
   "file": "balloon"
  },
  "bamboo": {
   "pic": "🎋",
   "ipa": "/bæmˈbu/",
   "mean": "たけ",
   "file": "bamboo"
  },
  "banana": {
   "pic": "🍌",
   "ipa": "/bəˈnænə/",
   "mean": "バナナ",
   "file": "banana"
  },
  "bandage": {
   "pic": "🩹",
   "ipa": "/ˈbændɪdʒ/",
   "mean": "ばんそうこう",
   "file": "bandage"
  },
  "bang": {
   "pic": "💥",
   "ipa": "/ˈbæŋ/",
   "mean": "バン！",
   "file": "bang"
  },
  "bank": {
   "pic": "🏦",
   "ipa": "/ˈbæŋk/",
   "mean": "ぎんこう",
   "file": "bank"
  },
  "barbecue": {
   "pic": "🍖",
   "ipa": "/ˈbɑrbɪˌkju/",
   "mean": "バーベキュー",
   "file": "barbecue"
  },
  "barber": {
   "pic": "💈",
   "ipa": "/ˈbɑrbər/",
   "mean": "とこや",
   "file": "barber"
  },
  "baseball": {
   "pic": "⚾",
   "ipa": "/ˈbeɪsˌbɔl/",
   "mean": "やきゅう",
   "file": "baseball"
  },
  "basket": {
   "pic": "🧺",
   "ipa": "/ˈbæskɪt/",
   "mean": "かご",
   "file": "basket"
  },
  "basketball": {
   "pic": "🏀",
   "ipa": "/ˈbæskɪtˌbɔl/",
   "mean": "バスケットボール",
   "file": "basketball"
  },
  "bat": {
   "pic": "🦇",
   "ipa": "/ˈbæt/",
   "mean": "こうもり",
   "file": "bat"
  },
  "bath": {
   "pic": "🛁",
   "ipa": "/ˈbæθ/",
   "mean": "おふろ",
   "file": "bath"
  },
  "bean": {
   "pic": "🫘",
   "ipa": "/ˈbin/",
   "mean": "まめ",
   "file": "bean"
  },
  "bear": {
   "pic": "🐻",
   "ipa": "/ˈbɛr/",
   "mean": "くま",
   "file": "bear"
  },
  "beaver": {
   "pic": "🦫",
   "ipa": "/ˈbivər/",
   "mean": "ビーバー",
   "file": "beaver"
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
  "beef": {
   "pic": "🥩",
   "ipa": "/ˈbif/",
   "mean": "ぎゅうにく",
   "file": "beef"
  },
  "bell": {
   "pic": "🔔",
   "ipa": "/ˈbɛl/",
   "mean": "ベル（すず）",
   "file": "bell"
  },
  "bike": {
   "pic": "🚲",
   "ipa": "/ˈbaɪk/",
   "mean": "じてんしゃ",
   "file": "bike"
  },
  "bird": {
   "pic": "🐦",
   "ipa": "/ˈbɜrd/",
   "mean": "とり",
   "file": "bird"
  },
  "birthday": {
   "pic": "🎂",
   "ipa": "/ˈbɜrθˌdeɪ/",
   "mean": "たんじょうび",
   "file": "birthday"
  },
  "blue": {
   "pic": "🟦",
   "ipa": "/ˈblu/",
   "mean": "あお",
   "file": "blue"
  },
  "boar": {
   "pic": "🐗",
   "ipa": "/ˈbɔr/",
   "mean": "いのしし",
   "file": "boar"
  },
  "boat": {
   "pic": "🚣",
   "ipa": "/ˈboʊt/",
   "mean": "ボート",
   "file": "boat"
  },
  "bone": {
   "pic": "🦴",
   "ipa": "/ˈboʊn/",
   "mean": "ほね",
   "file": "bone"
  },
  "book": {
   "pic": "📖",
   "ipa": "/ˈbʊk/",
   "mean": "ほん",
   "file": "book"
  },
  "bookmark": {
   "pic": "🔖",
   "ipa": "/ˈbʊkˌmɑrk/",
   "mean": "しおり",
   "file": "bookmark"
  },
  "boomerang": {
   "pic": "🪃",
   "ipa": "/ˈbuməˌræŋ/",
   "mean": "ブーメラン",
   "file": "boomerang"
  },
  "boot": {
   "pic": "👢",
   "ipa": "/ˈbut/",
   "mean": "ブーツ",
   "file": "boot"
  },
  "bottle": {
   "pic": "🍼",
   "ipa": "/ˈbɑtəl/",
   "mean": "ほにゅうびん",
   "file": "bottle"
  },
  "bowling": {
   "pic": "🎳",
   "ipa": "/ˈboʊlɪŋ/",
   "mean": "ボウリング",
   "file": "bowling"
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
  "brain": {
   "pic": "🧠",
   "ipa": "/ˈbreɪn/",
   "mean": "のう",
   "file": "brain"
  },
  "bricks": {
   "pic": "🧱",
   "ipa": "/ˈbrɪks/",
   "mean": "れんが",
   "file": "bricks"
  },
  "bridge": {
   "pic": "🌉",
   "ipa": "/ˈbrɪdʒ/",
   "mean": "はし（かわに かける）",
   "file": "bridge"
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
  "brown": {
   "pic": "🟫",
   "ipa": "/ˈbraʊn/",
   "mean": "ちゃいろ",
   "file": "brown"
  },
  "bubble": {
   "pic": "🫧",
   "ipa": "/ˈbʌbəl/",
   "mean": "あわ",
   "file": "bubble"
  },
  "bug": {
   "pic": "🪲",
   "ipa": "/ˈbʌɡ/",
   "mean": "むし",
   "file": "bug"
  },
  "bugle": {
   "pic": "📯",
   "ipa": "/ˈbjuɡəl/",
   "mean": "らっぱ",
   "file": "bugle"
  },
  "building": {
   "pic": "🏢",
   "ipa": "/ˈbɪldɪŋ/",
   "mean": "ビル",
   "file": "building"
  },
  "bull": {
   "pic": "🐂",
   "ipa": "/ˈbʊl/",
   "mean": "おうし",
   "file": "bull"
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
  "butterfly": {
   "pic": "🦋",
   "ipa": "/ˈbʌtərˌflaɪ/",
   "mean": "ちょうちょ",
   "file": "butterfly"
  },
  "cabbage": {
   "pic": "🥬",
   "ipa": "/ˈkæbɪdʒ/",
   "mean": "キャベツ",
   "file": "cabbage"
  },
  "cactus": {
   "pic": "🌵",
   "ipa": "/ˈkæktəs/",
   "mean": "サボテン",
   "file": "cactus"
  },
  "cake": {
   "pic": "🍰",
   "ipa": "/ˈkeɪk/",
   "mean": "ケーキ",
   "file": "cake"
  },
  "camel": {
   "pic": "🐫",
   "ipa": "/ˈkæməl/",
   "mean": "らくだ",
   "file": "camel"
  },
  "camera": {
   "pic": "📷",
   "ipa": "/ˈkæmərə/",
   "mean": "カメラ",
   "file": "camera"
  },
  "can": {
   "pic": "🥫",
   "ipa": "/ˈkæn/",
   "mean": "かんづめ",
   "file": "can"
  },
  "candle": {
   "pic": "🕯️",
   "ipa": "/ˈkændəl/",
   "mean": "ろうそく",
   "file": "candle"
  },
  "candy": {
   "pic": "🍬",
   "ipa": "/ˈkændi/",
   "mean": "キャンディ",
   "file": "candy"
  },
  "canoe": {
   "pic": "🛶",
   "ipa": "/kəˈnu/",
   "mean": "カヌー",
   "file": "canoe"
  },
  "cap": {
   "pic": "🧢",
   "ipa": "/ˈkæp/",
   "mean": "キャップ（ぼうし）",
   "file": "cap"
  },
  "car": {
   "pic": "🚗",
   "ipa": "/ˈkɑr/",
   "mean": "くるま",
   "file": "car"
  },
  "card": {
   "pic": "💳",
   "ipa": "/ˈkɑrd/",
   "mean": "カード",
   "file": "card"
  },
  "carrot": {
   "pic": "🥕",
   "ipa": "/ˈkɛrət/",
   "mean": "にんじん",
   "file": "carrot"
  },
  "cart": {
   "pic": "🛒",
   "ipa": "/ˈkɑrt/",
   "mean": "カート",
   "file": "cart"
  },
  "castle": {
   "pic": "🏰",
   "ipa": "/ˈkæsəl/",
   "mean": "おしろ",
   "file": "castle"
  },
  "cat": {
   "pic": "🐱",
   "ipa": "/ˈkæt/",
   "mean": "ねこ",
   "file": "cat"
  },
  "cereal": {
   "pic": "🥣",
   "ipa": "/ˈsɪriəl/",
   "mean": "シリアル",
   "file": "cereal"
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
  "chat": {
   "pic": "💬",
   "ipa": "/ˈtʃæt/",
   "mean": "おしゃべり",
   "file": "chat"
  },
  "cheer": {
   "pic": "📣",
   "ipa": "/ˈtʃɪr/",
   "mean": "おうえん",
   "file": "cheer"
  },
  "cheese": {
   "pic": "🧀",
   "ipa": "/ˈtʃiz/",
   "mean": "チーズ",
   "file": "cheese"
  },
  "cheetah": {
   "pic": "🐆",
   "ipa": "/ˈtʃitə/",
   "mean": "チーター",
   "file": "cheetah"
  },
  "cherry": {
   "pic": "🍒",
   "ipa": "/ˈtʃɛri/",
   "mean": "さくらんぼ",
   "file": "cherry"
  },
  "chess": {
   "pic": "♟️",
   "ipa": "/ˈtʃɛs/",
   "mean": "チェス",
   "file": "chess"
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
  "chili": {
   "pic": "🌶️",
   "ipa": "/ˈtʃɪli/",
   "mean": "とうがらし",
   "file": "chili"
  },
  "chips": {
   "pic": "🍟",
   "ipa": "/ˈtʃɪps/",
   "mean": "ポテト",
   "file": "chips"
  },
  "chocolate": {
   "pic": "🍫",
   "ipa": "/ˈtʃɔklət/",
   "mean": "チョコレート",
   "file": "chocolate"
  },
  "choo-choo": {
   "pic": "🚂",
   "ipa": "/ˈtʃuˌtʃu/",
   "mean": "きしゃ（シュッシュッ）",
   "file": "choo-choo"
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
  "circus": {
   "pic": "🎪",
   "ipa": "/ˈsɜrkəs/",
   "mean": "サーカス",
   "file": "circus"
  },
  "city": {
   "pic": "🏙️",
   "ipa": "/ˈsɪti/",
   "mean": "まち",
   "file": "city"
  },
  "clock": {
   "pic": "🕰️",
   "ipa": "/ˈklɑk/",
   "mean": "とけい",
   "file": "clock"
  },
  "clothes": {
   "pic": "👚",
   "ipa": "/ˈkloʊðz/",
   "mean": "ふく",
   "file": "clothes"
  },
  "cloud": {
   "pic": "☁️",
   "ipa": "/ˈklaʊd/",
   "mean": "くも",
   "file": "cloud"
  },
  "cloudy": {
   "pic": "⛅",
   "ipa": "/ˈklaʊdi/",
   "mean": "くもり",
   "file": "cloudy"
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
  "cocoa": {
   "pic": "☕",
   "ipa": "/ˈkoʊˌkoʊ/",
   "mean": "ココア",
   "file": "cocoa"
  },
  "coconut": {
   "pic": "🥥",
   "ipa": "/ˈkoʊkəˌnʌt/",
   "mean": "ココナッツ",
   "file": "coconut"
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
  "cool": {
   "pic": "😎",
   "ipa": "/ˈkul/",
   "mean": "かっこいい",
   "file": "cool"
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
  "cowboy": {
   "pic": "🤠",
   "ipa": "/ˈkaʊˌbɔɪ/",
   "mean": "カウボーイ",
   "file": "cowboy"
  },
  "crab": {
   "pic": "🦀",
   "ipa": "/ˈkræb/",
   "mean": "かに",
   "file": "crab"
  },
  "crayon": {
   "pic": "🖍️",
   "ipa": "/ˈkreɪɑn/",
   "mean": "クレヨン",
   "file": "crayon"
  },
  "crown": {
   "pic": "👑",
   "ipa": "/ˈkraʊn/",
   "mean": "かんむり",
   "file": "crown"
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
  "cupcake": {
   "pic": "🧁",
   "ipa": "/ˈkʌpˌkeɪk/",
   "mean": "カップケーキ",
   "file": "cupcake"
  },
  "cupid": {
   "pic": "💘",
   "ipa": "/ˈkjupɪd/",
   "mean": "キューピッド",
   "file": "cupid"
  },
  "curry": {
   "pic": "🍛",
   "ipa": "/ˈkɜri/",
   "mean": "カレー",
   "file": "curry"
  },
  "cute": {
   "pic": "🥰",
   "ipa": "/ˈkjut/",
   "mean": "かわいい",
   "file": "cute"
  },
  "daisy": {
   "pic": "🌼",
   "ipa": "/ˈdeɪzi/",
   "mean": "デイジー（はな）",
   "file": "daisy"
  },
  "dance": {
   "pic": "💃",
   "ipa": "/ˈdæns/",
   "mean": "おどる",
   "file": "dance"
  },
  "dart": {
   "pic": "🎯",
   "ipa": "/ˈdɑrt/",
   "mean": "ダーツ",
   "file": "dart"
  },
  "deer": {
   "pic": "🦌",
   "ipa": "/ˈdɪr/",
   "mean": "しか",
   "file": "deer"
  },
  "dessert": {
   "pic": "🍨",
   "ipa": "/dɪˈzɜrt/",
   "mean": "デザート",
   "file": "dessert"
  },
  "detective": {
   "pic": "🕵️",
   "ipa": "/dɪˈtɛktɪv/",
   "mean": "たんてい",
   "file": "detective"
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
  "dish": {
   "pic": "🍽️",
   "ipa": "/ˈdɪʃ/",
   "mean": "おさら",
   "file": "dish"
  },
  "diving": {
   "pic": "🤿",
   "ipa": "/ˈdaɪvɪŋ/",
   "mean": "ダイビング（もぐる）",
   "file": "diving"
  },
  "doctor": {
   "pic": "🩺",
   "ipa": "/ˈdɑktər/",
   "mean": "おいしゃさん",
   "file": "doctor"
  },
  "dog": {
   "pic": "🐶",
   "ipa": "/ˈdɔɡ/",
   "mean": "いぬ",
   "file": "dog"
  },
  "doll": {
   "pic": "🎎",
   "ipa": "/ˈdɑl/",
   "mean": "にんぎょう",
   "file": "doll"
  },
  "dollar": {
   "pic": "💵",
   "ipa": "/ˈdɑlər/",
   "mean": "ドル（おかね）",
   "file": "dollar"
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
  "dove": {
   "pic": "🕊️",
   "ipa": "/ˈdʌv/",
   "mean": "はと",
   "file": "dove"
  },
  "down": {
   "pic": "⬇️",
   "ipa": "/ˈdaʊn/",
   "mean": "した",
   "file": "down"
  },
  "dress": {
   "pic": "👗",
   "ipa": "/ˈdrɛs/",
   "mean": "ドレス",
   "file": "dress"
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
  "dumpling": {
   "pic": "🥟",
   "ipa": "/ˈdʌmplɪŋ/",
   "mean": "ぎょうざ",
   "file": "dumpling"
  },
  "eagle": {
   "pic": "🦅",
   "ipa": "/ˈiɡəl/",
   "mean": "わし",
   "file": "eagle"
  },
  "egg": {
   "pic": "🥚",
   "ipa": "/ˈɛɡ/",
   "mean": "たまご",
   "file": "egg"
  },
  "eggplant": {
   "pic": "🍆",
   "ipa": "/ˈɛɡˌplænt/",
   "mean": "なす",
   "file": "eggplant"
  },
  "eight": {
   "pic": "8",
   "ipa": "/ˈeɪt/",
   "mean": "はち",
   "file": "eight"
  },
  "elbow": {
   "pic": "💪",
   "ipa": "/ˈɛlˌboʊ/",
   "mean": "ひじ",
   "file": "elbow"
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
  "email": {
   "pic": "📧",
   "ipa": "/ˈiˌmeɪl/",
   "mean": "メール",
   "file": "email"
  },
  "envelope": {
   "pic": "✉️",
   "ipa": "/ˈɛnvəˌloʊp/",
   "mean": "ふうとう",
   "file": "envelope"
  },
  "equal": {
   "pic": "🟰",
   "ipa": "/ˈikwəl/",
   "mean": "イコール（おなじ）",
   "file": "equal"
  },
  "excited": {
   "pic": "🤩",
   "ipa": "/ɪkˈsaɪtɪd/",
   "mean": "わくわく",
   "file": "excited"
  },
  "exercise": {
   "pic": "🏋️",
   "ipa": "/ˈɛksərˌsaɪz/",
   "mean": "うんどう",
   "file": "exercise"
  },
  "eye": {
   "pic": "👁️",
   "ipa": "/ˈaɪ/",
   "mean": "め",
   "file": "eye"
  },
  "fairy": {
   "pic": "🧚",
   "ipa": "/ˈfɛri/",
   "mean": "ようせい",
   "file": "fairy"
  },
  "family": {
   "pic": "👪",
   "ipa": "/ˈfæməli/",
   "mean": "かぞく",
   "file": "family"
  },
  "fan": {
   "pic": "🪭",
   "ipa": "/ˈfæn/",
   "mean": "せんす",
   "file": "fan"
  },
  "farmer": {
   "pic": "🧑‍🌾",
   "ipa": "/ˈfɑrmər/",
   "mean": "のうか",
   "file": "farmer"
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
  "ferris wheel": {
   "pic": "🎡",
   "ipa": "/ˈfɛrɪs ˌwil/",
   "mean": "かんらんしゃ",
   "file": "ferris_wheel"
  },
  "fire": {
   "pic": "🔥",
   "ipa": "/ˈfaɪər/",
   "mean": "ひ",
   "file": "fire"
  },
  "fire truck": {
   "pic": "🚒",
   "ipa": "/ˈfaɪər ˌtrʌk/",
   "mean": "しょうぼうしゃ",
   "file": "fire_truck"
  },
  "firefighter": {
   "pic": "🧑‍🚒",
   "ipa": "/ˈfaɪərˌfaɪtər/",
   "mean": "しょうぼうし",
   "file": "firefighter"
  },
  "fireworks": {
   "pic": "🎆",
   "ipa": "/ˈfaɪərˌwɜrks/",
   "mean": "はなび",
   "file": "fireworks"
  },
  "fish": {
   "pic": "🐟",
   "ipa": "/ˈfɪʃ/",
   "mean": "さかな",
   "file": "fish"
  },
  "fishing": {
   "pic": "🎣",
   "ipa": "/ˈfɪʃɪŋ/",
   "mean": "つり",
   "file": "fishing"
  },
  "five": {
   "pic": "5",
   "ipa": "/ˈfaɪv/",
   "mean": "ご",
   "file": "five"
  },
  "flag": {
   "pic": "🚩",
   "ipa": "/ˈflæɡ/",
   "mean": "はた",
   "file": "flag"
  },
  "flamingo": {
   "pic": "🦩",
   "ipa": "/fləˈmɪŋɡoʊ/",
   "mean": "フラミンゴ",
   "file": "flamingo"
  },
  "flies": {
   "pic": "🪰",
   "ipa": "/ˈflaɪz/",
   "mean": "ハエ",
   "file": "flies"
  },
  "flower": {
   "pic": "🌸",
   "ipa": "/ˈflaʊər/",
   "mean": "はな",
   "file": "flower"
  },
  "fog": {
   "pic": "🌫️",
   "ipa": "/ˈfɑɡ/",
   "mean": "きり",
   "file": "fog"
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
  "forest": {
   "pic": "🌲",
   "ipa": "/ˈfɔrəst/",
   "mean": "もり",
   "file": "forest"
  },
  "fork": {
   "pic": "🍴",
   "ipa": "/ˈfɔrk/",
   "mean": "フォーク",
   "file": "fork"
  },
  "forty": {
   "pic": "40",
   "ipa": "/ˈfɔrti/",
   "mean": "よんじゅう",
   "file": "forty"
  },
  "fountain": {
   "pic": "⛲",
   "ipa": "/ˈfaʊntən/",
   "mean": "ふんすい",
   "file": "fountain"
  },
  "four": {
   "pic": "4",
   "ipa": "/ˈfɔr/",
   "mean": "よん",
   "file": "four"
  },
  "fourteen": {
   "pic": "14",
   "ipa": "/ˌfɔrˈtin/",
   "mean": "じゅうよん",
   "file": "fourteen"
  },
  "fox": {
   "pic": "🦊",
   "ipa": "/ˈfɑks/",
   "mean": "きつね",
   "file": "fox"
  },
  "fried chicken": {
   "pic": "🍗",
   "ipa": "/ˌfraɪd ˈtʃɪkən/",
   "mean": "フライドチキン",
   "file": "fried_chicken"
  },
  "fried shrimp": {
   "pic": "🍤",
   "ipa": "/ˌfraɪd ˈʃrɪmp/",
   "mean": "えびフライ",
   "file": "fried_shrimp"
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
  "frown": {
   "pic": "☹️",
   "ipa": "/ˈfraʊn/",
   "mean": "むっとしたかお",
   "file": "frown"
  },
  "galaxy": {
   "pic": "🌌",
   "ipa": "/ˈɡæləksi/",
   "mean": "ぎんが",
   "file": "galaxy"
  },
  "game": {
   "pic": "🎮",
   "ipa": "/ˈɡeɪm/",
   "mean": "ゲーム",
   "file": "game"
  },
  "garbage": {
   "pic": "🗑️",
   "ipa": "/ˈɡɑrbɪdʒ/",
   "mean": "ごみ",
   "file": "garbage"
  },
  "garlic": {
   "pic": "🧄",
   "ipa": "/ˈɡɑrlɪk/",
   "mean": "にんにく",
   "file": "garlic"
  },
  "gas": {
   "pic": "⛽",
   "ipa": "/ˈɡæs/",
   "mean": "ガソリン",
   "file": "gas"
  },
  "gear": {
   "pic": "⚙️",
   "ipa": "/ˈɡɪr/",
   "mean": "はぐるま",
   "file": "gear"
  },
  "genie": {
   "pic": "🧞",
   "ipa": "/ˈdʒini/",
   "mean": "ランプのせい",
   "file": "genie"
  },
  "germ": {
   "pic": "🦠",
   "ipa": "/ˈdʒɜrm/",
   "mean": "ばいきん",
   "file": "germ"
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
  "giraffe": {
   "pic": "🦒",
   "ipa": "/dʒəˈræf/",
   "mean": "キリン",
   "file": "giraffe"
  },
  "glasses": {
   "pic": "👓",
   "ipa": "/ˈɡlæsɪz/",
   "mean": "めがね",
   "file": "glasses"
  },
  "globe": {
   "pic": "🌍",
   "ipa": "/ˈɡloʊb/",
   "mean": "ちきゅう",
   "file": "globe"
  },
  "goat": {
   "pic": "🐐",
   "ipa": "/ˈɡoʊt/",
   "mean": "やぎ",
   "file": "goat"
  },
  "goggles": {
   "pic": "🥽",
   "ipa": "/ˈɡɑɡəlz/",
   "mean": "ゴーグル",
   "file": "goggles"
  },
  "gold": {
   "pic": "🥇",
   "ipa": "/ˈɡoʊld/",
   "mean": "きんメダル",
   "file": "gold"
  },
  "golf": {
   "pic": "⛳",
   "ipa": "/ˈɡɑlf/",
   "mean": "ゴルフ",
   "file": "golf"
  },
  "gondola": {
   "pic": "🚡",
   "ipa": "/ˈɡɑndələ/",
   "mean": "ゴンドラ",
   "file": "gondola"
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
  "grandpa": {
   "pic": "👴",
   "ipa": "/ˈɡrænˌpɑ/",
   "mean": "おじいちゃん",
   "file": "grandpa"
  },
  "grapes": {
   "pic": "🍇",
   "ipa": "/ˈɡreɪps/",
   "mean": "ぶどう",
   "file": "grapes"
  },
  "graph": {
   "pic": "📊",
   "ipa": "/ˈɡræf/",
   "mean": "グラフ",
   "file": "graph"
  },
  "grasshopper": {
   "pic": "🦗",
   "ipa": "/ˈɡræsˌhɑpər/",
   "mean": "バッタ",
   "file": "grasshopper"
  },
  "green": {
   "pic": "🟩",
   "ipa": "/ˈɡrin/",
   "mean": "みどり",
   "file": "green"
  },
  "grin": {
   "pic": "😁",
   "ipa": "/ˈɡrɪn/",
   "mean": "にっこり",
   "file": "grin"
  },
  "guard": {
   "pic": "💂",
   "ipa": "/ˈɡɑrd/",
   "mean": "えいへい",
   "file": "guard"
  },
  "guitar": {
   "pic": "🎸",
   "ipa": "/ɡɪˈtɑr/",
   "mean": "ギター",
   "file": "guitar"
  },
  "hair": {
   "pic": "💇",
   "ipa": "/ˈhɛr/",
   "mean": "かみのけ",
   "file": "hair"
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
  "hamster": {
   "pic": "🐹",
   "ipa": "/ˈhæmstər/",
   "mean": "ハムスター",
   "file": "hamster"
  },
  "hand": {
   "pic": "✋",
   "ipa": "/ˈhænd/",
   "mean": "て",
   "file": "hand"
  },
  "happy": {
   "pic": "😀",
   "ipa": "/ˈhæpi/",
   "mean": "うれしい",
   "file": "happy"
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
  "hedgehog": {
   "pic": "🦔",
   "ipa": "/ˈhɛdʒˌhɔɡ/",
   "mean": "はりねずみ",
   "file": "hedgehog"
  },
  "helicopter": {
   "pic": "🚁",
   "ipa": "/ˈhɛlɪˌkɑptər/",
   "mean": "ヘリコプター",
   "file": "helicopter"
  },
  "helmet": {
   "pic": "⛑️",
   "ipa": "/ˈhɛlmɪt/",
   "mean": "ヘルメット",
   "file": "helmet"
  },
  "hen": {
   "pic": "🐔",
   "ipa": "/ˈhɛn/",
   "mean": "めんどり",
   "file": "hen"
  },
  "herb": {
   "pic": "🌿",
   "ipa": "/ˈɜrb/",
   "mean": "ハーブ",
   "file": "herb"
  },
  "hi": {
   "pic": "👋",
   "ipa": "/ˈhaɪ/",
   "mean": "やあ（こんにちは）",
   "file": "hi"
  },
  "hippo": {
   "pic": "🦛",
   "ipa": "/ˈhɪpoʊ/",
   "mean": "かば",
   "file": "hippo"
  },
  "hockey": {
   "pic": "🏒",
   "ipa": "/ˈhɑki/",
   "mean": "ホッケー",
   "file": "hockey"
  },
  "hole": {
   "pic": "🕳️",
   "ipa": "/ˈhoʊl/",
   "mean": "あな",
   "file": "hole"
  },
  "honey": {
   "pic": "🍯",
   "ipa": "/ˈhʌni/",
   "mean": "はちみつ",
   "file": "honey"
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
  "hospital": {
   "pic": "🏥",
   "ipa": "/ˈhɑspɪtəl/",
   "mean": "びょういん",
   "file": "hospital"
  },
  "hot": {
   "pic": "🥵",
   "ipa": "/ˈhɑt/",
   "mean": "あつい",
   "file": "hot"
  },
  "hot dog": {
   "pic": "🌭",
   "ipa": "/ˈhɑt ˌdɔɡ/",
   "mean": "ホットドッグ",
   "file": "hot_dog"
  },
  "hotel": {
   "pic": "🏨",
   "ipa": "/hoʊˈtɛl/",
   "mean": "ホテル",
   "file": "hotel"
  },
  "hourglass": {
   "pic": "⏳",
   "ipa": "/ˈaʊərˌɡlæs/",
   "mean": "すなどけい",
   "file": "hourglass"
  },
  "house": {
   "pic": "🏠",
   "ipa": "/ˈhaʊs/",
   "mean": "いえ",
   "file": "house"
  },
  "hug": {
   "pic": "🫂",
   "ipa": "/ˈhʌɡ/",
   "mean": "ぎゅっと だきしめる（ハグ）",
   "file": "hug"
  },
  "human": {
   "pic": "🧍",
   "ipa": "/ˈhjumən/",
   "mean": "にんげん",
   "file": "human"
  },
  "hundred": {
   "pic": "💯",
   "ipa": "/ˈhʌndrəd/",
   "mean": "ひゃく",
   "file": "hundred"
  },
  "ice": {
   "pic": "🧊",
   "ipa": "/ˈaɪs/",
   "mean": "こおり",
   "file": "ice"
  },
  "igloo": {
   "pic": "🛖",
   "ipa": "/ˈɪɡlu/",
   "mean": "かまくら（こおりの いえ）",
   "file": "igloo"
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
  "inch": {
   "pic": "📏",
   "ipa": "/ˈɪntʃ/",
   "mean": "インチ（ながさ）",
   "file": "inch"
  },
  "index finger": {
   "pic": "☝️",
   "ipa": "/ˈɪnˌdɛks ˈfɪŋɡər/",
   "mean": "ひとさしゆび",
   "file": "index_finger"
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
  "island": {
   "pic": "🏝️",
   "ipa": "/ˈaɪlənd/",
   "mean": "しま",
   "file": "island"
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
  "jeans": {
   "pic": "👖",
   "ipa": "/ˈdʒinz/",
   "mean": "ジーンズ",
   "file": "jeans"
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
  "jewel": {
   "pic": "💎",
   "ipa": "/ˈdʒuəl/",
   "mean": "ほうせき",
   "file": "jewel"
  },
  "jigsaw": {
   "pic": "🧩",
   "ipa": "/ˈdʒɪɡˌsɔ/",
   "mean": "ジグソーパズル",
   "file": "jigsaw"
  },
  "joker": {
   "pic": "🃏",
   "ipa": "/ˈdʒoʊkər/",
   "mean": "ジョーカー",
   "file": "joker"
  },
  "joystick": {
   "pic": "🕹️",
   "ipa": "/ˈdʒɔɪstɪk/",
   "mean": "ジョイスティック",
   "file": "joystick"
  },
  "judo": {
   "pic": "🥋",
   "ipa": "/ˈdʒudoʊ/",
   "mean": "じゅうどう",
   "file": "judo"
  },
  "juggle": {
   "pic": "🤹",
   "ipa": "/ˈdʒʌɡəl/",
   "mean": "ジャグリング",
   "file": "juggle"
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
  "keyboard": {
   "pic": "⌨️",
   "ipa": "/ˈkiˌbɔrd/",
   "mean": "キーボード",
   "file": "keyboard"
  },
  "kid": {
   "pic": "🧒",
   "ipa": "/ˈkɪd/",
   "mean": "こども",
   "file": "kid"
  },
  "kimono": {
   "pic": "👘",
   "ipa": "/kəˈmoʊnoʊ/",
   "mean": "きもの",
   "file": "kimono"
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
  "kitten": {
   "pic": "🐈",
   "ipa": "/ˈkɪtən/",
   "mean": "こねこ",
   "file": "kitten"
  },
  "kiwi": {
   "pic": "🥝",
   "ipa": "/ˈkiwi/",
   "mean": "キウイ",
   "file": "kiwi"
  },
  "koala": {
   "pic": "🐨",
   "ipa": "/koʊˈɑlə/",
   "mean": "コアラ",
   "file": "koala"
  },
  "label": {
   "pic": "🏷️",
   "ipa": "/ˈleɪbəl/",
   "mean": "ラベル",
   "file": "label"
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
  "lantern": {
   "pic": "🏮",
   "ipa": "/ˈlæntərn/",
   "mean": "ちょうちん",
   "file": "lantern"
  },
  "laugh": {
   "pic": "😂",
   "ipa": "/ˈlæf/",
   "mean": "わらう",
   "file": "laugh"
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
  "light": {
   "pic": "💡",
   "ipa": "/ˈlaɪt/",
   "mean": "でんき",
   "file": "light"
  },
  "lightning": {
   "pic": "⚡",
   "ipa": "/ˈlaɪtnɪŋ/",
   "mean": "いなずま",
   "file": "lightning"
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
  "lipstick": {
   "pic": "💄",
   "ipa": "/ˈlɪpˌstɪk/",
   "mean": "くちべに",
   "file": "lipstick"
  },
  "llama": {
   "pic": "🦙",
   "ipa": "/ˈlɑmə/",
   "mean": "ラマ",
   "file": "llama"
  },
  "lobster": {
   "pic": "🦞",
   "ipa": "/ˈlɑbstər/",
   "mean": "ロブスター",
   "file": "lobster"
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
  "look": {
   "pic": "👀",
   "ipa": "/ˈlʊk/",
   "mean": "みる",
   "file": "look"
  },
  "loop": {
   "pic": "➰",
   "ipa": "/ˈlup/",
   "mean": "わ（ループ）",
   "file": "loop"
  },
  "lotus": {
   "pic": "🪷",
   "ipa": "/ˈloʊtəs/",
   "mean": "はす",
   "file": "lotus"
  },
  "loud": {
   "pic": "🔊",
   "ipa": "/ˈlaʊd/",
   "mean": "おとがおおきい",
   "file": "loud"
  },
  "lung": {
   "pic": "🫁",
   "ipa": "/ˈlʌŋ/",
   "mean": "はい（からだ）",
   "file": "lung"
  },
  "magic": {
   "pic": "🪄",
   "ipa": "/ˈmædʒɪk/",
   "mean": "まほう",
   "file": "magic"
  },
  "magnet": {
   "pic": "🧲",
   "ipa": "/ˈmæɡnɪt/",
   "mean": "じしゃく",
   "file": "magnet"
  },
  "mail": {
   "pic": "📬",
   "ipa": "/ˈmeɪl/",
   "mean": "ゆうびん",
   "file": "mail"
  },
  "mailbox": {
   "pic": "📮",
   "ipa": "/ˈmeɪlˌbɑks/",
   "mean": "ポスト",
   "file": "mailbox"
  },
  "mammoth": {
   "pic": "🦣",
   "ipa": "/ˈmæməθ/",
   "mean": "マンモス",
   "file": "mammoth"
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
  "maple": {
   "pic": "🍁",
   "ipa": "/ˈmeɪpəl/",
   "mean": "もみじ",
   "file": "maple"
  },
  "mask": {
   "pic": "😷",
   "ipa": "/ˈmæsk/",
   "mean": "マスク",
   "file": "mask"
  },
  "medal": {
   "pic": "🏅",
   "ipa": "/ˈmɛdəl/",
   "mean": "メダル",
   "file": "medal"
  },
  "medicine": {
   "pic": "💊",
   "ipa": "/ˈmɛdəsən/",
   "mean": "くすり",
   "file": "medicine"
  },
  "melon": {
   "pic": "🍈",
   "ipa": "/ˈmɛlən/",
   "mean": "メロン",
   "file": "melon"
  },
  "mermaid": {
   "pic": "🧜",
   "ipa": "/ˈmɜrˌmeɪd/",
   "mean": "にんぎょ",
   "file": "mermaid"
  },
  "microscope": {
   "pic": "🔬",
   "ipa": "/ˈmaɪkrəˌskoʊp/",
   "mean": "けんびきょう",
   "file": "microscope"
  },
  "milk": {
   "pic": "🥛",
   "ipa": "/ˈmɪlk/",
   "mean": "ぎゅうにゅう",
   "file": "milk"
  },
  "mirror": {
   "pic": "🪞",
   "ipa": "/ˈmɪrər/",
   "mean": "かがみ",
   "file": "mirror"
  },
  "mitten": {
   "pic": "🧤",
   "ipa": "/ˈmɪtən/",
   "mean": "てぶくろ（ミトン）",
   "file": "mitten"
  },
  "money": {
   "pic": "💰",
   "ipa": "/ˈmʌni/",
   "mean": "おかね",
   "file": "money"
  },
  "monkey": {
   "pic": "🐵",
   "ipa": "/ˈmʌŋki/",
   "mean": "さる",
   "file": "monkey"
  },
  "moo": {
   "pic": "🐮",
   "ipa": "/ˈmu/",
   "mean": "もー（うしのなきごえ）",
   "file": "moo"
  },
  "moon": {
   "pic": "🌙",
   "ipa": "/ˈmun/",
   "mean": "つき",
   "file": "moon"
  },
  "morning": {
   "pic": "🌅",
   "ipa": "/ˈmɔrnɪŋ/",
   "mean": "あさ",
   "file": "morning"
  },
  "mosquito": {
   "pic": "🦟",
   "ipa": "/məˈskitoʊ/",
   "mean": "か（むし）",
   "file": "mosquito"
  },
  "mother": {
   "pic": "👩",
   "ipa": "/ˈmʌðər/",
   "mean": "おかあさん",
   "file": "mother"
  },
  "motorboat": {
   "pic": "🛥️",
   "ipa": "/ˈmoʊtərˌboʊt/",
   "mean": "モーターボート",
   "file": "motorboat"
  },
  "motorcycle": {
   "pic": "🏍️",
   "ipa": "/ˈmoʊtərˌsaɪkəl/",
   "mean": "オートバイ",
   "file": "motorcycle"
  },
  "mountain": {
   "pic": "⛰️",
   "ipa": "/ˈmaʊntən/",
   "mean": "やま",
   "file": "mountain"
  },
  "mouse": {
   "pic": "🐭",
   "ipa": "/ˈmaʊs/",
   "mean": "ねずみ",
   "file": "mouse"
  },
  "mousetrap": {
   "pic": "🪤",
   "ipa": "/ˈmaʊsˌtræp/",
   "mean": "ねずみとり",
   "file": "mousetrap"
  },
  "mouth": {
   "pic": "👄",
   "ipa": "/ˈmaʊθ/",
   "mean": "くち",
   "file": "mouth"
  },
  "museum": {
   "pic": "🏛️",
   "ipa": "/mjuˈziəm/",
   "mean": "はくぶつかん",
   "file": "museum"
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
  "musician": {
   "pic": "🧑‍🎤",
   "ipa": "/mjuˈzɪʃən/",
   "mean": "ミュージシャン",
   "file": "musician"
  },
  "mute": {
   "pic": "🔇",
   "ipa": "/ˈmjut/",
   "mean": "おとをけす",
   "file": "mute"
  },
  "nail": {
   "pic": "💅",
   "ipa": "/ˈneɪl/",
   "mean": "つめ",
   "file": "nail"
  },
  "name tag": {
   "pic": "📛",
   "ipa": "/ˈneɪm ˌtæɡ/",
   "mean": "なふだ",
   "file": "name_tag"
  },
  "nap": {
   "pic": "😴",
   "ipa": "/ˈnæp/",
   "mean": "ひるね",
   "file": "nap"
  },
  "needle": {
   "pic": "🪡",
   "ipa": "/ˈnidəl/",
   "mean": "はり（ぬいばり）",
   "file": "needle"
  },
  "nest": {
   "pic": "🪺",
   "ipa": "/ˈnɛst/",
   "mean": "す（とりの いえ）",
   "file": "nest"
  },
  "nesting doll": {
   "pic": "🪆",
   "ipa": "/ˈnɛstɪŋ ˌdɑl/",
   "mean": "マトリョーシカ",
   "file": "nesting_doll"
  },
  "net": {
   "pic": "🥅",
   "ipa": "/ˈnɛt/",
   "mean": "あみ",
   "file": "net"
  },
  "newspaper": {
   "pic": "📰",
   "ipa": "/ˈnuzˌpeɪpər/",
   "mean": "しんぶん",
   "file": "newspaper"
  },
  "night": {
   "pic": "🌃",
   "ipa": "/ˈnaɪt/",
   "mean": "よる",
   "file": "night"
  },
  "nine": {
   "pic": "9",
   "ipa": "/ˈnaɪn/",
   "mean": "きゅう",
   "file": "nine"
  },
  "ninja": {
   "pic": "🥷",
   "ipa": "/ˈnɪndʒə/",
   "mean": "にんじゃ",
   "file": "ninja"
  },
  "noise": {
   "pic": "📢",
   "ipa": "/ˈnɔɪz/",
   "mean": "うるさいおと",
   "file": "noise"
  },
  "noodles": {
   "pic": "🍜",
   "ipa": "/ˈnudəlz/",
   "mean": "めん",
   "file": "noodles"
  },
  "north": {
   "pic": "🧭",
   "ipa": "/ˈnɔrθ/",
   "mean": "きた",
   "file": "north"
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
  "notepad": {
   "pic": "🗒️",
   "ipa": "/ˈnoʊtˌpæd/",
   "mean": "メモちょう",
   "file": "notepad"
  },
  "numbers": {
   "pic": "🔢",
   "ipa": "/ˈnʌmbərz/",
   "mean": "すうじ",
   "file": "numbers"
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
  "oink": {
   "pic": "🐖",
   "ipa": "/ˈɔɪŋk/",
   "mean": "ブーブー（ぶた）",
   "file": "oink"
  },
  "olive": {
   "pic": "🫒",
   "ipa": "/ˈɑlɪv/",
   "mean": "オリーブ",
   "file": "olive"
  },
  "onion": {
   "pic": "🧅",
   "ipa": "/ˈʌnjən/",
   "mean": "たまねぎ",
   "file": "onion"
  },
  "orange": {
   "pic": "🍊",
   "ipa": "/ˈɔrɪndʒ/",
   "mean": "オレンジ",
   "file": "orange"
  },
  "ostrich": {
   "pic": "img:ostrich",
   "ipa": "/ˈɑstrɪtʃ/",
   "mean": "だちょう",
   "file": "ostrich"
  },
  "otter": {
   "pic": "🦦",
   "ipa": "/ˈɑtər/",
   "mean": "かわうそ",
   "file": "otter"
  },
  "ouch": {
   "pic": "🤕",
   "ipa": "/ˈaʊtʃ/",
   "mean": "いたい！",
   "file": "ouch"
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
  "oyster": {
   "pic": "🦪",
   "ipa": "/ˈɔɪstər/",
   "mean": "かき（かい）",
   "file": "oyster"
  },
  "pail": {
   "pic": "🪣",
   "ipa": "/ˈpeɪl/",
   "mean": "バケツ",
   "file": "pail"
  },
  "paint": {
   "pic": "🎨",
   "ipa": "/ˈpeɪnt/",
   "mean": "えのぐ",
   "file": "paint"
  },
  "paintbrush": {
   "pic": "🖌️",
   "ipa": "/ˈpeɪntˌbrʌʃ/",
   "mean": "ふで",
   "file": "paintbrush"
  },
  "painter": {
   "pic": "🧑‍🎨",
   "ipa": "/ˈpeɪntər/",
   "mean": "えかき",
   "file": "painter"
  },
  "painting": {
   "pic": "🖼️",
   "ipa": "/ˈpeɪntɪŋ/",
   "mean": "え（かいが）",
   "file": "painting"
  },
  "pan": {
   "pic": "🍳",
   "ipa": "/ˈpæn/",
   "mean": "フライパン",
   "file": "pan"
  },
  "pancake": {
   "pic": "🥞",
   "ipa": "/ˈpænˌkeɪk/",
   "mean": "ホットケーキ",
   "file": "pancake"
  },
  "panda": {
   "pic": "🐼",
   "ipa": "/ˈpændə/",
   "mean": "パンダ",
   "file": "panda"
  },
  "parachute": {
   "pic": "🪂",
   "ipa": "/ˈpɛrəˌʃut/",
   "mean": "パラシュート",
   "file": "parachute"
  },
  "parrot": {
   "pic": "🦜",
   "ipa": "/ˈpɛrət/",
   "mean": "オウム",
   "file": "parrot"
  },
  "party": {
   "pic": "🎉",
   "ipa": "/ˈpɑrti/",
   "mean": "パーティー",
   "file": "party"
  },
  "peach": {
   "pic": "🍑",
   "ipa": "/ˈpitʃ/",
   "mean": "もも",
   "file": "peach"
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
  "pencil": {
   "pic": "✏️",
   "ipa": "/ˈpɛnsəl/",
   "mean": "えんぴつ",
   "file": "pencil"
  },
  "penguin": {
   "pic": "🐧",
   "ipa": "/ˈpɛŋɡwɪn/",
   "mean": "ペンギン",
   "file": "penguin"
  },
  "pepper": {
   "pic": "🫑",
   "ipa": "/ˈpɛpər/",
   "mean": "ピーマン",
   "file": "pepper"
  },
  "phone": {
   "pic": "📱",
   "ipa": "/ˈfoʊn/",
   "mean": "でんわ",
   "file": "phone"
  },
  "piano": {
   "pic": "🎹",
   "ipa": "/piˈænoʊ/",
   "mean": "ピアノ",
   "file": "piano"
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
  "pineapple": {
   "pic": "🍍",
   "ipa": "/ˈpaɪˌnæpəl/",
   "mean": "パイナップル",
   "file": "pineapple"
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
  "planet": {
   "pic": "🪐",
   "ipa": "/ˈplænɪt/",
   "mean": "わくせい",
   "file": "planet"
  },
  "plug": {
   "pic": "🔌",
   "ipa": "/ˈplʌɡ/",
   "mean": "プラグ",
   "file": "plug"
  },
  "point": {
   "pic": "👉",
   "ipa": "/ˈpɔɪnt/",
   "mean": "ゆびさす",
   "file": "point"
  },
  "police": {
   "pic": "👮",
   "ipa": "/pəˈlis/",
   "mean": "けいさつ（おまわりさん）",
   "file": "police"
  },
  "poodle": {
   "pic": "🐩",
   "ipa": "/ˈpudəl/",
   "mean": "プードル",
   "file": "poodle"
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
  "potato": {
   "pic": "🥔",
   "ipa": "/pəˈteɪtoʊ/",
   "mean": "じゃがいも",
   "file": "potato"
  },
  "pouch": {
   "pic": "👝",
   "ipa": "/ˈpaʊtʃ/",
   "mean": "ポーチ",
   "file": "pouch"
  },
  "pretzel": {
   "pic": "🥨",
   "ipa": "/ˈprɛtsəl/",
   "mean": "プレッツェル",
   "file": "pretzel"
  },
  "prince": {
   "pic": "🤴",
   "ipa": "/ˈprɪns/",
   "mean": "おうじさま",
   "file": "prince"
  },
  "princess": {
   "pic": "👸",
   "ipa": "/ˈprɪnsɛs/",
   "mean": "おひめさま",
   "file": "princess"
  },
  "printer": {
   "pic": "🖨️",
   "ipa": "/ˈprɪntər/",
   "mean": "プリンター",
   "file": "printer"
  },
  "pudding": {
   "pic": "🍮",
   "ipa": "/ˈpʊdɪŋ/",
   "mean": "プリン",
   "file": "pudding"
  },
  "pumpkin": {
   "pic": "🎃",
   "ipa": "/ˈpʌmpkɪn/",
   "mean": "かぼちゃ",
   "file": "pumpkin"
  },
  "purse": {
   "pic": "👛",
   "ipa": "/ˈpɜrs/",
   "mean": "さいふ",
   "file": "purse"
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
  "quiet": {
   "pic": "🤫",
   "ipa": "/ˈkwaɪət/",
   "mean": "しずか",
   "file": "quiet"
  },
  "quiz": {
   "pic": "📝",
   "ipa": "/ˈkwɪz/",
   "mean": "クイズ",
   "file": "quiz"
  },
  "rabbit": {
   "pic": "🐰",
   "ipa": "/ˈræbɪt/",
   "mean": "うさぎ",
   "file": "rabbit"
  },
  "raccoon": {
   "pic": "🦝",
   "ipa": "/ræˈkun/",
   "mean": "アライグマ",
   "file": "raccoon"
  },
  "race car": {
   "pic": "🏎️",
   "ipa": "/ˈreɪs ˌkɑr/",
   "mean": "レーシングカー",
   "file": "race_car"
  },
  "racket": {
   "pic": "🏸",
   "ipa": "/ˈrækɪt/",
   "mean": "ラケット",
   "file": "racket"
  },
  "radio": {
   "pic": "📻",
   "ipa": "/ˈreɪdioʊ/",
   "mean": "ラジオ",
   "file": "radio"
  },
  "railroad": {
   "pic": "🛤️",
   "ipa": "/ˈreɪlˌroʊd/",
   "mean": "せんろ",
   "file": "railroad"
  },
  "rain": {
   "pic": "🌧️",
   "ipa": "/ˈreɪn/",
   "mean": "あめ",
   "file": "rain"
  },
  "rainbow": {
   "pic": "🌈",
   "ipa": "/ˈreɪnˌboʊ/",
   "mean": "にじ",
   "file": "rainbow"
  },
  "raindrop": {
   "pic": "💧",
   "ipa": "/ˈreɪnˌdrɑp/",
   "mean": "あまつぶ",
   "file": "raindrop"
  },
  "rainy": {
   "pic": "☔",
   "ipa": "/ˈreɪni/",
   "mean": "あめのひ",
   "file": "rainy"
  },
  "ram": {
   "pic": "🐏",
   "ipa": "/ˈræm/",
   "mean": "おひつじ",
   "file": "ram"
  },
  "rat": {
   "pic": "🐀",
   "ipa": "/ˈræt/",
   "mean": "ねずみ",
   "file": "rat"
  },
  "red": {
   "pic": "🟥",
   "ipa": "/ˈrɛd/",
   "mean": "あか",
   "file": "red"
  },
  "rescue": {
   "pic": "🛟",
   "ipa": "/ˈrɛskju/",
   "mean": "たすける",
   "file": "rescue"
  },
  "rhino": {
   "pic": "🦏",
   "ipa": "/ˈraɪnoʊ/",
   "mean": "サイ",
   "file": "rhino"
  },
  "ribbon": {
   "pic": "🎀",
   "ipa": "/ˈrɪbən/",
   "mean": "リボン",
   "file": "ribbon"
  },
  "rice": {
   "pic": "🍚",
   "ipa": "/ˈraɪs/",
   "mean": "ごはん",
   "file": "rice"
  },
  "rice ball": {
   "pic": "🍙",
   "ipa": "/ˈraɪs ˌbɔl/",
   "mean": "おにぎり",
   "file": "rice_ball"
  },
  "ring": {
   "pic": "💍",
   "ipa": "/ˈrɪŋ/",
   "mean": "ゆびわ",
   "file": "ring"
  },
  "river": {
   "pic": "🏞️",
   "ipa": "/ˈrɪvər/",
   "mean": "かわ",
   "file": "river"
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
  "roller skate": {
   "pic": "🛼",
   "ipa": "/ˈroʊlər ˌskeɪt/",
   "mean": "ローラースケート",
   "file": "roller_skate"
  },
  "rope": {
   "pic": "🪢",
   "ipa": "/ˈroʊp/",
   "mean": "ロープ（なわ）",
   "file": "rope"
  },
  "rose": {
   "pic": "🌹",
   "ipa": "/ˈroʊz/",
   "mean": "ばら",
   "file": "rose"
  },
  "rugby": {
   "pic": "🏉",
   "ipa": "/ˈrʌɡbi/",
   "mean": "ラグビー",
   "file": "rugby"
  },
  "run": {
   "pic": "🏃",
   "ipa": "/ˈrʌn/",
   "mean": "はしる",
   "file": "run"
  },
  "salad": {
   "pic": "🥗",
   "ipa": "/ˈsæləd/",
   "mean": "サラダ",
   "file": "salad"
  },
  "salt": {
   "pic": "🧂",
   "ipa": "/ˈsɔlt/",
   "mean": "しお",
   "file": "salt"
  },
  "sand": {
   "pic": "🏖️",
   "ipa": "/ˈsænd/",
   "mean": "すな",
   "file": "sand"
  },
  "sandwich": {
   "pic": "🥪",
   "ipa": "/ˈsænˌwɪtʃ/",
   "mean": "サンドイッチ",
   "file": "sandwich"
  },
  "saw": {
   "pic": "🪚",
   "ipa": "/ˈsɔ/",
   "mean": "のこぎり",
   "file": "saw"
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
  "scooter": {
   "pic": "🛴",
   "ipa": "/ˈskutər/",
   "mean": "キックボード",
   "file": "scooter"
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
  "seat": {
   "pic": "💺",
   "ipa": "/ˈsit/",
   "mean": "ざせき（いす）",
   "file": "seat"
  },
  "seven": {
   "pic": "7",
   "ipa": "/ˈsɛvən/",
   "mean": "なな",
   "file": "seven"
  },
  "shampoo": {
   "pic": "🧴",
   "ipa": "/ʃæmˈpu/",
   "mean": "シャンプー",
   "file": "shampoo"
  },
  "shamrock": {
   "pic": "☘️",
   "ipa": "/ˈʃæmˌrɑk/",
   "mean": "クローバー",
   "file": "shamrock"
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
  "shop": {
   "pic": "🏪",
   "ipa": "/ˈʃɑp/",
   "mean": "おみせ",
   "file": "shop"
  },
  "shopping": {
   "pic": "🛍️",
   "ipa": "/ˈʃɑpɪŋ/",
   "mean": "かいもの",
   "file": "shopping"
  },
  "shorts": {
   "pic": "🩳",
   "ipa": "/ˈʃɔrts/",
   "mean": "はんズボン",
   "file": "shorts"
  },
  "shower": {
   "pic": "🚿",
   "ipa": "/ˈʃaʊər/",
   "mean": "シャワー",
   "file": "shower"
  },
  "shrimp": {
   "pic": "🦐",
   "ipa": "/ˈʃrɪmp/",
   "mean": "えび",
   "file": "shrimp"
  },
  "silver": {
   "pic": "🥈",
   "ipa": "/ˈsɪlvər/",
   "mean": "ぎん",
   "file": "silver"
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
  "skate": {
   "pic": "⛸️",
   "ipa": "/ˈskeɪt/",
   "mean": "スケート",
   "file": "skate"
  },
  "skateboard": {
   "pic": "🛹",
   "ipa": "/ˈskeɪtˌbɔrd/",
   "mean": "スケートボード",
   "file": "skateboard"
  },
  "ski": {
   "pic": "🎿",
   "ipa": "/ˈski/",
   "mean": "スキー",
   "file": "ski"
  },
  "skiing": {
   "pic": "⛷️",
   "ipa": "/ˈskiɪŋ/",
   "mean": "スキー",
   "file": "skiing"
  },
  "skunk": {
   "pic": "🦨",
   "ipa": "/ˈskʌŋk/",
   "mean": "スカンク",
   "file": "skunk"
  },
  "sled": {
   "pic": "🛷",
   "ipa": "/ˈslɛd/",
   "mean": "そり",
   "file": "sled"
  },
  "sleep": {
   "pic": "💤",
   "ipa": "/ˈslip/",
   "mean": "ねむる",
   "file": "sleep"
  },
  "slide": {
   "pic": "🛝",
   "ipa": "/ˈslaɪd/",
   "mean": "すべりだい",
   "file": "slide"
  },
  "smile": {
   "pic": "😊",
   "ipa": "/ˈsmaɪl/",
   "mean": "えがお",
   "file": "smile"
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
  "sneeze": {
   "pic": "🤧",
   "ipa": "/ˈsniz/",
   "mean": "くしゃみ",
   "file": "sneeze"
  },
  "snow": {
   "pic": "❄️",
   "ipa": "/ˈsnoʊ/",
   "mean": "ゆき",
   "file": "snow"
  },
  "snowboard": {
   "pic": "🏂",
   "ipa": "/ˈsnoʊˌbɔrd/",
   "mean": "スノーボード",
   "file": "snowboard"
  },
  "snowman": {
   "pic": "⛄",
   "ipa": "/ˈsnoʊˌmæn/",
   "mean": "ゆきだるま",
   "file": "snowman"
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
  "song": {
   "pic": "🎶",
   "ipa": "/ˈsɔŋ/",
   "mean": "うた",
   "file": "song"
  },
  "spade": {
   "pic": "♠️",
   "ipa": "/ˈspeɪd/",
   "mean": "スペード",
   "file": "spade"
  },
  "spaghetti": {
   "pic": "🍝",
   "ipa": "/spəˈɡɛti/",
   "mean": "スパゲッティ",
   "file": "spaghetti"
  },
  "sparkler": {
   "pic": "🎇",
   "ipa": "/ˈspɑrklər/",
   "mean": "てもちはなび",
   "file": "sparkler"
  },
  "speedboat": {
   "pic": "🚤",
   "ipa": "/ˈspidˌboʊt/",
   "mean": "スピードボート",
   "file": "speedboat"
  },
  "spider": {
   "pic": "🕷️",
   "ipa": "/ˈspaɪdər/",
   "mean": "くも（むし）",
   "file": "spider"
  },
  "splash": {
   "pic": "💦",
   "ipa": "/ˈsplæʃ/",
   "mean": "ばしゃっ（みずしぶき）",
   "file": "splash"
  },
  "spoon": {
   "pic": "🥄",
   "ipa": "/ˈspun/",
   "mean": "スプーン",
   "file": "spoon"
  },
  "sprout": {
   "pic": "🌱",
   "ipa": "/ˈspraʊt/",
   "mean": "め（しんめ）",
   "file": "sprout"
  },
  "squid": {
   "pic": "🦑",
   "ipa": "/ˈskwɪd/",
   "mean": "いか",
   "file": "squid"
  },
  "squiggle": {
   "pic": "〰️",
   "ipa": "/ˈskwɪɡəl/",
   "mean": "くねくねせん",
   "file": "squiggle"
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
  "station": {
   "pic": "🚉",
   "ipa": "/ˈsteɪʃən/",
   "mean": "えき",
   "file": "station"
  },
  "stop": {
   "pic": "🛑",
   "ipa": "/ˈstɑp/",
   "mean": "とまれ",
   "file": "stop"
  },
  "store": {
   "pic": "🏬",
   "ipa": "/ˈstɔr/",
   "mean": "デパート",
   "file": "store"
  },
  "storm": {
   "pic": "⛈️",
   "ipa": "/ˈstɔrm/",
   "mean": "あらし",
   "file": "storm"
  },
  "streetcar": {
   "pic": "🚋",
   "ipa": "/ˈstritˌkɑr/",
   "mean": "ろめんでんしゃ",
   "file": "streetcar"
  },
  "suitcase": {
   "pic": "🧳",
   "ipa": "/ˈsutˌkeɪs/",
   "mean": "スーツケース",
   "file": "suitcase"
  },
  "sun": {
   "pic": "☀️",
   "ipa": "/ˈsʌn/",
   "mean": "たいよう",
   "file": "sun"
  },
  "sunflower": {
   "pic": "🌻",
   "ipa": "/ˈsʌnˌflaʊər/",
   "mean": "ひまわり",
   "file": "sunflower"
  },
  "sunglasses": {
   "pic": "🕶️",
   "ipa": "/ˈsʌnˌɡlæsɪz/",
   "mean": "サングラス",
   "file": "sunglasses"
  },
  "sushi": {
   "pic": "🍣",
   "ipa": "/ˈsuʃi/",
   "mean": "すし",
   "file": "sushi"
  },
  "swan": {
   "pic": "🦢",
   "ipa": "/ˈswɑn/",
   "mean": "はくちょう",
   "file": "swan"
  },
  "sweet potato": {
   "pic": "🍠",
   "ipa": "/ˈswit pəˌteɪtoʊ/",
   "mean": "さつまいも",
   "file": "sweet_potato"
  },
  "swim": {
   "pic": "🏊",
   "ipa": "/ˈswɪm/",
   "mean": "およぐ",
   "file": "swim"
  },
  "taco": {
   "pic": "🌮",
   "ipa": "/ˈtɑkoʊ/",
   "mean": "タコス",
   "file": "taco"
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
  "teacher": {
   "pic": "🧑‍🏫",
   "ipa": "/ˈtitʃər/",
   "mean": "せんせい",
   "file": "teacher"
  },
  "teapot": {
   "pic": "🫖",
   "ipa": "/ˈtiˌpɑt/",
   "mean": "きゅうす（ティーポット）",
   "file": "teapot"
  },
  "teddy bear": {
   "pic": "🧸",
   "ipa": "/ˈtɛdi ˌbɛr/",
   "mean": "くまの ぬいぐるみ",
   "file": "teddy_bear"
  },
  "telephone": {
   "pic": "☎️",
   "ipa": "/ˈtɛləˌfoʊn/",
   "mean": "でんわ（いえの でんわ）",
   "file": "telephone"
  },
  "television": {
   "pic": "📺",
   "ipa": "/ˈtɛləˌvɪʒən/",
   "mean": "テレビ",
   "file": "television"
  },
  "ten": {
   "pic": "10",
   "ipa": "/ˈtɛn/",
   "mean": "じゅう",
   "file": "ten"
  },
  "tennis": {
   "pic": "🎾",
   "ipa": "/ˈtɛnɪs/",
   "mean": "テニス",
   "file": "tennis"
  },
  "tent": {
   "pic": "⛺",
   "ipa": "/ˈtɛnt/",
   "mean": "テント",
   "file": "tent"
  },
  "thank you": {
   "pic": "🙏",
   "ipa": "/ˈθæŋk ˌju/",
   "mean": "ありがとう",
   "file": "thank_you"
  },
  "that": {
   "pic": "👈",
   "ipa": "/ˈðæt/",
   "mean": "あれ",
   "file": "that"
  },
  "theater": {
   "pic": "🎭",
   "ipa": "/ˈθiətər/",
   "mean": "げきじょう",
   "file": "theater"
  },
  "thermometer": {
   "pic": "🌡️",
   "ipa": "/θərˈmɑmɪtər/",
   "mean": "おんどけい",
   "file": "thermometer"
  },
  "think": {
   "pic": "🤔",
   "ipa": "/ˈθɪŋk/",
   "mean": "かんがえる",
   "file": "think"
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
  "ticket": {
   "pic": "🎫",
   "ipa": "/ˈtɪkɪt/",
   "mean": "きっぷ（チケット）",
   "file": "ticket"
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
  "tire": {
   "pic": "🛞",
   "ipa": "/ˈtaɪər/",
   "mean": "タイヤ",
   "file": "tire"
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
  "toilet paper": {
   "pic": "🧻",
   "ipa": "/ˈtɔɪlət ˌpeɪpər/",
   "mean": "トイレットペーパー",
   "file": "toilet_paper"
  },
  "tomato": {
   "pic": "🍅",
   "ipa": "/təˈmeɪtoʊ/",
   "mean": "トマト",
   "file": "tomato"
  },
  "tongue": {
   "pic": "👅",
   "ipa": "/ˈtʌŋ/",
   "mean": "した（くちの なか）",
   "file": "tongue"
  },
  "tool": {
   "pic": "🔧",
   "ipa": "/ˈtul/",
   "mean": "どうぐ",
   "file": "tool"
  },
  "toolbox": {
   "pic": "🧰",
   "ipa": "/ˈtulˌbɑks/",
   "mean": "どうぐばこ",
   "file": "toolbox"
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
  "tornado": {
   "pic": "🌪️",
   "ipa": "/tɔrˈneɪdoʊ/",
   "mean": "たつまき",
   "file": "tornado"
  },
  "tower": {
   "pic": "🗼",
   "ipa": "/ˈtaʊər/",
   "mean": "タワー",
   "file": "tower"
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
  "truck": {
   "pic": "🚚",
   "ipa": "/ˈtrʌk/",
   "mean": "トラック",
   "file": "truck"
  },
  "tulip": {
   "pic": "🌷",
   "ipa": "/ˈtulɪp/",
   "mean": "チューリップ",
   "file": "tulip"
  },
  "turkey": {
   "pic": "🦃",
   "ipa": "/ˈtɜrki/",
   "mean": "しちめんちょう",
   "file": "turkey"
  },
  "turtle": {
   "pic": "🐢",
   "ipa": "/ˈtɜrtəl/",
   "mean": "かめ",
   "file": "turtle"
  },
  "tuxedo": {
   "pic": "🤵",
   "ipa": "/tʌkˈsidoʊ/",
   "mean": "タキシード",
   "file": "tuxedo"
  },
  "two": {
   "pic": "2",
   "ipa": "/ˈtu/",
   "mean": "に",
   "file": "two"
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
  "university": {
   "pic": "🎓",
   "ipa": "/ˌjunəˈvɜrsəti/",
   "mean": "だいがく",
   "file": "university"
  },
  "unlock": {
   "pic": "🔓",
   "ipa": "/ʌnˈlɑk/",
   "mean": "かぎをあける",
   "file": "unlock"
  },
  "up": {
   "pic": "⬆️",
   "ipa": "/ˈʌp/",
   "mean": "うえ",
   "file": "up"
  },
  "upside-down": {
   "pic": "🙃",
   "ipa": "/ˌʌpsaɪdˈdaʊn/",
   "mean": "さかさま",
   "file": "upside-down"
  },
  "valentine": {
   "pic": "💌",
   "ipa": "/ˈvæləntaɪn/",
   "mean": "バレンタイン",
   "file": "valentine"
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
  "vanilla": {
   "pic": "🍦",
   "ipa": "/vəˈnɪlə/",
   "mean": "バニラ",
   "file": "vanilla"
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
  "video": {
   "pic": "📹",
   "ipa": "/ˈvɪdioʊ/",
   "mean": "ビデオ",
   "file": "video"
  },
  "view": {
   "pic": "🌄",
   "ipa": "/ˈvju/",
   "mean": "けしき",
   "file": "view"
  },
  "village": {
   "pic": "🏘️",
   "ipa": "/ˈvɪlɪdʒ/",
   "mean": "むら",
   "file": "village"
  },
  "violin": {
   "pic": "🎻",
   "ipa": "/ˌvaɪəˈlɪn/",
   "mean": "バイオリン",
   "file": "violin"
  },
  "voice": {
   "pic": "🗣️",
   "ipa": "/ˈvɔɪs/",
   "mean": "こえ",
   "file": "voice"
  },
  "volcano": {
   "pic": "🌋",
   "ipa": "/vɑlˈkeɪnoʊ/",
   "mean": "かざん",
   "file": "volcano"
  },
  "volleyball": {
   "pic": "🏐",
   "ipa": "/ˈvɑliˌbɔl/",
   "mean": "バレーボール",
   "file": "volleyball"
  },
  "waffle": {
   "pic": "🧇",
   "ipa": "/ˈwɑfəl/",
   "mean": "ワッフル",
   "file": "waffle"
  },
  "walk": {
   "pic": "🚶",
   "ipa": "/ˈwɔk/",
   "mean": "あるく",
   "file": "walk"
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
  "weather": {
   "pic": "🌦️",
   "ipa": "/ˈwɛðər/",
   "mean": "てんき",
   "file": "weather"
  },
  "web": {
   "pic": "🕸️",
   "ipa": "/ˈwɛb/",
   "mean": "くものす",
   "file": "web"
  },
  "wedding": {
   "pic": "💒",
   "ipa": "/ˈwɛdɪŋ/",
   "mean": "けっこんしき",
   "file": "wedding"
  },
  "whale": {
   "pic": "🐳",
   "ipa": "/ˈweɪl/",
   "mean": "くじら",
   "file": "whale"
  },
  "wheelchair": {
   "pic": "♿",
   "ipa": "/ˈwilˌtʃɛr/",
   "mean": "くるまいす",
   "file": "wheelchair"
  },
  "white": {
   "pic": "⬜",
   "ipa": "/ˈwaɪt/",
   "mean": "しろ",
   "file": "white"
  },
  "wind": {
   "pic": "🌬️",
   "ipa": "/ˈwɪnd/",
   "mean": "かぜ",
   "file": "wind"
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
  "wink": {
   "pic": "😉",
   "ipa": "/ˈwɪŋk/",
   "mean": "ウインク",
   "file": "wink"
  },
  "winter": {
   "pic": "☃️",
   "ipa": "/ˈwɪntər/",
   "mean": "ふゆ",
   "file": "winter"
  },
  "witch": {
   "pic": "🧙‍♀️",
   "ipa": "/ˈwɪtʃ/",
   "mean": "まじょ",
   "file": "witch"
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
  "woof": {
   "pic": "🐕",
   "ipa": "/ˈwʊf/",
   "mean": "わんわん",
   "file": "woof"
  },
  "worm": {
   "pic": "🪱",
   "ipa": "/ˈwɜrm/",
   "mean": "みみず",
   "file": "worm"
  },
  "wow": {
   "pic": "😮",
   "ipa": "/ˈwaʊ/",
   "mean": "わあ！",
   "file": "wow"
  },
  "x-ray": {
   "pic": "🩻",
   "ipa": "/ˈɛksreɪ/",
   "mean": "レントゲン",
   "file": "x-ray"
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
  "yes": {
   "pic": "✅",
   "ipa": "/ˈjɛs/",
   "mean": "はい",
   "file": "yes"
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
  "you": {
   "pic": "🫵",
   "ipa": "/ˈju/",
   "mean": "あなた",
   "file": "you"
  },
  "yummy": {
   "pic": "😋",
   "ipa": "/ˈjʌmi/",
   "mean": "おいしい",
   "file": "yummy"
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
   "src": "sun",
   "sets": [
    {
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
     ]
    },
    {
     "intro": [
      "suitcase",
      "sister",
      "seven",
      "salt",
      "salad"
     ],
     "yes": [
      "swan",
      "sunflower",
      "snail",
      "squirrel"
     ],
     "no": [
      "pig",
      "ink",
      "jack"
     ]
    },
    {
     "intro": [
      "sushi",
      "Santa",
      "sandwich",
      "seat",
      "saw"
     ],
     "yes": [
      "sunglasses",
      "sled",
      "spaghetti",
      "cereal"
     ],
     "no": [
      "butter",
      "cherry",
      "duck"
     ]
    },
    {
     "intro": [
      "saxophone",
      "sand",
      "spade",
      "sandwich",
      "seal"
     ],
     "yes": [
      "snow",
      "scarf",
      "storm",
      "skunk"
     ],
     "no": [
      "hook",
      "zombie",
      "fan"
     ]
    },
    {
     "intro": [
      "Santa",
      "saw",
      "seat",
      "seven",
      "sock"
     ],
     "yes": [
      "city",
      "star",
      "snowman",
      "circus"
     ],
     "no": [
      "yo-yo",
      "window",
      "duck"
     ]
    }
   ]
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
   "src": "cat",
   "sets": [
    {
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
     ]
    },
    {
     "intro": [
      "bag",
      "rat",
      "basket",
      "hamster",
      "van"
     ],
     "yes": [
      "avocado",
      "ambulance",
      "alphabet"
     ],
     "no": [
      "pen",
      "coin",
      "yo-yo"
     ]
    },
    {
     "intro": [
      "fan",
      "can",
      "cactus",
      "hand",
      "crab"
     ],
     "yes": [
      "abacus",
      "add",
      "angry"
     ],
     "no": [
      "sheep",
      "bike",
      "rain"
     ]
    },
    {
     "intro": [
      "backpack",
      "sand",
      "bat",
      "camel",
      "acrobat"
     ],
     "yes": [
      "anchor",
      "apple",
      "add"
     ],
     "no": [
      "tie",
      "unicorn",
      "rock"
     ]
    },
    {
     "intro": [
      "map",
      "racket",
      "tap",
      "cap",
      "nap"
     ],
     "yes": [
      "axe",
      "angry",
      "astronaut"
     ],
     "no": [
      "zombie",
      "couch",
      "ship"
     ]
    }
   ]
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
   "src": "ten",
   "sets": [
    {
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
     ]
    },
    {
     "intro": [
      "teacher",
      "toolbox",
      "tea",
      "tap",
      "ticket"
     ],
     "yes": [
      "tennis",
      "toilet",
      "turkey"
     ],
     "no": [
      "frog",
      "sheep",
      "popcorn"
     ]
    },
    {
     "intro": [
      "telephone",
      "toothbrush",
      "tulip",
      "television",
      "taco"
     ],
     "yes": [
      "two",
      "tongue",
      "toast"
     ],
     "no": [
      "jack",
      "ring",
      "bed"
     ]
    },
    {
     "intro": [
      "teddy bear",
      "tire",
      "tie",
      "teapot",
      "telephone"
     ],
     "yes": [
      "toolbox",
      "tulip",
      "toothbrush"
     ],
     "no": [
      "pear",
      "wing",
      "whale"
     ]
    },
    {
     "intro": [
      "tire",
      "tooth",
      "turtle",
      "turkey",
      "tennis"
     ],
     "yes": [
      "toilet",
      "tap",
      "teddy bear"
     ],
     "no": [
      "shark",
      "wolf",
      "violin"
     ]
    }
   ]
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
   "src": "pig",
   "sets": [
    {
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
     ]
    },
    {
     "intro": [
      "bricks",
      "lips",
      "ring",
      "igloo",
      "chick"
     ],
     "yes": [
      "index finger",
      "inch",
      "iguana"
     ],
     "no": [
      "jack",
      "cheese",
      "thumb"
     ]
    },
    {
     "intro": [
      "kid",
      "milk",
      "wing",
      "kitten",
      "fish"
     ],
     "yes": [
      "inch",
      "ill",
      "index finger"
     ],
     "no": [
      "juice",
      "ball",
      "cheese"
     ]
    },
    {
     "intro": [
      "mitten",
      "zip",
      "pin",
      "gift",
      "swim"
     ],
     "yes": [
      "igloo",
      "insect",
      "index finger"
     ],
     "no": [
      "food",
      "zombie",
      "butter"
     ]
    },
    {
     "intro": [
      "king",
      "dish",
      "ribbon",
      "bridge",
      "ship"
     ],
     "yes": [
      "ink",
      "ill",
      "inch"
     ],
     "no": [
      "zombie",
      "goat",
      "watch"
     ]
    }
   ]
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
   "src": "pen",
   "sets": [
    {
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
     ]
    },
    {
     "intro": [
      "purse",
      "parachute",
      "piano",
      "pencil",
      "peach"
     ],
     "yes": [
      "prince",
      "planet",
      "pin"
     ],
     "no": [
      "rescue",
      "leaf",
      "six"
     ]
    },
    {
     "intro": [
      "paint",
      "point",
      "pineapple",
      "poodle",
      "parrot"
     ],
     "yes": [
      "pepper",
      "police",
      "pancake"
     ],
     "no": [
      "tiger",
      "elevator",
      "couch"
     ]
    },
    {
     "intro": [
      "ping-pong",
      "penguin",
      "pumpkin",
      "potato",
      "pen"
     ],
     "yes": [
      "princess",
      "pretzel",
      "parachute"
     ],
     "no": [
      "alligator",
      "star",
      "moon"
     ]
    },
    {
     "intro": [
      "pancake",
      "peach",
      "panda",
      "popcorn",
      "pumpkin"
     ],
     "yes": [
      "penguin",
      "pineapple",
      "pear"
     ],
     "no": [
      "whale",
      "chick",
      "yacht"
     ]
    }
   ]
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
   "src": "net",
   "sets": [
    {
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
     ]
    },
    {
     "intro": [
      "nesting doll",
      "ninja",
      "night",
      "nap",
      "name tag"
     ],
     "yes": [
      "notepad",
      "numbers",
      "nail"
     ],
     "no": [
      "watch",
      "king",
      "cat"
     ]
    },
    {
     "intro": [
      "newspaper",
      "needle",
      "notepad",
      "net",
      "night"
     ],
     "yes": [
      "nine",
      "notebook",
      "nut"
     ],
     "no": [
      "food",
      "tree",
      "bed"
     ]
    },
    {
     "intro": [
      "nap",
      "numbers",
      "name tag",
      "ninja",
      "newspaper"
     ],
     "yes": [
      "nesting doll",
      "nail",
      "needle"
     ],
     "no": [
      "wing",
      "up",
      "road"
     ]
    },
    {
     "intro": [
      "nest",
      "nurse",
      "noodles",
      "nose",
      "nail"
     ],
     "yes": [
      "needle",
      "numbers",
      "nesting doll"
     ],
     "no": [
      "foot",
      "pear",
      "pizza"
     ]
    }
   ]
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
   "src": "kite",
   "sets": [
    {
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
     ]
    },
    {
     "intro": [
      "sock",
      "castle",
      "cucumber",
      "camera",
      "kiwi"
     ],
     "yes": [
      "crayon",
      "cloud",
      "koala",
      "candy"
     ],
     "no": [
      "feather",
      "hammer",
      "bed"
     ]
    },
    {
     "intro": [
      "kimono",
      "kitten",
      "cart",
      "duck",
      "cook"
     ],
     "yes": [
      "coin",
      "car",
      "cabbage",
      "kid"
     ],
     "no": [
      "yarn",
      "horse",
      "sister"
     ]
    },
    {
     "intro": [
      "couch",
      "camel",
      "backpack",
      "cactus",
      "rock"
     ],
     "yes": [
      "carrot",
      "clown",
      "cookie",
      "computer"
     ],
     "no": [
      "web",
      "bed",
      "house"
     ]
    },
    {
     "intro": [
      "curry",
      "coconut",
      "can",
      "cupcake",
      "chick"
     ],
     "yes": [
      "candle",
      "cute",
      "clothes",
      "clock"
     ],
     "no": [
      "bath",
      "sing",
      "panda"
     ]
    }
   ]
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
   "src": "bed",
   "sets": [
    {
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
     ]
    },
    {
     "intro": [
      "envelope",
      "bell",
      "helmet",
      "leg",
      "eggplant"
     ],
     "yes": [
      "exercise",
      "x-ray",
      "elbow"
     ],
     "no": [
      "dog",
      "sheep",
      "vase"
     ]
    },
    {
     "intro": [
      "medal",
      "vest",
      "melon",
      "cherry",
      "red"
     ],
     "yes": [
      "elf",
      "x-ray",
      "envelope"
     ],
     "no": [
      "bus",
      "horse",
      "thunder"
     ]
    },
    {
     "intro": [
      "seven",
      "web",
      "tent",
      "tennis",
      "net"
     ],
     "yes": [
      "elbow",
      "exercise",
      "elevator"
     ],
     "no": [
      "cup",
      "ox",
      "house"
     ]
    },
    {
     "intro": [
      "hen",
      "pepper",
      "yellow",
      "penguin",
      "dress"
     ],
     "yes": [
      "eggplant",
      "elbow",
      "x-ray"
     ],
     "no": [
      "fish",
      "yo-yo",
      "house"
     ]
    }
   ]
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
   "src": "hat",
   "sets": [
    {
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
     ]
    },
    {
     "intro": [
      "helmet",
      "hospital",
      "honey",
      "hi",
      "hammer"
     ],
     "yes": [
      "hole",
      "happy",
      "hedgehog"
     ],
     "no": [
      "frog",
      "lemon",
      "mouth"
     ]
    },
    {
     "intro": [
      "hotel",
      "hot",
      "hook",
      "hippo",
      "hair"
     ],
     "yes": [
      "hug",
      "hockey",
      "hundred"
     ],
     "no": [
      "cheese",
      "soap",
      "chair"
     ]
    },
    {
     "intro": [
      "hamster",
      "hot dog",
      "hedgehog",
      "helmet",
      "hand"
     ],
     "yes": [
      "hen",
      "heart",
      "house"
     ],
     "no": [
      "toilet",
      "dog",
      "mouse"
     ]
    },
    {
     "intro": [
      "hat",
      "hockey",
      "hot",
      "hot dog",
      "hundred"
     ],
     "yes": [
      "hug",
      "hotel",
      "helicopter"
     ],
     "no": [
      "octopus",
      "queen",
      "cheese"
     ]
    }
   ]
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
   "src": "rock",
   "sets": [
    {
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
     ]
    },
    {
     "intro": [
      "raccoon",
      "race car",
      "road",
      "rainbow",
      "radio"
     ],
     "yes": [
      "ribbon",
      "roller skate",
      "rugby"
     ],
     "no": [
      "watch",
      "box",
      "toilet"
     ]
    },
    {
     "intro": [
      "racket",
      "ram",
      "rope",
      "run",
      "rat"
     ],
     "yes": [
      "rhino",
      "rice ball",
      "rescue"
     ],
     "no": [
      "mouse",
      "soap",
      "fish"
     ]
    },
    {
     "intro": [
      "red",
      "rocket",
      "rat",
      "rainbow",
      "rose"
     ],
     "yes": [
      "rabbit",
      "ribbon",
      "rescue"
     ],
     "no": [
      "squid",
      "ant",
      "lion"
     ]
    },
    {
     "intro": [
      "radio",
      "road",
      "raccoon",
      "ram",
      "ring"
     ],
     "yes": [
      "roller skate",
      "rock",
      "rope"
     ],
     "no": [
      "insect",
      "fox",
      "fan"
     ]
    }
   ]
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
   "src": "moon",
   "sets": [
    {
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
     ]
    },
    {
     "intro": [
      "magic",
      "microscope",
      "motorcycle",
      "melon",
      "mermaid"
     ],
     "yes": [
      "mail",
      "mirror",
      "mitten"
     ],
     "no": [
      "box",
      "fork",
      "axe"
     ]
    },
    {
     "intro": [
      "magnet",
      "mosquito",
      "medicine",
      "maple",
      "medal"
     ],
     "yes": [
      "mother",
      "mouth",
      "mountain"
     ],
     "no": [
      "kite",
      "soap",
      "web"
     ]
    },
    {
     "intro": [
      "music",
      "money",
      "mammoth",
      "magnet",
      "moon"
     ],
     "yes": [
      "mountain",
      "mail",
      "mermaid"
     ],
     "no": [
      "leg",
      "butter",
      "fries"
     ]
    },
    {
     "intro": [
      "medal",
      "mother",
      "monkey",
      "mitten",
      "magic"
     ],
     "yes": [
      "mouse",
      "music",
      "milk"
     ],
     "no": [
      "bath",
      "iguana",
      "boot"
     ]
    }
   ]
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
   "src": "dog",
   "sets": [
    {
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
     ]
    },
    {
     "intro": [
      "dollar",
      "dessert",
      "daisy",
      "dance",
      "diving"
     ],
     "yes": [
      "dumpling",
      "dart",
      "doctor",
      "dish"
     ],
     "no": [
      "jet",
      "soap",
      "seal"
     ]
    },
    {
     "intro": [
      "detective",
      "dove",
      "doll",
      "doctor",
      "diamond"
     ],
     "yes": [
      "dance",
      "dessert",
      "dish",
      "diving"
     ],
     "no": [
      "nail",
      "apple",
      "yellow"
     ]
    },
    {
     "intro": [
      "dice",
      "detective",
      "dog",
      "deer",
      "dove"
     ],
     "yes": [
      "doll",
      "duck",
      "doughnut",
      "dollar"
     ],
     "no": [
      "mouth",
      "jellyfish",
      "cup"
     ]
    },
    {
     "intro": [
      "dart",
      "door",
      "dolphin",
      "dumpling",
      "daisy"
     ],
     "yes": [
      "dinosaur",
      "dog",
      "diamond",
      "dessert"
     ],
     "no": [
      "butter",
      "vase",
      "iguana"
     ]
    }
   ]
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
   "src": "goat",
   "sets": [
    {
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
     ]
    },
    {
     "intro": [
      "gold",
      "garbage",
      "golf",
      "galaxy",
      "globe"
     ],
     "yes": [
      "green",
      "gear",
      "graph"
     ],
     "no": [
      "paint",
      "rescue",
      "squid"
     ]
    },
    {
     "intro": [
      "gas",
      "grin",
      "garlic",
      "goggles",
      "gondola"
     ],
     "yes": [
      "grandpa",
      "globe",
      "game"
     ],
     "no": [
      "jet",
      "hook",
      "web"
     ]
    },
    {
     "intro": [
      "gorilla",
      "glasses",
      "galaxy",
      "goggles",
      "gas"
     ],
     "yes": [
      "gondola",
      "goat",
      "gear"
     ],
     "no": [
      "up",
      "milk",
      "ox"
     ]
    },
    {
     "intro": [
      "ghost",
      "golf",
      "gold",
      "graph",
      "grapes"
     ],
     "yes": [
      "green",
      "garlic",
      "garbage"
     ],
     "no": [
      "cup",
      "soap",
      "vase"
     ]
    }
   ]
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
   "src": "box",
   "sets": [
    {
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
     ]
    },
    {
     "intro": [
      "rocket",
      "bottle",
      "golf",
      "goggles",
      "dolphin"
     ],
     "yes": [
      "ostrich",
      "olive",
      "ox"
     ],
     "no": [
      "road",
      "violin",
      "sheep"
     ]
    },
    {
     "intro": [
      "hospital",
      "pot",
      "rock",
      "chopsticks",
      "lobster"
     ],
     "yes": [
      "olive",
      "ostrich",
      "otter"
     ],
     "no": [
      "cup",
      "point",
      "yellow"
     ]
    },
    {
     "intro": [
      "shop",
      "stop",
      "clock",
      "doll",
      "lollipop"
     ],
     "yes": [
      "octopus",
      "olive",
      "ostrich"
     ],
     "no": [
      "sister",
      "wood",
      "three"
     ]
    },
    {
     "intro": [
      "lock",
      "fox",
      "hot",
      "gondola",
      "doll"
     ],
     "yes": [
      "ox",
      "ostrich",
      "olive"
     ],
     "no": [
      "gorilla",
      "cat",
      "fries"
     ]
    }
   ]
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
   "src": "cup",
   "sets": [
    {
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
     ]
    },
    {
     "intro": [
      "duck",
      "butter",
      "cupcake",
      "plug",
      "mushroom"
     ],
     "yes": [
      "onion",
      "unlock",
      "upside-down"
     ],
     "no": [
      "pig",
      "oil",
      "ball"
     ]
    },
    {
     "intro": [
      "skunk",
      "hug",
      "bubble",
      "sunflower",
      "sun"
     ],
     "yes": [
      "unlock",
      "onion",
      "underwear"
     ],
     "no": [
      "queen",
      "grapes",
      "whale"
     ]
    },
    {
     "intro": [
      "thunder",
      "truck",
      "thumb",
      "lung",
      "bug"
     ],
     "yes": [
      "upside-down",
      "unhappy",
      "underwear"
     ],
     "no": [
      "shark",
      "elevator",
      "nine"
     ]
    },
    {
     "intro": [
      "nut",
      "drum",
      "sun",
      "bus",
      "thunder"
     ],
     "yes": [
      "upside-down",
      "umbrella",
      "unhappy"
     ],
     "no": [
      "cat",
      "otter",
      "ring"
     ]
    }
   ]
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
   "src": "leg",
   "sets": [
    {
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
     ]
    },
    {
     "intro": [
      "lipstick",
      "light",
      "lung",
      "lantern",
      "lips"
     ],
     "yes": [
      "letter",
      "laugh",
      "label"
     ],
     "no": [
      "ten",
      "ox",
      "map"
     ]
    },
    {
     "intro": [
      "lotus",
      "lobster",
      "lock",
      "llama",
      "lightning"
     ],
     "yes": [
      "leg",
      "lollipop",
      "log"
     ],
     "no": [
      "mouth",
      "coat",
      "cup"
     ]
    },
    {
     "intro": [
      "ladybug",
      "lemon",
      "lantern",
      "lion",
      "lobster"
     ],
     "yes": [
      "lung",
      "letter",
      "leaf"
     ],
     "no": [
      "boat",
      "point",
      "pear"
     ]
    },
    {
     "intro": [
      "lock",
      "lightning",
      "lotus",
      "laugh",
      "light"
     ],
     "yes": [
      "lipstick",
      "ladder",
      "lips"
     ],
     "no": [
      "key",
      "unhappy",
      "fan"
     ]
    }
   ]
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
   "src": "fan",
   "sets": [
    {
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
     ]
    },
    {
     "intro": [
      "food",
      "fairy",
      "flamingo",
      "fishing",
      "family"
     ],
     "yes": [
      "fog",
      "four",
      "ferris wheel"
     ],
     "no": [
      "squid",
      "alligator",
      "hat"
     ]
    },
    {
     "intro": [
      "fire truck",
      "fireworks",
      "feet",
      "foot",
      "flower"
     ],
     "yes": [
      "fries",
      "five",
      "flag"
     ],
     "no": [
      "mouse",
      "rose",
      "ten"
     ]
    },
    {
     "intro": [
      "father",
      "fountain",
      "fries",
      "flower",
      "frog"
     ],
     "yes": [
      "feather",
      "five",
      "fan"
     ],
     "no": [
      "lollipop",
      "zebra",
      "rescue"
     ]
    },
    {
     "intro": [
      "flamingo",
      "foot",
      "family",
      "fish",
      "father"
     ],
     "yes": [
      "fishing",
      "fireworks",
      "feet"
     ],
     "no": [
      "brother",
      "pizza",
      "book"
     ]
    }
   ]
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
   "src": "bed",
   "sets": [
    {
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
     ]
    },
    {
     "intro": [
      "barbecue",
      "book",
      "bell",
      "bat",
      "bang"
     ],
     "yes": [
      "backpack",
      "bath",
      "baby"
     ],
     "no": [
      "sing",
      "cup",
      "ink"
     ]
    },
    {
     "intro": [
      "bull",
      "bowling",
      "boy",
      "beaver",
      "bandage"
     ],
     "yes": [
      "baseball",
      "bean",
      "bone"
     ],
     "no": [
      "duck",
      "kite",
      "jar"
     ]
    },
    {
     "intro": [
      "bike",
      "blue",
      "basket",
      "broom",
      "boot"
     ],
     "yes": [
      "butter",
      "bacon",
      "balloon"
     ],
     "no": [
      "cheese",
      "paint",
      "zero"
     ]
    },
    {
     "intro": [
      "butterfly",
      "brain",
      "basketball",
      "box",
      "bug"
     ],
     "yes": [
      "bird",
      "brother",
      "barbecue"
     ],
     "no": [
      "train",
      "moon",
      "map"
     ]
    }
   ]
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
   "src": "day",
   "sets": [
    {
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
     ]
    },
    {
     "intro": [
      "brain",
      "email",
      "railroad",
      "daisy",
      "mermaid"
     ],
     "yes": [
      "eight",
      "acorn",
      "vase"
     ],
     "no": [
      "cup",
      "chick",
      "bed"
     ]
    },
    {
     "intro": [
      "paintbrush",
      "afraid",
      "rainy",
      "pail",
      "raindrop"
     ],
     "yes": [
      "potato",
      "baseball",
      "snake"
     ],
     "no": [
      "bus",
      "dog",
      "sheep"
     ]
    },
    {
     "intro": [
      "painter",
      "rainbow",
      "paintbrush",
      "nail",
      "email"
     ],
     "yes": [
      "skate",
      "bacon",
      "baby"
     ],
     "no": [
      "web",
      "yacht",
      "lollipop"
     ]
    },
    {
     "intro": [
      "railroad",
      "pail",
      "rainy",
      "snail",
      "train"
     ],
     "yes": [
      "label",
      "grapes",
      "volcano"
     ],
     "no": [
      "yacht",
      "jet",
      "rabbit"
     ]
    }
   ]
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
   "src": "jet",
   "sets": [
    {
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
     ]
    },
    {
     "intro": [
      "juggle",
      "jewel",
      "judo",
      "jeans",
      "jigsaw"
     ],
     "yes": [
      "genie",
      "Japan",
      "joystick",
      "giraffe"
     ],
     "no": [
      "ladder",
      "moon",
      "nest"
     ]
    },
    {
     "intro": [
      "jigsaw",
      "joystick",
      "jacket",
      "joker",
      "Japan"
     ],
     "yes": [
      "germ",
      "giraffe",
      "judo",
      "juggle"
     ],
     "no": [
      "door",
      "rescue",
      "mouth"
     ]
    },
    {
     "intro": [
      "jewel",
      "juice",
      "jar",
      "jellyfish",
      "jeans"
     ],
     "yes": [
      "genie",
      "germ",
      "joystick",
      "jigsaw"
     ],
     "no": [
      "house",
      "hen",
      "door"
     ]
    },
    {
     "intro": [
      "jewel",
      "Japan",
      "joker",
      "jacket",
      "juice"
     ],
     "yes": [
      "germ",
      "jet",
      "judo",
      "juggle"
     ],
     "no": [
      "dolphin",
      "umbrella",
      "ship"
     ]
    }
   ]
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
   "src": "go",
   "sets": [
    {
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
     ]
    },
    {
     "intro": [
      "speedboat",
      "cocoa",
      "motorboat",
      "railroad",
      "road"
     ],
     "yes": [
      "tornado",
      "rose",
      "nose"
     ],
     "no": [
      "pear",
      "sun",
      "pizza"
     ]
    },
    {
     "intro": [
      "cocoa",
      "railroad",
      "motorboat",
      "boat",
      "goat"
     ],
     "yes": [
      "bone",
      "elbow",
      "bowling"
     ],
     "no": [
      "king",
      "jack",
      "unicorn"
     ]
    },
    {
     "intro": [
      "toast",
      "coat",
      "speedboat",
      "soap",
      "motorboat"
     ],
     "yes": [
      "lotus",
      "rope",
      "volcano"
     ],
     "no": [
      "hand",
      "bus",
      "fox"
     ]
    },
    {
     "intro": [
      "speedboat",
      "toast",
      "road",
      "cocoa",
      "soap"
     ],
     "yes": [
      "mango",
      "piano",
      "envelope"
     ],
     "no": [
      "kite",
      "pen",
      "gorilla"
     ]
    }
   ]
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
   "src": "pie",
   "sets": [
    {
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
     ]
    },
    {
     "intro": [
      "fried chicken",
      "fried shrimp",
      "flies",
      "fries",
      "tie"
     ],
     "yes": [
      "island",
      "fire",
      "white",
      "lion"
     ],
     "no": [
      "six",
      "axe",
      "point"
     ]
    },
    {
     "intro": [
      "fried chicken",
      "flies",
      "fried shrimp",
      "pie",
      "fries"
     ],
     "yes": [
      "rice",
      "diamond",
      "violin",
      "light"
     ],
     "no": [
      "sheep",
      "spoon",
      "iguana"
     ]
    },
    {
     "intro": [
      "flies",
      "tie",
      "pie",
      "fried shrimp",
      "fried chicken"
     ],
     "yes": [
      "butterfly",
      "tiger",
      "night",
      "dinosaur"
     ],
     "no": [
      "ring",
      "horse",
      "cloud"
     ]
    },
    {
     "intro": [
      "pie",
      "tie",
      "fried shrimp",
      "fries",
      "flies"
     ],
     "yes": [
      "spider",
      "eye",
      "smile",
      "lightning"
     ],
     "no": [
      "coat",
      "pizza",
      "road"
     ]
    }
   ]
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
   "src": "feet",
   "sets": [
    {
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
     ]
    },
    {
     "intro": [
      "beef",
      "green",
      "cheetah",
      "queen",
      "sweet potato"
     ],
     "yes": [
      "piano",
      "sleep",
      "teacher"
     ],
     "no": [
      "kite",
      "star",
      "book"
     ]
    },
    {
     "intro": [
      "Christmas tree",
      "sneeze",
      "ferris wheel",
      "wheelchair",
      "sheep"
     ],
     "yes": [
      "ski",
      "leaf",
      "seal"
     ],
     "no": [
      "sun",
      "goat",
      "ant"
     ]
    },
    {
     "intro": [
      "sweet potato",
      "bee",
      "tree",
      "wheelchair",
      "sneeze"
     ],
     "yes": [
      "beaver",
      "jeans",
      "sea"
     ],
     "no": [
      "rabbit",
      "six",
      "butter"
     ]
    },
    {
     "intro": [
      "queen",
      "beef",
      "green",
      "three",
      "sleep"
     ],
     "yes": [
      "eagle",
      "pizza",
      "genie"
     ],
     "no": [
      "fan",
      "popcorn",
      "goat"
     ]
    }
   ]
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
   "src": "four",
   "sets": [
    {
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
     ]
    },
    {
     "intro": [
      "unicorn",
      "tornado",
      "forty",
      "acorn",
      "forest"
     ],
     "yes": [
      "dinosaur",
      "fourteen",
      "morning"
     ],
     "no": [
      "tie",
      "foot",
      "jar"
     ]
    },
    {
     "intro": [
      "shorts",
      "unicorn",
      "corn",
      "popcorn",
      "acorn"
     ],
     "yes": [
      "keyboard",
      "boar",
      "skateboard"
     ],
     "no": [
      "octopus",
      "ox",
      "mouse"
     ]
    },
    {
     "intro": [
      "shorts",
      "tornado",
      "fork",
      "storm",
      "forest"
     ],
     "yes": [
      "store",
      "snowboard",
      "orange"
     ],
     "no": [
      "yarn",
      "net",
      "duck"
     ]
    },
    {
     "intro": [
      "horse",
      "morning",
      "forty",
      "corn",
      "shorts"
     ],
     "yes": [
      "boar",
      "store",
      "fourteen"
     ],
     "no": [
      "coin",
      "pen",
      "tent"
     ]
    }
   ]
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
   "src": "zoo",
   "sets": [
    {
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
     ]
    },
    {
     "intro": [
      "zip",
      "zero",
      "zebra"
     ],
     "yes": [
      "zombie",
      "zip",
      "zebra"
     ],
     "no": [
      "ten",
      "fish",
      "dog"
     ]
    },
    {
     "intro": [
      "zip",
      "zero",
      "zebra"
     ],
     "yes": [
      "zombie",
      "zip",
      "zero"
     ],
     "no": [
      "web",
      "train",
      "watch"
     ]
    },
    {
     "intro": [
      "zip",
      "zero",
      "zebra"
     ],
     "yes": [
      "zombie",
      "zip",
      "zero"
     ],
     "no": [
      "bus",
      "chopsticks",
      "boot"
     ]
    },
    {
     "intro": [
      "zebra",
      "zip",
      "zero"
     ],
     "yes": [
      "zombie",
      "zip",
      "zebra"
     ],
     "no": [
      "gift",
      "web",
      "cat"
     ]
    }
   ]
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
   "src": "web",
   "sets": [
    {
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
     ]
    },
    {
     "intro": [
      "wood",
      "wind",
      "walk",
      "witch",
      "waffle"
     ],
     "yes": [
      "wedding",
      "white",
      "wink"
     ],
     "no": [
      "door",
      "mouth",
      "pig"
     ]
    },
    {
     "intro": [
      "whale",
      "web",
      "waffle",
      "witch",
      "wing"
     ],
     "yes": [
      "wolf",
      "white",
      "wind"
     ],
     "no": [
      "alligator",
      "jellyfish",
      "ring"
     ]
    },
    {
     "intro": [
      "wink",
      "walk",
      "watch",
      "worm",
      "watermelon"
     ],
     "yes": [
      "wedding",
      "window",
      "wood"
     ],
     "no": [
      "sing",
      "panda",
      "cute"
     ]
    },
    {
     "intro": [
      "watermelon",
      "watch",
      "walk",
      "web",
      "wolf"
     ],
     "yes": [
      "window",
      "wind",
      "wedding"
     ],
     "no": [
      "box",
      "bed",
      "yellow"
     ]
    }
   ]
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
   "src": "king",
   "sets": [
    {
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
     ]
    },
    {
     "intro": [
      "painting",
      "fishing",
      "shopping",
      "building"
     ],
     "yes": [
      "boomerang",
      "bank",
      "penguin"
     ],
     "no": [
      "insect",
      "tent",
      "jack"
     ]
    },
    {
     "intro": [
      "bang",
      "wedding",
      "song",
      "bowling"
     ],
     "yes": [
      "tongue",
      "thank you",
      "think"
     ],
     "no": [
      "ox",
      "bike",
      "dog"
     ]
    },
    {
     "intro": [
      "lung",
      "skiing",
      "pudding",
      "fishing"
     ],
     "yes": [
      "ink",
      "wink",
      "kangaroo"
     ],
     "no": [
      "lemon",
      "toilet",
      "zombie"
     ]
    },
    {
     "intro": [
      "wing",
      "ping-pong",
      "lung",
      "painting"
     ],
     "yes": [
      "angry",
      "monkey",
      "thank you"
     ],
     "no": [
      "shell",
      "wood",
      "sock"
     ]
    }
   ]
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
   "src": "van",
   "sets": [
    {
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
     ]
    },
    {
     "intro": [
      "valentine",
      "volleyball",
      "video",
      "voice",
      "vanilla"
     ],
     "yes": [
      "village",
      "vampire",
      "vegetables"
     ],
     "no": [
      "apple",
      "fox",
      "bed"
     ]
    },
    {
     "intro": [
      "vanilla",
      "volcano",
      "valentine",
      "volleyball",
      "van"
     ],
     "yes": [
      "vase",
      "village",
      "video"
     ],
     "no": [
      "sun",
      "road",
      "watch"
     ]
    },
    {
     "intro": [
      "vest",
      "voice",
      "valentine",
      "video",
      "volcano"
     ],
     "yes": [
      "vegetables",
      "vanilla",
      "volleyball"
     ],
     "no": [
      "bag",
      "sock",
      "cat"
     ]
    },
    {
     "intro": [
      "violin",
      "voice",
      "village",
      "van",
      "vase"
     ],
     "yes": [
      "vest",
      "vampire",
      "volleyball"
     ],
     "no": [
      "apple",
      "brother",
      "sing"
     ]
    }
   ]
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
   "src": "book",
   "sets": [
    {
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
     ]
    },
    {
     "intro": [
      "bookmark",
      "look",
      "woof",
      "notebook",
      "football"
     ],
     "yes": [
      "bull",
      "pudding",
      "cook"
     ],
     "no": [
      "boot",
      "cup",
      "squid"
     ]
    },
    {
     "intro": [
      "look",
      "wood",
      "cookie",
      "woof",
      "foot"
     ],
     "yes": [
      "pudding",
      "notebook",
      "book"
     ],
     "no": [
      "yo-yo",
      "train",
      "tiger"
     ]
    },
    {
     "intro": [
      "football",
      "bookmark",
      "cookie",
      "look",
      "wood"
     ],
     "yes": [
      "bull",
      "wolf",
      "notebook"
     ],
     "no": [
      "octopus",
      "chick",
      "fish"
     ]
    },
    {
     "intro": [
      "football",
      "book",
      "woof",
      "cook",
      "foot"
     ],
     "yes": [
      "hook",
      "pudding",
      "bookmark"
     ],
     "no": [
      "moon",
      "iguana",
      "cheese"
     ]
    }
   ]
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
   "src": "boot",
   "sets": [
    {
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
     ]
    },
    {
     "intro": [
      "noodles",
      "raccoon",
      "cool",
      "bamboo"
     ],
     "yes": [
      "shoe",
      "tulip",
      "suitcase"
     ],
     "no": [
      "sheep",
      "chopsticks",
      "nose"
     ]
    },
    {
     "intro": [
      "boomerang",
      "moo",
      "poodle",
      "toothbrush"
     ],
     "yes": [
      "two",
      "canoe",
      "loop"
     ],
     "no": [
      "iguana",
      "lion",
      "ten"
     ]
    },
    {
     "intro": [
      "igloo",
      "tool",
      "toolbox",
      "balloon"
     ],
     "yes": [
      "kangaroo",
      "blue",
      "parachute"
     ],
     "no": [
      "gorilla",
      "fox",
      "yacht"
     ]
    },
    {
     "intro": [
      "scooter",
      "raccoon",
      "noodles",
      "toolbox"
     ],
     "yes": [
      "juice",
      "shampoo",
      "school"
     ],
     "no": [
      "hat",
      "frog",
      "whale"
     ]
    }
   ]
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
   "src": "yarn",
   "sets": [
    {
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
     ]
    },
    {
     "intro": [
      "yes",
      "yummy",
      "you",
      "yoga"
     ],
     "yes": [
      "unicorn",
      "yen",
      "yawn"
     ],
     "no": [
      "ring",
      "jar",
      "chopsticks"
     ]
    },
    {
     "intro": [
      "you",
      "yellow",
      "yummy",
      "yarn"
     ],
     "yes": [
      "yo-yo",
      "unicorn",
      "yacht"
     ],
     "no": [
      "oil",
      "ox",
      "shoe"
     ]
    },
    {
     "intro": [
      "yes",
      "you",
      "yo-yo",
      "yarn"
     ],
     "yes": [
      "yawn",
      "yummy",
      "yen"
     ],
     "no": [
      "juice",
      "bee",
      "kite"
     ]
    },
    {
     "intro": [
      "yes",
      "yacht",
      "yellow",
      "yoga"
     ],
     "yes": [
      "unicorn",
      "yo-yo",
      "you"
     ],
     "no": [
      "dog",
      "wolf",
      "snake"
     ]
    }
   ]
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
   "src": "box",
   "sets": [
    {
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
     ]
    },
    {
     "intro": [
      "toolbox",
      "exercise",
      "x-ray",
      "excited",
      "mailbox"
     ],
     "yes": [
      "tuxedo",
      "axe",
      "ox"
     ],
     "no": [
      "book",
      "barbecue",
      "feather"
     ]
    },
    {
     "intro": [
      "saxophone",
      "x-ray",
      "tuxedo",
      "taxi",
      "excited"
     ],
     "yes": [
      "six",
      "mailbox",
      "exercise"
     ],
     "no": [
      "rabbit",
      "fork",
      "sock"
     ]
    },
    {
     "intro": [
      "toolbox",
      "box",
      "x-ray",
      "tuxedo",
      "mailbox"
     ],
     "yes": [
      "exercise",
      "ox",
      "fox"
     ],
     "no": [
      "popcorn",
      "cup",
      "hand"
     ]
    },
    {
     "intro": [
      "box",
      "toolbox",
      "six",
      "axe",
      "taxi"
     ],
     "yes": [
      "excited",
      "saxophone",
      "x-ray"
     ],
     "no": [
      "yo-yo",
      "guitar",
      "bath"
     ]
    }
   ]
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
   "src": "chick",
   "sets": [
    {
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
     ]
    },
    {
     "intro": [
      "chips",
      "cheer",
      "chess",
      "chat",
      "choo-choo"
     ],
     "yes": [
      "chain",
      "chili",
      "cheese"
     ],
     "no": [
      "lollipop",
      "juice",
      "turtle"
     ]
    },
    {
     "intro": [
      "choo-choo",
      "chain",
      "chess",
      "chili",
      "cherry"
     ],
     "yes": [
      "cheer",
      "chat",
      "chicken"
     ],
     "no": [
      "shark",
      "frog",
      "jar"
     ]
    },
    {
     "intro": [
      "chopsticks",
      "chick",
      "chocolate",
      "chair",
      "church"
     ],
     "yes": [
      "chips",
      "chess",
      "cherry"
     ],
     "no": [
      "zero",
      "nest",
      "zebra"
     ]
    },
    {
     "intro": [
      "chicken",
      "cheer",
      "chick",
      "chocolate",
      "chair"
     ],
     "yes": [
      "chopsticks",
      "chili",
      "cheese"
     ],
     "no": [
      "ten",
      "ant",
      "tree"
     ]
    }
   ]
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
   "src": "ship",
   "sets": [
    {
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
     ]
    },
    {
     "intro": [
      "paintbrush",
      "shopping",
      "shower",
      "shampoo",
      "shamrock"
     ],
     "yes": [
      "fishing",
      "shrimp",
      "splash"
     ],
     "no": [
      "cute",
      "jack",
      "mouse"
     ]
    },
    {
     "intro": [
      "mushroom",
      "shorts",
      "sushi",
      "dish",
      "shell"
     ],
     "yes": [
      "parachute",
      "station",
      "fish"
     ],
     "no": [
      "fox",
      "bed",
      "coat"
     ]
    },
    {
     "intro": [
      "dish",
      "shopping",
      "shoe",
      "mushroom",
      "shower"
     ],
     "yes": [
      "shamrock",
      "shorts",
      "shirt"
     ],
     "no": [
      "watch",
      "web",
      "coat"
     ]
    },
    {
     "intro": [
      "sushi",
      "ship",
      "shark",
      "fishing",
      "paintbrush"
     ],
     "yes": [
      "toothbrush",
      "sheep",
      "splash"
     ],
     "no": [
      "fire",
      "horse",
      "mouse"
     ]
    }
   ]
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
   "src": "other",
   "sets": [
    {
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
     ]
    },
    {
     "intro": [
      "that",
      "weather",
      "this"
     ],
     "yes": [
      "father",
      "mother",
      "grandmother"
     ],
     "no": [
      "snake",
      "hen",
      "shoe"
     ]
    },
    {
     "intro": [
      "weather",
      "feather",
      "that"
     ],
     "yes": [
      "this",
      "mother",
      "grandmother"
     ],
     "no": [
      "fan",
      "zombie",
      "sheep"
     ]
    },
    {
     "intro": [
      "weather",
      "father",
      "feather"
     ],
     "yes": [
      "this",
      "that",
      "brother"
     ],
     "no": [
      "fork",
      "bath",
      "barbecue"
     ]
    },
    {
     "intro": [
      "weather",
      "feather",
      "father"
     ],
     "yes": [
      "grandmother",
      "that",
      "this"
     ],
     "no": [
      "seal",
      "vase",
      "yo-yo"
     ]
    }
   ]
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
   "src": "bath",
   "sets": [
    {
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
     ]
    },
    {
     "intro": [
      "thank you",
      "birthday",
      "theater",
      "think"
     ],
     "yes": [
      "thermometer",
      "north",
      "toothbrush"
     ],
     "no": [
      "question",
      "chick",
      "yo-yo"
     ]
    },
    {
     "intro": [
      "three",
      "thank you",
      "toothbrush",
      "thunder"
     ],
     "yes": [
      "think",
      "bath",
      "birthday"
     ],
     "no": [
      "seal",
      "sock",
      "tent"
     ]
    },
    {
     "intro": [
      "thread",
      "theater",
      "tooth",
      "north"
     ],
     "yes": [
      "thermometer",
      "mouth",
      "thumb"
     ],
     "no": [
      "popcorn",
      "star",
      "umbrella"
     ]
    },
    {
     "intro": [
      "birthday",
      "bath",
      "theater",
      "think"
     ],
     "yes": [
      "thread",
      "tooth",
      "three"
     ],
     "no": [
      "squid",
      "road",
      "ship"
     ]
    }
   ]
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
   "src": "queen",
   "sets": [
    {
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
     ]
    },
    {
     "intro": [
      "quiet",
      "aquarium",
      "equal"
     ],
     "yes": [
      "squiggle",
      "quiz",
      "squirrel"
     ],
     "no": [
      "leaf",
      "feet",
      "panda"
     ]
    },
    {
     "intro": [
      "aquarium",
      "equal",
      "question"
     ],
     "yes": [
      "quiet",
      "quiz",
      "squiggle"
     ],
     "no": [
      "sister",
      "oil",
      "chick"
     ]
    },
    {
     "intro": [
      "aquarium",
      "quiet",
      "squirrel"
     ],
     "yes": [
      "quiz",
      "squiggle",
      "equal"
     ],
     "no": [
      "fish",
      "yo-yo",
      "chopsticks"
     ]
    },
    {
     "intro": [
      "queen",
      "question",
      "squid"
     ],
     "yes": [
      "aquarium",
      "squirrel",
      "quiz"
     ],
     "no": [
      "lollipop",
      "sock",
      "tent"
     ]
    }
   ]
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
   "src": "cow",
   "sets": [
    {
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
     ]
    },
    {
     "intro": [
      "loud",
      "hourglass",
      "fountain",
      "mousetrap",
      "pouch"
     ],
     "yes": [
      "cloudy",
      "crown",
      "wow",
      "frown"
     ],
     "no": [
      "cherry",
      "elephant",
      "door"
     ]
    },
    {
     "intro": [
      "mountain",
      "ouch",
      "sprout",
      "mousetrap",
      "mouth"
     ],
     "yes": [
      "cowboy",
      "down",
      "shower",
      "tower"
     ],
     "no": [
      "rain",
      "ten",
      "seal"
     ]
    },
    {
     "intro": [
      "sprout",
      "pouch",
      "couch",
      "mountain",
      "mouse"
     ],
     "yes": [
      "brown",
      "flower",
      "clown",
      "shower"
     ],
     "no": [
      "umbrella",
      "jellyfish",
      "bee"
     ]
    },
    {
     "intro": [
      "cloud",
      "cloudy",
      "house",
      "hourglass",
      "loud"
     ],
     "yes": [
      "down",
      "cowboy",
      "crown",
      "wow"
     ],
     "no": [
      "ship",
      "bear",
      "unicorn"
     ]
    }
   ]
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
   "src": "boy",
   "sets": [
    {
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
     ]
    },
    {
     "intro": [
      "voice",
      "toilet paper",
      "oink",
      "noise"
     ],
     "yes": [
      "joystick",
      "oyster",
      "annoyed"
     ],
     "no": [
      "sock",
      "dinosaur",
      "pizza"
     ]
    },
    {
     "intro": [
      "point",
      "oil",
      "oink",
      "noise"
     ],
     "yes": [
      "cowboy",
      "voice",
      "annoyed"
     ],
     "no": [
      "hat",
      "bee",
      "dinosaur"
     ]
    },
    {
     "intro": [
      "toilet paper",
      "coin",
      "voice",
      "point"
     ],
     "yes": [
      "oyster",
      "boy",
      "joystick"
     ],
     "no": [
      "duck",
      "squid",
      "pizza"
     ]
    },
    {
     "intro": [
      "oil",
      "noise",
      "toilet paper",
      "toilet"
     ],
     "yes": [
      "cowboy",
      "annoyed",
      "oink"
     ],
     "no": [
      "zombie",
      "goat",
      "axe"
     ]
    }
   ]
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
   "src": "cue",
   "sets": [
    {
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
     ]
    },
    {
     "intro": [
      "rescue",
      "barbecue",
      "university",
      "bugle",
      "mute"
     ],
     "yes": [
      "cupid",
      "museum",
      "you"
     ],
     "no": [
      "monkey",
      "jellyfish",
      "coat"
     ]
    },
    {
     "intro": [
      "rescue",
      "barbecue",
      "musician",
      "view",
      "human"
     ],
     "yes": [
      "mute",
      "unicorn",
      "university"
     ],
     "no": [
      "yacht",
      "goat",
      "tree"
     ]
    },
    {
     "intro": [
      "barbecue",
      "rescue",
      "cupid",
      "museum",
      "view"
     ],
     "yes": [
      "musician",
      "computer",
      "bugle"
     ],
     "no": [
      "rose",
      "umbrella",
      "tree"
     ]
    },
    {
     "intro": [
      "barbecue",
      "rescue",
      "you",
      "human",
      "cucumber"
     ],
     "yes": [
      "cute",
      "cupid",
      "musician"
     ],
     "no": [
      "otter",
      "kite",
      "window"
     ]
    }
   ]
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
   "src": "bird",
   "sets": [
    {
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
     ]
    },
    {
     "intro": [
      "printer",
      "flower",
      "thunder",
      "herb"
     ],
     "yes": [
      "hamburger",
      "father",
      "firefighter"
     ],
     "no": [
      "train",
      "oil",
      "couch"
     ]
    },
    {
     "intro": [
      "beaver",
      "silver",
      "river",
      "germ"
     ],
     "yes": [
      "purse",
      "alligator",
      "church"
     ],
     "no": [
      "ring",
      "spoon",
      "key"
     ]
    },
    {
     "intro": [
      "computer",
      "hamster",
      "thermometer",
      "grasshopper"
     ],
     "yes": [
      "winter",
      "sunflower",
      "bird"
     ],
     "no": [
      "feet",
      "dog",
      "three"
     ]
    },
    {
     "intro": [
      "cucumber",
      "otter",
      "lobster",
      "helicopter"
     ],
     "yes": [
      "mirror",
      "worm",
      "dollar"
     ],
     "no": [
      "king",
      "book",
      "sheep"
     ]
    }
   ]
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
   "src": "car",
   "sets": [
    {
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
     ]
    },
    {
     "intro": [
      "dart",
      "streetcar",
      "yarn",
      "farmer",
      "barber"
     ],
     "yes": [
      "sparkler",
      "alarm",
      "card"
     ],
     "no": [
      "vest",
      "leg",
      "hook"
     ]
    },
    {
     "intro": [
      "party",
      "barbecue",
      "garlic",
      "dart",
      "scarf"
     ],
     "yes": [
      "guard",
      "heart",
      "card"
     ],
     "no": [
      "soap",
      "cup",
      "cheese"
     ]
    },
    {
     "intro": [
      "guitar",
      "cart",
      "arm",
      "farmer",
      "car"
     ],
     "yes": [
      "sparkler",
      "alarm",
      "barbecue"
     ],
     "no": [
      "moon",
      "up",
      "sing"
     ]
    },
    {
     "intro": [
      "party",
      "barber",
      "jar",
      "garlic",
      "streetcar"
     ],
     "yes": [
      "heart",
      "guard",
      "shark"
     ],
     "no": [
      "pen",
      "goat",
      "frog"
     ]
    }
   ]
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
 },
 "ah": {
  "b_ant": "890b4c",
  "b_bag": "d4f6d4",
  "b_bath": "369608",
  "b_bed": "83389f",
  "b_bee": "f85215",
  "b_boat": "3a9205",
  "b_book": "c1e787",
  "b_box": "e0c801",
  "b_bug": "7ad3f7",
  "b_bus": "e923d5",
  "b_car": "40d3d2",
  "b_cat": "85e1eb",
  "b_chain": "d18a08",
  "b_chick": "db9b29",
  "b_clock": "c553e9",
  "b_club": "1675a2",
  "b_coat": "2ded4b",
  "b_coin": "295a9b",
  "b_corn": "42f7ad",
  "b_cup": "6a56b9",
  "b_drum": "06f32e",
  "b_duck": "73d82b",
  "b_fan": "7eea48",
  "b_feet": "eba1e0",
  "b_fish": "303009",
  "b_foot": "83230b",
  "b_fork": "4cd75d",
  "b_fox": "66f3f5",
  "b_goat": "bb6b3e",
  "b_hand": "f7fae0",
  "b_hat": "f748ba",
  "b_hen": "fdc82d",
  "b_jack": "592adf",
  "b_jar": "b412bd",
  "b_jet": "fd3661",
  "b_kid": "045009",
  "b_king": "219159",
  "b_leg": "4101a0",
  "b_lips": "2c0dcc",
  "b_lock": "8287a0",
  "b_map": "d7d2af",
  "b_milk": "e2783b",
  "b_moon": "bb3695",
  "b_mouth": "2b3512",
  "b_nap": "112dc1",
  "b_nest": "07868c",
  "b_net": "83969e",
  "b_nut": "bb4f05",
  "b_pan": "a17edc",
  "b_pen": "f07870",
  "b_pie": "f567ea",
  "b_pig": "cb8c6d",
  "b_pin": "293ee1",
  "b_pot": "38d8b6",
  "b_queen": "43b11c",
  "b_rain": "d9559d",
  "b_rat": "fdec12",
  "b_rescue": "491d5b",
  "b_ring": "c50e6a",
  "b_rock": "7e9b50",
  "b_sheep": "79bbae",
  "b_ship": "7cf5a6",
  "b_sister": "7e66cf",
  "b_six": "7c17a3",
  "b_snail": "2d2e29",
  "b_sock": "01190d",
  "b_spoon": "b2c96d",
  "b_star": "305113",
  "b_sun": "22d020",
  "b_tap": "3844fc",
  "b_ten": "22cbaf",
  "b_tent": "8d0899",
  "b_this": "6650c5",
  "b_tie": "c8585d",
  "b_tree": "4a7a5a",
  "b_van": "2cddc1",
  "b_web": "d40c5c",
  "b_wing": "04ec28",
  "b_yen": "7ba450",
  "b_zip": "d7e7ce",
  "l_a": "c61a8e",
  "l_ai": "4134e9",
  "l_ar": "5c45c0",
  "l_b": "422972",
  "l_ch": "56947e",
  "l_ck": "f9e8fb",
  "l_d": "58d59c",
  "l_e": "efecd1",
  "l_ee": "684d80",
  "l_er": "663665",
  "l_f": "d2cf21",
  "l_g": "00d30e",
  "l_h": "6941d6",
  "l_i": "cf194b",
  "l_ie": "632a51",
  "l_j": "c5ef50",
  "l_l": "2048fa",
  "l_m": "442fea",
  "l_n": "781050",
  "l_ng": "5a7bbc",
  "l_o": "74d3a7",
  "l_oa": "8bd2ab",
  "l_oi": "d9ac3a",
  "l_oo_l": "9cebc6",
  "l_oo_s": "794b0a",
  "l_or": "9fcd58",
  "l_ou": "a14a70",
  "l_p": "99f900",
  "l_qu": "7f56ae",
  "l_r": "071c7d",
  "l_s": "290a0b",
  "l_sh": "1106ac",
  "l_t": "0c8d3e",
  "l_th_u": "6a815e",
  "l_th_v": "514bd8",
  "l_u": "1de34d",
  "l_ue": "51a441",
  "l_v": "08e439",
  "l_w": "402b7b",
  "l_x": "9c5539",
  "l_y": "9c5d9c",
  "l_z": "76cabe",
  "p_1_1": "60203e",
  "p_1_2": "15b2ae",
  "p_2_1": "b2ca19",
  "p_2_2": "24b05b",
  "p_3_1": "24ba79",
  "p_3_2": "7f0c62",
  "p_4_1": "e09daf",
  "p_4_2": "2796ae",
  "p_5_1": "92ec81",
  "p_5_2": "7abdd6",
  "p_6_1": "b5981f",
  "p_6_2": "240aac",
  "p_7_1": "135b57",
  "p_7_2": "5736c0",
  "s_a": "f1f929",
  "s_ai": "1ba895",
  "s_ar": "e58faf",
  "s_b": "e693d4",
  "s_ch": "7fc5f4",
  "s_ck": "876716",
  "s_d": "2c7ed0",
  "s_e": "2fac04",
  "s_ee": "a298a4",
  "s_er": "2ec906",
  "s_f": "10915e",
  "s_g": "338ae4",
  "s_h": "88945e",
  "s_i": "e0dc1b",
  "s_ie": "f8ed77",
  "s_j": "cb9b89",
  "s_l": "ee6f43",
  "s_m": "6b8e5b",
  "s_n": "f312c1",
  "s_ng": "a32035",
  "s_o": "a027ca",
  "s_oa": "718120",
  "s_oi": "546b63",
  "s_oo_l": "274107",
  "s_oo_s": "4b3865",
  "s_or": "39a98d",
  "s_ou": "74c876",
  "s_p": "a035bf",
  "s_qu": "d3c111",
  "s_r": "d27d2d",
  "s_s": "4a09aa",
  "s_sh": "2b6a9c",
  "s_t": "b6b409",
  "s_th_u": "9c714f",
  "s_th_v": "8e1460",
  "s_u": "151255",
  "s_ue": "35fcc2",
  "s_v": "f2265f",
  "s_w": "2fe36e",
  "s_x": "330088",
  "s_y": "54827f",
  "s_z": "f9c600",
  "t_all": "88f6db",
  "t_are": "140f0d",
  "t_do": "ca1dc2",
  "t_he": "2e5e1e",
  "t_i": "c4a15c",
  "t_me": "b0d921",
  "t_my": "9b76df",
  "t_said": "8131d1",
  "t_she": "fd7800",
  "t_the": "a31ef9",
  "t_to": "c32224",
  "t_was": "481df6",
  "t_we": "fe633a",
  "t_you": "08b207",
  "w_Christmas_tree": "62eb8b",
  "w_Japan": "bad7ec",
  "w_Santa": "d5b78c",
  "w_abacus": "a4447c",
  "w_acorn": "74f60d",
  "w_acrobat": "a45d48",
  "w_add": "5881b7",
  "w_afraid": "b3801d",
  "w_alarm": "346a35",
  "w_alligator": "ca1c11",
  "w_alphabet": "32b055",
  "w_ambulance": "94e92f",
  "w_anchor": "8c2c6b",
  "w_angry": "e53eae",
  "w_annoyed": "1c2c9f",
  "w_ant": "2846ee",
  "w_apple": "0d68c6",
  "w_aquarium": "c2ef9a",
  "w_arm": "1fae57",
  "w_astronaut": "78026e",
  "w_avocado": "d20dce",
  "w_axe": "130f4f",
  "w_baby": "e1d614",
  "w_backpack": "97d139",
  "w_bacon": "06b995",
  "w_bag": "6e800e",
  "w_ball": "ff174f",
  "w_balloon": "7f2c1b",
  "w_bamboo": "398553",
  "w_banana": "1a26e8",
  "w_bandage": "08d789",
  "w_bang": "c9c04c",
  "w_bank": "47c4fa",
  "w_barbecue": "3d7ee3",
  "w_barber": "f6dc0a",
  "w_baseball": "d9089e",
  "w_basket": "2755a9",
  "w_basketball": "d4f0cf",
  "w_bat": "e5624f",
  "w_bath": "0ce4e8",
  "w_bean": "6569be",
  "w_bear": "f7b2d1",
  "w_beaver": "6d4ae2",
  "w_bed": "a2aa18",
  "w_bee": "f9e37d",
  "w_beef": "d2f780",
  "w_bell": "7a2516",
  "w_bike": "73c444",
  "w_bird": "a5bfbb",
  "w_birthday": "61d024",
  "w_blue": "81370f",
  "w_boar": "a1aa25",
  "w_boat": "a27d2d",
  "w_bone": "cd3c9e",
  "w_book": "97085a",
  "w_bookmark": "367aa2",
  "w_boomerang": "51ea21",
  "w_boot": "5676e9",
  "w_bottle": "a64f08",
  "w_bowling": "01eac8",
  "w_box": "a45d49",
  "w_boy": "6ab56a",
  "w_brain": "052b8f",
  "w_bricks": "a0e595",
  "w_bridge": "b245df",
  "w_broom": "c80886",
  "w_brother": "716839",
  "w_brown": "b0e27d",
  "w_bubble": "138f20",
  "w_bug": "3a543a",
  "w_bugle": "849a4b",
  "w_building": "ba8016",
  "w_bull": "78fa94",
  "w_bus": "f94c5d",
  "w_butter": "f562fe",
  "w_butterfly": "69f420",
  "w_cabbage": "41425d",
  "w_cactus": "0e8318",
  "w_cake": "324924",
  "w_camel": "6855d0",
  "w_camera": "35bb19",
  "w_can": "20d15c",
  "w_candle": "52bc46",
  "w_candy": "1c955a",
  "w_canoe": "0588c7",
  "w_cap": "340e24",
  "w_car": "82b358",
  "w_card": "adcd9a",
  "w_carrot": "52c673",
  "w_cart": "ca02e3",
  "w_castle": "6a8d79",
  "w_cat": "efb3e4",
  "w_cereal": "fa38dc",
  "w_chain": "e7fc41",
  "w_chair": "b16c4b",
  "w_chat": "ede601",
  "w_cheer": "395c03",
  "w_cheese": "f59e78",
  "w_cheetah": "de3867",
  "w_cherry": "f4d154",
  "w_chess": "c89cfc",
  "w_chick": "d5cd7b",
  "w_chicken": "83efa6",
  "w_chili": "81ac2c",
  "w_chips": "7475d3",
  "w_chocolate": "e0a88e",
  "w_choo-choo": "6a14fb",
  "w_chopsticks": "ecc014",
  "w_church": "1ec408",
  "w_circus": "c7197a",
  "w_city": "9d9e0c",
  "w_clock": "6479a0",
  "w_clothes": "deca49",
  "w_cloud": "58cd5e",
  "w_cloudy": "412ffd",
  "w_clown": "47c482",
  "w_club": "a68113",
  "w_coat": "52ca09",
  "w_cocoa": "b7eca2",
  "w_coconut": "dc1f14",
  "w_coin": "ff9925",
  "w_computer": "65404a",
  "w_cook": "8785e6",
  "w_cookie": "411ff3",
  "w_cool": "b36d51",
  "w_corn": "4f9a2e",
  "w_couch": "40ef08",
  "w_cow": "d3bc66",
  "w_cowboy": "ccf468",
  "w_crab": "911581",
  "w_crayon": "6d4757",
  "w_crown": "cda212",
  "w_cucumber": "6857e6",
  "w_cue": "fd1090",
  "w_cup": "55fd31",
  "w_cupcake": "a20836",
  "w_cupid": "4dd389",
  "w_curry": "19b104",
  "w_cute": "d5eeec",
  "w_daisy": "79b236",
  "w_dance": "2b67bf",
  "w_dart": "e7f8b0",
  "w_day": "7f9f26",
  "w_deer": "bdf3a3",
  "w_dessert": "f1a9df",
  "w_detective": "388727",
  "w_diamond": "4cfd80",
  "w_dice": "c93649",
  "w_dinosaur": "cb6108",
  "w_dish": "4eede6",
  "w_diving": "bd5ec8",
  "w_doctor": "505bf4",
  "w_dog": "ce84ca",
  "w_doll": "d900e9",
  "w_dollar": "096fdc",
  "w_dolphin": "8194c7",
  "w_door": "c58d6e",
  "w_doughnut": "a5b3a4",
  "w_dove": "267b56",
  "w_down": "0ae550",
  "w_dress": "8b486a",
  "w_drum": "3956c7",
  "w_duck": "5625d7",
  "w_dumpling": "6218d6",
  "w_eagle": "faec34",
  "w_egg": "978f91",
  "w_eggplant": "0f3dd5",
  "w_eight": "5a0336",
  "w_elbow": "87effa",
  "w_elephant": "856b9b",
  "w_elevator": "fe2103",
  "w_elf": "51d91f",
  "w_email": "2f634b",
  "w_envelope": "e09e56",
  "w_equal": "58c050",
  "w_excited": "7089a2",
  "w_exercise": "2369de",
  "w_eye": "c4a15c",
  "w_fairy": "28c50f",
  "w_family": "c6690c",
  "w_fan": "912d73",
  "w_farmer": "7ce741",
  "w_father": "780939",
  "w_feather": "9dd7f3",
  "w_feet": "05e795",
  "w_ferris_wheel": "e31d88",
  "w_fire": "ed988d",
  "w_fire_truck": "116d49",
  "w_firefighter": "f4c656",
  "w_fireworks": "753724",
  "w_fish": "513d45",
  "w_fishing": "b580d0",
  "w_five": "fec4b7",
  "w_flag": "03a526",
  "w_flamingo": "997b5e",
  "w_flies": "c30334",
  "w_flower": "f4db47",
  "w_fog": "103be5",
  "w_food": "1dab8a",
  "w_foot": "96169a",
  "w_football": "27979c",
  "w_forest": "884745",
  "w_fork": "b88b63",
  "w_forty": "0876a9",
  "w_fountain": "7265a5",
  "w_four": "e7cd55",
  "w_fourteen": "155199",
  "w_fox": "2eebe8",
  "w_fried_chicken": "7c1487",
  "w_fried_shrimp": "7bb516",
  "w_fries": "ebf420",
  "w_frog": "4c5a4e",
  "w_frown": "bb59f7",
  "w_galaxy": "afcc54",
  "w_game": "1cc0c1",
  "w_garbage": "a8c7db",
  "w_garlic": "384ff9",
  "w_gas": "f474aa",
  "w_gear": "263687",
  "w_genie": "a5b62f",
  "w_germ": "a1d677",
  "w_ghost": "b433ad",
  "w_gift": "160e92",
  "w_giraffe": "f6c3f7",
  "w_glasses": "916273",
  "w_globe": "15f292",
  "w_go": "7fa4aa",
  "w_goat": "e53dcc",
  "w_goggles": "beffa3",
  "w_gold": "ce06bf",
  "w_golf": "9048da",
  "w_gondola": "8254de",
  "w_gorilla": "39e8ef",
  "w_grandmother": "c61161",
  "w_grandpa": "64d890",
  "w_grapes": "b95400",
  "w_graph": "a33c14",
  "w_grasshopper": "ebc988",
  "w_green": "d253a2",
  "w_grin": "ac21a0",
  "w_guard": "778faf",
  "w_guitar": "2360f3",
  "w_hair": "389b06",
  "w_hamburger": "69dba8",
  "w_hammer": "a0d46a",
  "w_hamster": "a23ff8",
  "w_hand": "3c71d8",
  "w_happy": "06ee34",
  "w_hat": "03cd0c",
  "w_heart": "262e2b",
  "w_hedgehog": "0cef26",
  "w_helicopter": "ab2237",
  "w_helmet": "6fc67a",
  "w_hen": "44d0be",
  "w_herb": "8ef568",
  "w_hi": "64469b",
  "w_hippo": "017158",
  "w_hockey": "7a3ce4",
  "w_hole": "adaab3",
  "w_honey": "737b40",
  "w_hook": "676e71",
  "w_horse": "0384be",
  "w_hospital": "322395",
  "w_hot": "057816",
  "w_hot_dog": "299db5",
  "w_hotel": "c9c34e",
  "w_hourglass": "fdae9e",
  "w_house": "59d457",
  "w_hug": "c4fb7d",
  "w_human": "c8f31f",
  "w_hundred": "371001",
  "w_ice": "dd0a8c",
  "w_igloo": "e73925",
  "w_iguana": "059c19",
  "w_ill": "bcc39d",
  "w_inch": "308237",
  "w_index_finger": "2e874d",
  "w_ink": "63a449",
  "w_insect": "47b6f6",
  "w_island": "2cbae4",
  "w_jack": "42c6b4",
  "w_jacket": "d1450d",
  "w_jar": "541e0e",
  "w_jeans": "6ab443",
  "w_jellyfish": "750f1f",
  "w_jet": "5baaeb",
  "w_jewel": "27db07",
  "w_jigsaw": "7bbff6",
  "w_joker": "29e05f",
  "w_joystick": "2d5e0c",
  "w_judo": "c12302",
  "w_juggle": "9b2ba5",
  "w_juice": "3b494b",
  "w_kangaroo": "aa481d",
  "w_key": "5b82a2",
  "w_keyboard": "fd71fc",
  "w_kid": "892ded",
  "w_kimono": "848958",
  "w_king": "4cb812",
  "w_kite": "c6b045",
  "w_kitten": "01048e",
  "w_kiwi": "c68693",
  "w_koala": "0f602b",
  "w_label": "945fef",
  "w_ladder": "dab008",
  "w_ladybug": "698c00",
  "w_lantern": "017e82",
  "w_laugh": "fa9644",
  "w_leaf": "d543b7",
  "w_leg": "7b5be3",
  "w_lemon": "c21bea",
  "w_letter": "49406b",
  "w_light": "de0e7f",
  "w_lightning": "1e2c41",
  "w_lion": "bcab7f",
  "w_lips": "db50cb",
  "w_lipstick": "e0b2cd",
  "w_llama": "056684",
  "w_lobster": "48e6b4",
  "w_lock": "225fae",
  "w_log": "67f4b1",
  "w_lollipop": "b66a1c",
  "w_look": "d9b829",
  "w_loop": "dddbcc",
  "w_lotus": "d86a66",
  "w_loud": "a1d65d",
  "w_lung": "291f1f",
  "w_magic": "1e5576",
  "w_magnet": "a72f08",
  "w_mail": "c901fe",
  "w_mailbox": "87372b",
  "w_mammoth": "28959f",
  "w_mango": "98d537",
  "w_map": "e16d0d",
  "w_maple": "f36abf",
  "w_mask": "772680",
  "w_medal": "0366f8",
  "w_medicine": "b2e3d5",
  "w_melon": "d1cfc4",
  "w_mermaid": "fc4021",
  "w_microscope": "1bafde",
  "w_milk": "9f626c",
  "w_mirror": "c4ca1a",
  "w_mitten": "c21b0c",
  "w_money": "02b92e",
  "w_monkey": "0b4b0f",
  "w_moo": "a6e132",
  "w_moon": "53bb94",
  "w_morning": "b30d93",
  "w_mosquito": "d4a8d7",
  "w_mother": "075fc6",
  "w_motorboat": "b988c3",
  "w_motorcycle": "f39e92",
  "w_mountain": "db8f9f",
  "w_mouse": "dd0577",
  "w_mousetrap": "235eb0",
  "w_mouth": "856c9b",
  "w_museum": "02ace0",
  "w_mushroom": "dbe13f",
  "w_music": "24c4dc",
  "w_musician": "3ce781",
  "w_mute": "5bc51f",
  "w_nail": "84890a",
  "w_name_tag": "a77749",
  "w_nap": "1fe452",
  "w_needle": "504df3",
  "w_nest": "662f25",
  "w_nesting_doll": "772d2f",
  "w_net": "004185",
  "w_newspaper": "a1b814",
  "w_night": "948f1d",
  "w_nine": "d1bfd9",
  "w_ninja": "cdfb8c",
  "w_noise": "9cf140",
  "w_noodles": "7edf75",
  "w_north": "9d9c6d",
  "w_nose": "49f959",
  "w_notebook": "6c70a3",
  "w_notepad": "1a8aed",
  "w_numbers": "e3a641",
  "w_nurse": "9c9f93",
  "w_nut": "7f9857",
  "w_octopus": "6ce822",
  "w_oil": "1080a4",
  "w_oink": "60127e",
  "w_olive": "5c3ff3",
  "w_onion": "072b20",
  "w_orange": "9c0110",
  "w_ostrich": "0d7854",
  "w_other": "6c9efb",
  "w_otter": "2d6958",
  "w_ouch": "f67ff4",
  "w_owl": "69ca49",
  "w_ox": "5f03d7",
  "w_oyster": "f22faa",
  "w_pail": "c096e4",
  "w_paint": "2c5fea",
  "w_paintbrush": "842eb8",
  "w_painter": "e060d4",
  "w_painting": "240d39",
  "w_pan": "798b0f",
  "w_pancake": "b436d9",
  "w_panda": "b6ab10",
  "w_parachute": "3d019d",
  "w_parrot": "cdd9b8",
  "w_party": "592ae9",
  "w_peach": "7d6827",
  "w_pear": "b5b14c",
  "w_pen": "727e5d",
  "w_pencil": "fa2d33",
  "w_penguin": "1ca5e2",
  "w_pepper": "e9faa3",
  "w_phone": "7008cd",
  "w_piano": "7a927f",
  "w_pie": "6c3d42",
  "w_pig": "5d92ca",
  "w_pin": "cbc660",
  "w_pineapple": "aa7016",
  "w_ping-pong": "11731f",
  "w_pizza": "88078d",
  "w_planet": "cddfe2",
  "w_plug": "bba5c8",
  "w_point": "f53431",
  "w_police": "83b4b2",
  "w_poodle": "8e5dd4",
  "w_popcorn": "7d29eb",
  "w_pot": "ce9aa8",
  "w_potato": "3d4a79",
  "w_pouch": "8b3571",
  "w_pretzel": "e7bc64",
  "w_prince": "d6cc9e",
  "w_princess": "1a164d",
  "w_printer": "42a051",
  "w_pudding": "ce74cd",
  "w_pumpkin": "18673b",
  "w_purse": "638d38",
  "w_queen": "757c08",
  "w_question": "31bf45",
  "w_quiet": "649374",
  "w_quiz": "b54244",
  "w_rabbit": "cef237",
  "w_raccoon": "73dcc0",
  "w_race_car": "53705c",
  "w_racket": "b60eca",
  "w_radio": "a03392",
  "w_railroad": "921009",
  "w_rain": "439aeb",
  "w_rainbow": "836e5c",
  "w_raindrop": "035878",
  "w_rainy": "7046f8",
  "w_ram": "9a6f5a",
  "w_rat": "f8951c",
  "w_red": "49114b",
  "w_rescue": "20d3a1",
  "w_rhino": "f562f4",
  "w_ribbon": "fdbe3e",
  "w_rice": "dc8695",
  "w_rice_ball": "7cce7c",
  "w_ring": "bbefa1",
  "w_river": "d77c29",
  "w_road": "e1b1c7",
  "w_robot": "db65a5",
  "w_rock": "51643f",
  "w_rocket": "a73b98",
  "w_roller_skate": "ac94eb",
  "w_rope": "8b0682",
  "w_rose": "e2f8ad",
  "w_rugby": "c60bcd",
  "w_run": "e9842a",
  "w_salad": "85cf4b",
  "w_salt": "6a41e6",
  "w_sand": "84bde5",
  "w_sandwich": "13e297",
  "w_saw": "6febc6",
  "w_saxophone": "b1efce",
  "w_scarf": "1f57fd",
  "w_school": "10aac2",
  "w_scooter": "8f50bc",
  "w_sea": "e21f17",
  "w_seal": "c58ad6",
  "w_seat": "1dfe97",
  "w_seven": "9664be",
  "w_shampoo": "c9a83f",
  "w_shamrock": "304f91",
  "w_shark": "9eb9eb",
  "w_sheep": "45b963",
  "w_shell": "57831c",
  "w_ship": "e6c297",
  "w_shirt": "d021f3",
  "w_shoe": "d767fc",
  "w_shop": "aa8ced",
  "w_shopping": "2515a4",
  "w_shorts": "0acbbc",
  "w_shower": "2ea1a4",
  "w_shrimp": "baacfe",
  "w_silver": "46b089",
  "w_sing": "ee581a",
  "w_sister": "3acdf5",
  "w_six": "2c0635",
  "w_skate": "a58d37",
  "w_skateboard": "37a02c",
  "w_ski": "7d070f",
  "w_skiing": "f0b7ee",
  "w_skunk": "51f591",
  "w_sled": "a98b70",
  "w_sleep": "c00907",
  "w_slide": "948a72",
  "w_smile": "0e703f",
  "w_snail": "1de57e",
  "w_snake": "75d5fb",
  "w_sneeze": "3c5f42",
  "w_snow": "7c14eb",
  "w_snowboard": "a53e6e",
  "w_snowman": "d3e592",
  "w_soap": "8337a2",
  "w_sock": "c4bd55",
  "w_song": "96e62f",
  "w_spade": "18579f",
  "w_spaghetti": "187d1b",
  "w_sparkler": "efa67c",
  "w_speedboat": "fed7c4",
  "w_spider": "281ce5",
  "w_splash": "2f54b7",
  "w_spoon": "d47af4",
  "w_sprout": "5f2500",
  "w_squid": "e64ae3",
  "w_squiggle": "8ac653",
  "w_squirrel": "4288ef",
  "w_star": "fb4071",
  "w_station": "b4cdb4",
  "w_stop": "c098be",
  "w_store": "4380f8",
  "w_storm": "09a28b",
  "w_streetcar": "2c44b2",
  "w_suitcase": "7ea23f",
  "w_sun": "05edc0",
  "w_sunflower": "8a1447",
  "w_sunglasses": "a816b2",
  "w_sushi": "f4746a",
  "w_swan": "32692c",
  "w_sweet_potato": "e9e9f5",
  "w_swim": "15b6f1",
  "w_taco": "e1c269",
  "w_tap": "0ca644",
  "w_taxi": "55f70a",
  "w_tea": "a13607",
  "w_teacher": "bd8fa1",
  "w_teapot": "c56dd6",
  "w_teddy_bear": "f51d05",
  "w_telephone": "9bd5d9",
  "w_television": "f5d8c8",
  "w_ten": "9033b4",
  "w_tennis": "6d244a",
  "w_tent": "373253",
  "w_thank_you": "b9afbe",
  "w_that": "31d6df",
  "w_theater": "72f70d",
  "w_thermometer": "7662b8",
  "w_think": "b29ba6",
  "w_this": "4e067a",
  "w_thread": "f226c8",
  "w_three": "c46e9e",
  "w_thumb": "d2dc01",
  "w_thunder": "88a2c4",
  "w_ticket": "50a893",
  "w_tie": "940c7c",
  "w_tiger": "bcadfc",
  "w_tire": "b659aa",
  "w_toast": "fc8608",
  "w_toilet": "630bf2",
  "w_toilet_paper": "4d8647",
  "w_tomato": "ead271",
  "w_tongue": "b08b8d",
  "w_tool": "70ecb6",
  "w_toolbox": "369b0a",
  "w_tooth": "a52ae1",
  "w_toothbrush": "57e7e8",
  "w_tornado": "dd0dda",
  "w_tower": "d2b29e",
  "w_train": "a9ffe5",
  "w_tree": "9047b2",
  "w_truck": "d35506",
  "w_tulip": "b888e4",
  "w_turkey": "69ae93",
  "w_turtle": "b03b61",
  "w_tuxedo": "ffe262",
  "w_two": "956b01",
  "w_umbrella": "b0c46f",
  "w_underwear": "27e0bf",
  "w_unhappy": "e7bc68",
  "w_unicorn": "764ea8",
  "w_university": "da644f",
  "w_unlock": "c6c9fd",
  "w_up": "5b9b73",
  "w_upside-down": "328114",
  "w_valentine": "5f914d",
  "w_vampire": "4bd604",
  "w_van": "b655c3",
  "w_vanilla": "affaf5",
  "w_vase": "cafdfe",
  "w_vegetables": "fea8be",
  "w_vest": "17d4c6",
  "w_video": "26daf9",
  "w_view": "6d281e",
  "w_village": "6530d4",
  "w_violin": "03915b",
  "w_voice": "b84142",
  "w_volcano": "7d7a62",
  "w_volleyball": "aba1ee",
  "w_waffle": "6861f3",
  "w_walk": "b736b0",
  "w_watch": "a1d700",
  "w_watermelon": "7c67c6",
  "w_weather": "42d5d7",
  "w_web": "f536f4",
  "w_wedding": "a110df",
  "w_whale": "d711fc",
  "w_wheelchair": "54362d",
  "w_white": "f13d7d",
  "w_wind": "84aa59",
  "w_window": "323b22",
  "w_wing": "25baee",
  "w_wink": "a782d0",
  "w_winter": "b07bcb",
  "w_witch": "b8355a",
  "w_wolf": "58f39e",
  "w_wood": "d9f0b2",
  "w_woof": "7ea62b",
  "w_worm": "77d952",
  "w_wow": "3fd16c",
  "w_x-ray": "2aeafb",
  "w_yacht": "6a1c59",
  "w_yarn": "04cced",
  "w_yawn": "08ace2",
  "w_yellow": "a31cfb",
  "w_yen": "1c8c3d",
  "w_yes": "76af2b",
  "w_yo-yo": "f1bf35",
  "w_yoga": "6873bd",
  "w_you": "08b207",
  "w_yummy": "7d529b",
  "w_zebra": "b460cd",
  "w_zero": "d57051",
  "w_zip": "90dcdd",
  "w_zombie": "755b2f",
  "w_zoo": "6c1dc1"
 }
};
