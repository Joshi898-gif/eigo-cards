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
   "mean": "むし（てんとうむし）",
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
   "pic": "🪶",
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
 }
};
