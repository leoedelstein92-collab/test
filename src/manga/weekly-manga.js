// Ajouts hebdomadaires : mangas pas encore couverts.
// Notes (0-10) : hum str int evi clu bra kin laz glu spd cut scr ric tem tal cun unl
const HAN = "Toilet-Bound Hanako-kun|Toilet-Bound Hanako-kun|Hanako-kun";
const BSD = "Bungo Stray Dogs";
const HOR = "Horimiya";
const MDD = "My Dress-Up Darling";
const SLI = "Moi, quand je me réincarne en Slime|That Time I Got Reincarnated as a Slime|Tensei shitara Slime";
const OVL = "Overlord";
const SHI = "The Rising of the Shield Hero";
const HIK = "Hikaru no Go";
const BAK = "Bakuman";
const DOR = "Dorohedoro";
const PAR = "Parasite|Parasyte|Parasyte";
const DEV = "Devilman";
const WHA = "L'Atelier des sorciers|Witch Hat Atelier|Atelier of Witch Hat";
const DMS = "Gloutons et Dragons|Delicious in Dungeon|Tragones y mazmorras";
const BEA = "Beastars";
const OUR = "Host Club|Ouran High School Host Club|Ouran High School Host Club";
const NOR = "Noragami";
const BOC = "Bocchi the Rock!";
const MUS = "Mushoku Tensei";
const AZU = "Azumanga Daioh";
const APO = "Les Carnets de l'apothicaire|The Apothecary Diaries|Los diarios de la boticaria";
const BB = "Black Butler|Black Butler|Kuroshitsuji";
const MAG = "Magi";
const WB = "Wind Breaker";
const LIA = "Your Lie in April|Your Lie in April|Shigatsu wa Kimi no Uso";
const SV = "A Silent Voice|A Silent Voice|Una voz silenciosa";
const TOR = "Toradora!";
const MI = "Maison Ikkoku";
const UY = "Lamu|Urusei Yatsura|Lamu";
const NAT = "Le Pacte des Yôkai|Natsume's Book of Friends|Natsume Yuujinchou";
const YC = "Laid-Back Camp|Laid-Back Camp|Yuru Camp";
const KNT = "Sawako|Kimi ni Todoke|Kimi ni Todoke";
const BBX = "Blue Box|Blue Box|Blue Box";
const KAK = "Kakegurui";
const TCH = "Touch";
const KOR = "Max et Compagnie|Kimagure Orange Road|Johnny y sus amigas";
const NOD = "Nodame Cantabile";
const MAG2 = "The Ancient Magus Bride|The Ancient Magus' Bride|The Ancient Magus' Bride";
const YON = "Yona, princesse de l'aube|Yona of the Dawn|Yona, princesa del amanecer";
const KSK = "Kamisama Hajimemashita|Kamisama Kiss|Kamisama Kiss";
const ROK = "Ranking of Kings";
const BAKI = "Baki";
const KON = "K-On!";
const HSZ = "La Mélancolie de Haruhi Suzumiya|The Melancholy of Haruhi Suzumiya|La melancolía de Haruhi Suzumiya";
const GDM = "Mobile Suit Gundam";
const SAW = "Spice and Wolf";
const FYG = "Fushigi Yugi";
const HYD = "Hana Yori Dango|Boys Over Flowers|Hana Yori Dango";
const CAW = "Les Brigades immunitaires|Cells at Work!|Cells at Work!";
const GE9 = "Galaxy Express 999";
const LBK = "Look Back";
const BRK = "Barakamon";
const MRT = "Moriarty le Patriote|Moriarty the Patriot|Moriarty the Patriot";
const ORA = "Orange";
const DRR = "Durarara!!";
const UTR = "Ushio et Tora|Ushio and Tora|Ushio y Tora";
const QQ = "The Quintessential Quintuplets|The Quintessential Quintuplets|Las quintillizas";
const NSK = "Nisekoi";
const LHI = "Love Hina";
const AMG = "Ah! My Goddess|Ah! My Goddess|¡Oh, mi diosa!";
const PPG = "Ping Pong";
const KER = "Sergent Keroro|Sgt. Frog|Sargento Keroro";
const VKN = "Vampire Knight";

const SAI = "Saiyuki";
const MRM = "Marmalade Boy";
const KIT = "Kitaro le repoussant|GeGeGe no Kitaro|Kitaro";
const DRO = "Dororo";
const SHK = "Hikaru est mort|The Summer Hikaru Died|El verano en que Hikaru murió";
const WOT = "Wotakoi : L'amour, c'est compliqué pour un otaku|Wotakoi: Love Is Hard for Otaku|Wotakoi: El amor es difícil para un otaku";
const TAK = "Quand Takagi me taquine|Teasing Master Takagi-san|La experta en bromas Takagi-san";
const USD = "Un drôle de père|Bunny Drop|Usagi Drop";
const BEL = "Beelzebub";

module.exports = [
  // Toilet-Bound Hanako-kun
  ["Hanako-kun", "hanako|amane yugi", HAN, "8 7 7 3 2 7 6 4 4 7 7 6 1 4 8 8 6"],
  ["Nene Yashiro", "nene|yashiro", HAN, "7 2 3 0 8 6 8 2 6 3 7 0 1 4 8 1 7"],
  // Bungo Stray Dogs
  ["Atsushi Nakajima", "atsushi|tigre blanc", BSD, "4 8 5 0 5 7 9 1 7 7 6 3 0 2 4 3 8", "survivor"],
  ["Osamu Dazai", "dazai", BSD, "8 3 10 3 4 6 4 8 4 4 4 3 2 2 8 10 6"],
  ["Chuuya Nakahara", "chuuya|chuya", BSD, "4 9 6 4 2 8 3 2 4 8 4 5 6 9 5 4 4"],
  // Horimiya
  ["Kyoko Hori", "hori|kyouko hori", HOR, "6 5 7 0 3 6 8 1 4 5 7 0 2 7 6 5 2", "chef"],
  ["Izumi Miyamura", "miyamura", HOR, "5 4 5 0 4 6 9 3 4 4 7 2 1 1 3 3 3"],
  // My Dress-Up Darling
  ["Marin Kitagawa", "marin", MDD, "8 3 4 0 6 7 9 2 7 5 8 0 3 1 9 2 3", "friend"],
  ["Wakana Gojo", "wakana|wakana gojou", MDD, "4 2 6 0 5 5 9 1 3 3 7 0 1 1 2 1 3"],
  // Moi, quand je me réincarne en Slime
  ["Rimuru Tempest", "rimuru|satoru mikami", SLI, "6 10 9 1 2 9 9 3 5 9 9 2 8 2 6 8 2", "leader|hero"],
  ["Veldora Tempest", "veldora", SLI, "8 10 4 1 6 7 6 7 6 8 2 6 5 6 9 2 5"],
  ["Milim Nava", "milim", SLI, "8 10 3 1 6 8 7 4 8 9 8 4 4 8 8 2 3", "glutton"],
  // Overlord
  ["Ainz Ooal Gown", "ainz|momonga|momon", OVL, "4 10 8 7 4 6 3 1 0 6 1 9 10 3 4 9 3", "leader"],
  ["Albedo", "albedo overlord", OVL, "3 9 9 8 1 7 2 1 2 7 6 6 6 8 5 8 1"],
  // The Rising of the Shield Hero
  ["Naofumi Iwatani", "naofumi|hero au bouclier|shield hero|heroe del escudo", SHI, "2 5 8 2 1 8 6 1 3 3 3 2 4 7 3 8 9", "chef|survivor"],
  ["Raphtalia", "raphtalia", SHI, "3 7 6 0 2 8 9 1 4 7 8 1 2 3 3 4 7"],
  // Hikaru no Go
  ["Hikaru Shindo", "hikaru|shindo", HIK, "6 1 8 0 5 6 6 4 5 3 5 0 1 6 6 5 4"],
  ["Fujiwara no Sai", "sai fujiwara|sai hikaru no go", HIK, "7 0 10 0 6 3 9 1 3 1 6 1 1 4 8 6 9"],
  // Bakuman
  ["Moritaka Mashiro", "moritaka|saiko", BAK, "3 2 7 0 3 7 7 1 3 3 4 0 3 3 4 4 6"],
  ["Akito Takagi", "akito|shujin", BAK, "5 2 9 0 2 6 7 1 3 3 3 0 3 4 8 7 2"],
  // Dorohedoro
  ["Caïman", "caiman|kaiman", DOR, "6 9 4 2 4 9 6 3 9 7 1 8 1 5 5 3 8", "glutton"],
  ["Nikaido", "nikaido", DOR, "6 8 6 1 3 8 8 2 5 7 6 1 3 5 6 6 6", "chef"],
  // Parasite
  ["Shinichi Izumi", "shinichi izumi|izumi shinichi", PAR, "3 7 7 1 2 8 5 1 3 7 3 3 1 3 3 6 9", "survivor"],
  ["Migi", "migi", PAR, "4 8 10 3 0 6 2 4 3 9 4 6 0 1 7 9 2"],
  // Devilman
  ["Akira Fudo", "akira fudo|devilman|devil man", DEV, "3 10 4 2 3 10 8 2 5 8 2 9 1 8 4 3 10", "doomed|hero"],
  ["Ryo Asuka", "ryo asuka|satan devilman", DEV, "1 9 10 9 1 6 1 1 1 7 4 8 5 3 5 10 6"],
  // L'Atelier des sorciers
  ["Coco (L'Atelier des sorciers)", "coco witch hat|coco atelier", WHA, "4 3 5 0 6 7 9 2 3 4 9 0 1 2 6 3 8"],
  ["Qifrey", "kieffrey|qiefrey", WHA, "4 6 9 3 1 6 7 2 2 5 4 3 4 2 5 9 5", "teacher"],
  // Gloutons et Dragons
  ["Laios Touden", "laios", DMS, "7 7 7 0 6 8 7 1 9 5 3 1 2 1 8 3 6", "leader|chef|glutton"],
  ["Marcille Donato", "marcille", DMS, "7 3 9 1 6 6 7 2 4 3 7 1 2 7 8 4 7"],
  ["Senshi", "senshi le nain", DMS, "4 7 6 0 1 7 8 1 6 3 4 2 1 3 5 4 3", "chef"],
  ["Chilchuck Tims", "chilchuck", DMS, "5 3 7 1 2 4 5 4 3 7 6 0 2 6 4 7 5"],
  // Beastars
  ["Legoshi", "legosi|legoshi le loup", BEA, "3 8 6 0 6 8 8 1 4 7 3 6 1 3 3 3 8"],
  ["Haru (Beastars)", "haru beastars|haru le lapin", BEA, "4 1 6 1 3 6 5 3 3 4 8 0 1 4 5 6 7"],
  ["Louis (Beastars)", "louis beastars|louis le cerf", BEA, "2 4 9 4 1 8 3 1 2 6 4 3 9 6 6 9 5", "leader"],
  // Host Club
  ["Haruhi Fujioka", "haruhi", OUR, "6 2 9 0 3 6 7 3 5 3 7 0 0 2 4 6 3", "chef"],
  ["Tamaki Suoh", "tamaki", OUR, "9 3 4 0 8 6 8 2 4 4 7 0 9 3 9 2 5"],
  // Noragami
  ["Yato", "yaboku|yato le dieu", NOR, "8 8 6 2 5 7 6 4 5 9 5 4 0 5 8 6 9"],
  ["Hiyori Iki", "hiyori", NOR, "5 4 5 0 5 7 9 1 4 4 7 0 4 3 5 3 8"],
  // Autres
  ["Rudo", "rudo surebrec", "Gachiakuta", "4 7 5 2 3 8 5 2 4 7 2 4 0 9 4 5 9", "survivor"],
  ["Chihiro Rokuhira", "chihiro|rokuhira", "Kagurabachi", "2 8 7 1 1 9 6 1 3 9 3 6 1 3 2 6 8"],
  ["Tomie Kawakami", "tomie", "Tomie", "2 3 6 9 1 4 0 4 2 3 9 10 3 9 6 9 6"],
  ["Kei Kurono", "kurono", "Gantz", "3 7 6 2 4 8 4 4 4 6 2 3 1 5 4 6 9", "survivor"],
  // Bocchi the Rock!
  ["Hitori Gotoh", "bocchi|hitori|gotoh", BOC, "7 1 5 0 8 2 7 6 3 2 7 1 1 2 0 1 9", "doomed"],
  ["Nijika Ijichi", "nijika", BOC, "6 3 6 0 2 6 9 1 3 5 8 0 2 3 7 5 3", "leader|friend"],
  ["Ikuyo Kita", "kita|kita ikuyo", BOC, "6 2 5 0 4 5 8 1 3 5 8 0 2 2 9 4 3", "friend"],
  // Mushoku Tensei
  ["Rudeus Greyrat", "rudeus", MUS, "5 7 9 3 3 6 6 3 4 5 5 2 4 3 5 7 6"],
  ["Roxy Migurdia", "roxy", MUS, "4 6 8 0 6 6 8 2 4 4 8 0 2 3 4 4 6", "teacher"],
  ["Eris Boreas Greyrat", "eris|eris boreas", MUS, "4 8 3 1 4 9 5 2 6 8 5 4 7 10 4 2 4"],
  // Azumanga Daioh
  ["Osaka", "ayumu kasuga|osaka azumanga", AZU, "9 1 2 0 9 4 8 6 5 1 8 0 1 0 6 1 5"],
  ["Chiyo Mihama", "chiyo|chiyo chan", AZU, "4 1 10 0 3 4 9 1 3 2 10 0 7 1 5 3 3"],
  // Les Carnets de l'apothicaire
  ["Maomao", "mao mao", APO, "6 3 10 1 1 7 5 5 5 4 6 1 1 5 4 9 7"],
  ["Jinshi", "ren shi|kasui", APO, "5 4 8 1 2 6 6 2 2 4 6 1 9 4 5 8 6"],
  // Black Butler
  ["Sebastian Michaelis", "sebastian", BB, "4 10 9 7 0 8 3 1 2 10 3 8 3 2 5 10 1", "chef"],
  ["Ciel Phantomhive", "ciel", BB, "2 2 9 5 3 8 3 1 5 3 6 4 10 8 4 9 9", "leader"],
  // Magi
  ["Aladdin (Magi)", "aladdin magi", MAG, "7 7 8 0 4 8 9 3 8 5 8 1 1 1 7 5 4", "glutton"],
  ["Alibaba Saluja", "alibaba", MAG, "6 6 6 0 5 6 9 3 4 6 5 0 6 3 6 5 7"],
  ["Sinbad", "sindbad|sinbad magi", MAG, "7 9 9 3 2 9 6 2 5 7 4 2 9 3 7 9 3", "leader"],
  // Wind Breaker
  ["Haruka Sakura", "haruka sakura|sakura wind breaker", WB, "3 8 4 0 5 9 6 2 4 7 4 4 1 9 2 3 6"],
  ["Hajime Umemiya", "umemiya", WB, "7 10 6 0 2 9 9 2 4 7 4 2 2 2 7 5 2", "leader"],
  // Your Lie in April
  ["Kosei Arima", "kosei|kousei arima", LIA, "3 1 7 0 4 5 8 2 2 2 5 0 3 2 3 2 8"],
  ["Kaori Miyazono", "kaori", LIA, "7 2 5 0 5 9 7 1 6 5 8 0 2 5 8 4 10", "doomed"],
  // A Silent Voice
  ["Shoya Ishida", "shoya|shouya ishida", SV, "4 5 4 5 4 5 6 3 3 5 3 1 2 5 3 3 8"],
  ["Shoko Nishimiya", "shoko|shouko nishimiya", SV, "3 1 5 0 6 5 10 1 3 3 9 0 2 1 1 1 9"],
  // Toradora!
  ["Taiga Aisaka", "taiga|palmtop tiger|tigre de poche", TOR, "5 5 4 3 9 7 5 5 7 5 9 4 6 10 6 3 6", "badcook"],
  ["Ryuji Takasu", "ryuji|ryuuji takasu", TOR, "4 5 6 0 2 6 9 1 4 4 4 6 2 2 4 3 7", "chef"],
  // Maison Ikkoku
  ["Kyoko Otonashi", "otonashi|kyoko otonashi", MI, "3 3 6 0 4 5 7 1 3 3 6 0 3 8 4 4 7"],
  ["Yusaku Godai", "godai", MI, "6 3 4 0 8 4 8 4 4 3 4 0 0 2 4 1 9"],
  // Lamu
  ["Lamu", "lum|lum invader", UY, "7 8 5 1 3 7 7 2 5 9 9 2 3 7 8 4 3"],
  ["Ataru Moroboshi", "ataru", UY, "8 4 3 2 7 4 4 6 5 8 2 0 1 3 9 6 9"],
  // Le Pacte des Yôkai
  ["Takashi Natsume", "natsume|takashi natsume", NAT, "3 4 6 0 3 7 10 2 3 4 5 0 2 2 2 4 8", "friend"],
  ["Nyanko-sensei", "madara natsume|nyanko sensei|maneki neko", NAT, "8 9 6 2 4 6 5 8 10 5 8 6 1 6 8 7 3", "glutton"],
  // Laid-Back Camp
  ["Rin Shima", "rin shima|shimarin", YC, "4 3 6 0 2 6 7 4 5 4 7 0 2 3 1 3 3"],
  ["Nadeshiko Kagamihara", "nadeshiko", YC, "8 3 3 0 5 5 9 2 10 4 9 0 2 1 9 2 3", "glutton|chef|friend"],
  // Séries déjà présentes et classiques
  ["Sagiri Yamada Asaemon", "sagiri", "Hell's Paradise", "2 6 7 0 2 8 8 1 2 7 5 2 3 3 3 4 5"],
  ["Nagumo", "yoichi nagumo", "Sakamoto Days", "8 8 8 4 1 7 4 4 3 8 3 6 4 3 7 10 2"],
  ["Chi", "chi le chaton|chi sweet home|chi s sweet home", "Chi, une vie de chat|Chi's Sweet Home|Chi", "6 1 2 0 8 4 7 6 7 4 10 0 0 3 4 1 6"],
  ["Satoru Fujinuma", "satoru fujinuma|fujinuma", "Erased", "3 3 7 0 3 9 9 1 3 4 4 0 1 2 3 6 9", "hero|survivor"],
  ["Kinnikuman", "suguru kinniku|muscleman|kinniku man", "Kinnikuman", "9 9 2 0 8 8 8 6 9 5 3 3 6 4 7 3 7", "glutton|hero"],
  ["Kankichi Ryotsu", "ryotsu|ryo san|kochikame", "Kochikame", "9 7 5 2 7 7 5 7 6 6 1 1 2 6 9 8 8"],
  ["Sazae Fuguta", "sazae|sazae san", "Sazae-san", "8 3 4 0 8 5 8 2 5 6 4 0 3 3 8 2 6", "chef"],
  ["Kusuo Saiki", "saiki|kusuo|saiki k", "The Disastrous Life of Saiki K.", "6 10 9 0 1 5 5 6 6 10 2 1 2 6 1 8 9"],
  ["Ginko", "gingko|ginko mushishi", "Mushishi", "3 3 8 0 1 6 7 3 2 3 2 2 1 1 4 6 5", "survivor"],
  // Sawako
  ["Sawako Kuronuma", "sawako|sadako kimi ni todoke", KNT, "3 2 6 0 7 5 10 1 3 3 7 5 2 1 2 1 7", "friend"],
  ["Shota Kazehaya", "kazehaya|shouta kazehaya", KNT, "5 5 6 0 2 6 9 1 3 6 6 0 2 2 6 3 2"],
  // Blue Box
  ["Taiki Inomata", "taiki|taiki inomata", BBX, "4 6 6 0 3 7 8 1 4 7 5 0 2 2 4 3 4"],
  ["Chinatsu Kano", "chinatsu|chinatsu kano", BBX, "4 6 6 0 2 7 8 1 3 7 7 0 3 2 3 3 4"],
  // Kakegurui
  ["Yumeko Jabami", "yumeko|jabami", KAK, "6 2 9 4 1 10 6 2 4 4 7 8 7 3 6 9 2"],
  ["Mary Saotome", "mary saotome|meari saotome", KAK, "5 3 6 4 3 7 4 2 3 4 5 2 5 8 7 7 7"],
  // Touch
  ["Tatsuya Uesugi", "tatsuya|tatsuya uesugi", TCH, "7 6 5 0 5 7 7 8 5 6 3 0 1 2 5 4 5", "survivor"],
  ["Kazuya Uesugi", "kazuya|kazuya uesugi", TCH, "3 6 7 0 1 6 8 1 3 7 4 0 1 1 4 3 10", "doomed|hero"],
  ["Minami Asakura", "minami|minami asakura|minami-chan", TCH, "4 3 7 0 2 6 9 1 4 5 8 0 2 3 5 4 4", "chef"],
  // Max et Compagnie
  ["Kyosuke Kasuga", "kyosuke|kyousuke kasuga", KOR, "6 3 5 0 8 4 7 4 4 6 4 0 1 2 5 3 8"],
  ["Madoka Ayukawa", "madoka|madoka ayukawa", KOR, "3 6 8 2 1 7 7 2 3 6 7 3 4 6 3 6 3"],
  // Nodame Cantabile
  ["Megumi Noda", "nodame|megumi noda", NOD, "9 2 5 0 9 4 7 8 8 3 7 1 2 3 8 3 6", "glutton"],
  ["Shinichi Chiaki", "chiaki|shinichi chiaki", NOD, "5 4 9 1 2 5 5 1 3 4 4 1 7 8 5 4 5", "chef|teacher"],
  // The Ancient Magus' Bride
  ["Chise Hatori", "chise|chise hatori", MAG2, "2 2 6 0 3 7 8 2 3 3 6 1 0 2 2 3 9", "survivor"],
  ["Elias Ainsworth", "elias|elias ainsworth", MAG2, "2 8 9 2 3 6 5 1 2 4 1 8 6 3 3 6 3", "teacher"],
  // Yona, princesse de l'aube
  ["Yona", "princesse yona|yona princess|yona of the dawn", YON, "4 4 6 0 5 8 8 2 4 5 7 0 8 4 5 4 9", "leader|survivor"],
  ["Son Hak", "hak|son hak", YON, "6 9 6 1 2 9 6 3 4 8 3 4 2 4 5 6 5", "hero"],
  // Kamisama Kiss
  ["Nanami Momozono", "nanami momozono", KSK, "5 3 5 0 6 7 8 1 4 4 7 0 1 4 6 4 8"],
  ["Tomoe (Kamisama Kiss)", "tomoe|tomoe kamisama kiss", KSK, "4 8 8 4 1 7 4 4 3 7 6 4 2 8 4 7 4", "chef"],
  // Ranking of Kings
  ["Bojji", "boji|prince bojji|bojji ranking of kings", ROK, "4 4 6 0 5 10 10 1 3 7 8 0 7 1 0 3 9", "hero|survivor"],
  ["Kage (Ranking of Kings)", "kage|kage ranking of kings", ROK, "6 3 6 1 4 7 9 2 4 7 7 1 0 3 7 6 8", "friend"],
  // Baki
  ["Baki Hanma", "baki|baki hanma", BAKI, "3 9 5 1 1 10 6 2 7 9 2 4 2 5 2 5 6"],
  ["Yujiro Hanma", "yujiro|yuujirou hanma|ogre", BAKI, "3 10 7 8 0 10 1 2 6 9 0 10 7 9 4 6 1"],
  // Autres séries
  ["Yatora Yaguchi", "yatora|yaguchi", "Blue Period", "5 4 7 1 3 6 7 3 4 4 4 1 2 4 5 7 5"],
  ["Mitsumi Iwakura", "mitsumi|iwakura", "Skip and Loafer", "7 3 7 0 7 6 9 1 4 4 7 0 1 2 7 2 6", "friend"],
  ["Kaiji Ito", "kaiji|kaiji itou", "Kaiji", "3 4 7 1 6 7 6 6 4 4 1 2 0 6 4 8 10", "survivor"],
  ["Ryoma Echizen", "ryoma|echizen|ryouma echizen", "Prince of Tennis", "3 6 7 0 1 8 4 4 4 9 5 0 2 6 1 6 2"],
  ["Goro Shigeno", "goro|goro shigeno|goro honda", "Major", "4 7 4 0 4 10 7 1 5 7 3 0 2 8 5 3 8", "hero"],
  ["Hitomi Kisugi", "hitomi|cat's eye|cats eye|signe cat's eyes", "Cat's Eye", "4 5 8 1 2 8 7 2 3 8 6 0 6 4 4 9 4"],
  ["Ichigo Momomiya", "ichigo momomiya|mew ichigo|ichigo mew mew", "Tokyo Mew Mew", "6 5 4 0 7 7 8 2 5 7 9 0 1 6 7 3 6", "hero"],
  ["Chihaya Ayase", "chihaya|chihaya ayase", "Chihayafuru", "6 4 5 0 7 7 8 3 6 9 6 0 2 4 6 2 5", "speedster"],
  ["Manji (L'Habitant de l'infini)", "manji|manji blade of the immortal", "L'Habitant de l'infini|Blade of the Immortal|La espada del inmortal", "5 8 4 3 2 8 5 3 4 7 1 7 0 6 6 4 6", "survivor"],
  ["Ogami Itto", "itto ogami|ogami itto|lone wolf", "Lone Wolf and Cub", "1 9 8 4 0 10 5 1 2 8 1 8 1 5 1 8 7", "survivor"],
  ["Golgo 13", "duke togo|golgo", "Golgo 13", "0 9 9 6 0 10 1 1 2 8 0 9 8 3 0 9 0"],
  ["Sunraku", "rakuro hizutome|sunraku shangri la", "Shangri-La Frontier", "7 5 7 1 3 8 6 3 4 9 3 3 1 4 7 8 7", "speedster"],
  ["Kei Nagai", "kei nagai|nagai", "Ajin", "1 4 9 4 1 6 2 2 2 5 2 4 2 5 2 9 8", "survivor"],
  ["Lucy (Elfen Lied)", "nyu|lucy elfen lied", "Elfen Lied", "2 9 6 8 6 6 3 2 3 7 6 9 0 7 3 5 9", "doomed"],
  ["Clare", "clare claymore", "Claymore", "1 8 6 0 1 9 6 1 2 8 3 5 1 3 1 5 7", "survivor"],
  ["Gally", "alita|gally|alita battle angel", "Gunnm|Battle Angel Alita|Alita, ángel de combate", "3 9 6 0 3 10 7 1 4 9 5 3 0 6 4 5 7", "hero|survivor"],
  ["Ohma Tokita", "ohma|tokita ohma|ashura", "Kengan Ashura", "3 9 5 2 1 9 4 3 7 8 1 6 1 7 2 6 6"],
  // K-On!
  ["Yui Hirasawa", "yui|yui hirasawa", KON, "8 2 2 0 9 5 9 8 9 3 9 0 2 1 8 1 4", "glutton|friend"],
  ["Mio Akiyama", "mio|mio akiyama", KON, "4 2 7 0 4 2 8 2 3 3 8 0 2 3 3 2 6"],
  // La Mélancolie de Haruhi Suzumiya
  ["Haruhi Suzumiya", "suzumiya|haruhi suzumiya", HSZ, "7 6 8 2 3 9 3 2 4 7 6 1 2 9 9 6 2", "leader"],
  ["Kyon", "kyon", HSZ, "8 3 6 0 4 5 7 6 3 3 3 0 2 5 6 4 8"],
  // Mobile Suit Gundam
  ["Amuro Ray", "amuro|amuro rei", GDM, "2 5 9 0 3 8 6 3 3 9 3 1 2 6 3 5 7", "hero|survivor"],
  ["Char Aznable", "char|le comete rouge|red comet|cometa roja|casval", GDM, "2 7 9 6 1 8 3 1 2 10 2 5 6 4 5 10 4"],
  // Spice and Wolf
  ["Holo", "holo|horo|la sage louve|wise wolf", SAW, "8 7 9 1 2 7 6 6 9 7 8 3 2 6 9 9 3", "glutton"],
  ["Kraft Lawrence", "lawrence|kraft lawrence", SAW, "4 4 8 1 3 6 7 2 3 4 3 0 5 3 7 8 5"],
  // Fushigi Yugi
  ["Miaka Yuki", "miaka", FYG, "7 3 3 0 8 8 9 2 10 4 8 0 1 4 8 2 9", "glutton"],
  ["Tamahome", "tamahome|taka sukunami", FYG, "5 8 6 1 2 9 8 1 4 8 4 2 1 5 4 5 7", "hero"],
  // Hana Yori Dango
  ["Tsukushi Makino", "tsukushi|tsukushi makino", HYD, "5 6 6 0 3 10 8 1 4 5 5 0 1 8 6 4 8", "survivor"],
  ["Tsukasa Domyoji", "domyoji|tsukasa domyouji", HYD, "6 7 2 6 7 6 4 3 4 5 3 4 10 10 6 2 4"],
  // Les Brigades immunitaires
  ["Globule rouge AE3803", "ae3803|red blood cell|globule rouge|globulo rojo", CAW, "6 2 2 0 10 6 9 1 3 6 8 0 0 2 6 1 8"],
  ["Globule blanc U-1146", "u 1146|white blood cell|globule blanc|neutrophile|globulo blanco", CAW, "4 8 6 2 2 10 8 1 2 9 3 7 0 3 3 5 3", "hero"],
  // Galaxy Express 999
  ["Tetsuro Hoshino", "tetsuro hoshino", GE9, "4 4 5 0 4 9 8 1 5 4 5 0 0 6 5 4 9", "survivor"],
  ["Maetel", "maetel|maeter", GE9, "2 5 9 1 1 8 8 1 3 4 6 1 7 1 3 7 6"],
  // Look Back
  ["Ayumu Fujino", "fujino|ayumu fujino", LBK, "5 2 7 1 3 6 5 2 3 4 4 0 1 6 5 4 7"],
  ["Kyomoto", "kyomoto", LBK, "3 1 7 0 4 4 8 2 3 2 6 0 1 1 1 2 10", "doomed"],
  // Séries déjà présentes
  ["Reze", "reze|bomb devil|demon bombe", "Chainsaw Man|Chainsaw Man|Chainsaw Man", "6 8 7 5 2 8 5 2 3 8 7 7 1 4 7 9 7", "doomed"],
  ["Kana Arima", "kana arima|arima kana", "Oshi no Ko|Oshi no Ko|Oshi no Ko", "6 2 7 1 3 7 6 2 3 4 8 0 3 8 8 5 7"],
  ["Seishiro Nagi", "nagi|nagi seishiro|seishirou nagi", "Blue Lock|Blue Lock|Blue Lock", "3 7 8 0 2 5 4 10 4 8 4 1 2 2 1 6 2"],
  ["Finn Ames", "finn ames", "Mashle|Mashle|Mashle", "5 2 6 0 6 4 8 3 3 4 6 0 2 3 6 3 8"],
  ["Arthur Boyle", "arthur boyle|chevalier roi|knight king", "Fire Force|Fire Force|Fire Force", "9 8 1 0 8 9 7 3 4 7 3 2 1 4 6 1 4"],
  ["Benimaru Shinmon", "benimaru|benimaru shinmon", "Fire Force|Fire Force|Fire Force", "3 10 4 1 1 10 6 6 3 9 1 7 2 8 3 3 2", "leader"],
  ["Cha Hae-In", "cha hae in|hae in", "Solo Leveling|Solo Leveling|Solo Leveling", "2 8 7 0 1 9 7 1 3 9 5 3 5 4 3 5 3"],
  ["Kotaro Bokuto", "bokuto|koutarou bokuto", "Haikyu!!|Haikyu!!|Haikyu!!", "9 8 3 0 6 8 8 2 6 7 4 0 1 4 9 2 4", "leader"],
  ["Tetsuro Kuroo", "kuroo|tetsurou kuroo", "Haikyu!!|Haikyu!!|Haikyu!!", "7 7 8 1 1 7 6 2 3 6 2 1 1 3 8 9 2", "leader"],
  ["Rika Orimoto", "rika|rika orimoto|queen of curses", "Jujutsu Kaisen|Jujutsu Kaisen|Jujutsu Kaisen", "2 10 2 4 2 6 6 1 2 7 2 10 0 8 3 1 10", "doomed"],
  // Autres séries
  ["Konata Izumi", "konata|konata izumi", "Lucky Star|Lucky ☆ Star|Lucky Star", "8 2 6 0 3 4 6 9 5 7 7 0 2 2 9 5 2"],
  ["Nausicaä", "nausicaa|nausicaa de la vallee du vent", "Nausicaä de la Vallée du Vent|Nausicaä of the Valley of the Wind|Nausicaä del Valle del Viento", "2 6 9 0 1 10 10 1 2 8 5 1 3 3 4 6 7", "hero|leader"],
  ["Mutta Nanba", "mutta|mutta nanba", "Space Brothers|Space Brothers|Space Brothers", "8 4 8 0 6 6 7 3 4 3 2 1 2 5 7 5 8"],
  ["Hachimaki", "hachirota hoshino|hachimaki hoshino", "Planetes", "6 5 6 1 5 7 5 3 4 4 2 0 1 7 6 4 6"],
  ["Yuko Ichihara", "yuko ichihara|la sorciere des dimensions|dimension witch", "xxxHOLiC", "6 6 10 2 0 7 5 9 8 4 4 3 7 3 8 10 2"],
  ["Hikaru Shido (Rayearth)", "hikaru shido|hikaru rayearth", "Magic Knight Rayearth|Magic Knight Rayearth|Las guerreras mágicas", "6 6 4 0 4 10 9 1 5 7 8 0 1 4 6 2 5", "hero"],
  ["Maya Kitajima", "maya kitajima", "Glass Mask|Glass Mask|Máscara de cristal", "4 2 5 0 7 8 8 1 3 3 4 0 0 2 4 3 8"],
  ["Candy Neige André", "candy candy|candice white|candy neige", "Candy Candy", "6 4 6 0 5 9 10 1 3 7 8 0 2 4 7 4 9", "survivor"],
  ["Kirie Goshima", "kirie|kirie goshima", "Uzumaki", "2 2 5 0 3 6 8 1 2 3 5 2 1 2 3 2 10", "survivor"],
  ["Cobra", "cobra|space adventure cobra|rug ball", "Cobra|Space Adventure Cobra|Cobra", "8 8 7 1 1 10 7 4 4 8 1 4 5 2 8 9 3", "hero"],
  ["Joe Shimamura", "joe shimamura|009|cyborg 009", "Cyborg 009", "3 8 6 0 1 9 8 1 3 10 3 2 1 3 3 4 6", "hero|speedster"],
  ["Belzébuth (Sand Land)", "beelzebub sand land|belzebuth sand land|sand land", "Sand Land", "7 8 5 4 2 7 6 4 6 6 6 2 3 4 6 7 3"],
  // Barakamon
  ["Seishu Handa", "handa|seishu handa|handa sensei", BRK, "6 2 7 0 6 4 6 4 4 3 2 0 3 8 5 3 6"],
  ["Naru Kotoishi", "naru kotoishi|naru barakamon", BRK, "9 3 3 0 7 7 8 3 7 7 9 0 0 2 9 4 3", "friend"],
  // Moriarty le Patriote
  ["William James Moriarty", "william moriarty|moriarty|william james moriarty", MRT, "3 5 10 7 0 7 5 1 2 6 3 5 8 2 5 10 3", "leader"],
  ["Sherlock Holmes (Moriarty)", "sherlock moriarty|sherlock holmes moriarty", MRT, "7 6 10 1 4 8 5 6 5 7 2 1 3 5 8 9 3"],
  // Orange
  ["Naho Takamiya", "naho|naho takamiya", ORA, "3 2 6 0 5 6 9 1 3 3 7 0 2 1 3 2 4"],
  ["Kakeru Naruse", "kakeru|kakeru naruse", ORA, "4 4 6 0 3 5 8 2 3 5 6 0 2 3 3 3 10", "doomed"],
  // Durarara!!
  ["Izaya Orihara", "izaya|izaya orihara", DRR, "7 4 10 8 1 5 1 3 3 8 2 5 6 4 9 10 3"],
  ["Shizuo Heiwajima", "shizuo|shizuo heiwajima", DRR, "4 10 4 2 3 8 6 3 4 7 2 7 1 10 3 1 7"],
  ["Celty Sturluson", "celty|celty sturluson|dullahan", DRR, "4 7 6 0 2 8 9 1 0 10 5 6 2 3 0 5 5", "speedster"],
  // Ushio et Tora
  ["Ushio Aotsuki", "ushio|ushio aotsuki", UTR, "6 8 4 0 4 10 9 1 4 7 3 2 0 8 6 3 6", "hero"],
  ["Tora (Ushio et Tora)", "tora ushio|tora le yokai|tora youkai", UTR, "7 10 6 5 2 9 4 5 9 10 3 9 0 9 7 6 4", "glutton"],
  // The Quintessential Quintuplets
  ["Futaro Uesugi", "futaro|futaro uesugi|fuutarou uesugi", QQ, "4 2 9 1 4 6 6 1 2 3 3 1 0 7 5 5 6", "teacher"],
  ["Miku Nakano", "miku nakano|miku quintuplets", QQ, "4 2 6 0 4 5 7 3 5 3 8 0 5 2 2 4 4"],
  // Nisekoi
  ["Raku Ichijo", "raku|raku ichijo", NSK, "5 3 6 0 6 7 9 2 4 4 4 0 7 4 6 4 7", "chef"],
  ["Chitoge Kirisaki", "chitoge|chitoge kirisaki", NSK, "6 7 5 1 6 7 7 2 8 7 8 1 9 9 7 4 4", "glutton"],
  // Love Hina
  ["Keitaro Urashima", "keitaro|keitaro urashima", LHI, "7 3 4 0 10 6 9 3 4 4 3 0 1 2 6 2 10"],
  ["Naru Narusegawa", "naru narusegawa|narusegawa", LHI, "4 7 8 0 4 6 6 2 4 5 7 2 2 9 6 3 4"],
  // Ah! My Goddess
  ["Belldandy", "belldandy|berudandi", AMG, "3 6 7 0 3 6 10 1 3 4 9 0 2 0 5 2 1", "chef"],
  ["Keiichi Morisato", "keiichi|keiichi morisato", AMG, "4 3 7 0 6 5 9 2 4 7 4 0 1 2 4 3 7"],
  // Ping Pong
  ["Peco", "peco|yutaka hoshino", PPG, "8 6 4 1 4 7 5 7 8 8 3 0 1 5 9 4 5", "glutton"],
  ["Smile", "smile ping pong|makoto tsukimoto", PPG, "1 5 7 0 1 4 5 5 2 6 3 2 1 1 0 4 4"],
  // Sergent Keroro
  ["Keroro", "keroro|sergent keroro|sgt frog", KER, "9 3 4 3 8 3 6 9 6 4 8 0 1 4 9 6 9"],
  ["Giroro", "giroro|caporal giroro|corporal giroro", KER, "4 8 5 2 3 8 4 1 4 7 4 3 1 9 3 4 5"],
  // Vampire Knight
  ["Yuki Cross", "yuki cross|yuuki cross|yuki kuran", VKN, "4 6 5 0 4 8 9 1 4 6 7 1 4 4 5 3 7"],
  ["Zero Kiryu", "zero kiryu|zero kiryuu", VKN, "1 8 6 1 1 8 5 1 2 8 3 6 1 8 1 4 8", "doomed"],
  // Séries isolées
  ["Nicholas D. Wolfwood", "wolfwood|nicholas wolfwood", "Trigun", "6 8 6 3 2 9 7 4 5 7 2 4 1 4 6 6 8", "doomed"],
  ["Chi (Chobits)", "chobits|chi chobits|eruda", "Chobits", "2 6 2 0 6 5 9 1 1 3 9 0 0 0 2 1 3"],
  ["Sakamichi Onoda", "onoda|sakamichi onoda", "Yowamushi Pedal", "4 6 4 0 5 7 9 1 3 9 6 0 1 1 5 2 4", "speedster"],
  ["Hozuki", "hozuki|hoozuki", "Hozuki's Coolheadedness", "7 9 10 3 0 7 3 1 6 6 1 7 4 8 5 9 1"],
  ["Yugo Hachiken", "hachiken|yugo hachiken", "Silver Spoon", "5 4 8 0 6 6 9 2 4 4 4 0 2 3 5 3 6", "chef"],
  ["Hayate Ayasaki", "hayate|hayate ayasaki", "Hayate the Combat Butler", "6 8 7 0 3 8 9 1 3 9 6 0 0 2 5 4 10", "chef|survivor"],
  ["Amu Hinamori", "amu|amu hinamori", "Shugo Chara!", "4 4 5 0 5 7 8 2 4 5 8 0 2 5 3 3 4", "hero"],
  ["Sana Kurata", "sana kurata|kodocha", "Kodocha", "10 5 6 0 6 9 9 1 4 7 8 0 6 4 10 5 5", "dancer"],
  // Personnages principaux manquants
  ["Kenjaku", "kenjaku|kenjaku jjk", "Jujutsu Kaisen", "4 9 10 10 0 6 0 1 2 6 1 9 4 2 7 10 1"],
  ["Kikoru Shinomiya", "kikoru|kikoru shinomiya", "Kaiju n°8|Kaiju No. 8|Kaiju No. 8", "2 8 7 0 2 9 6 1 3 8 6 2 8 7 4 4 3"],
  ["Yu Ishigami", "ishigami|yu ishigami", "Kaguya-sama: Love Is War", "7 3 6 0 7 5 8 6 4 4 3 2 1 3 5 3 9"],
  ["Yukio Okumura", "yukio|yukio okumura", "Blue Exorcist", "3 6 9 2 2 7 6 1 3 6 3 2 2 5 4 6 6", "teacher"],
  ["Lenalee Lee", "lenalee|lenalee lee", "D.Gray-man", "4 7 6 0 2 8 9 1 3 9 7 1 2 4 5 3 6", "speedster"],
  ["Michael Kaiser", "kaiser|michael kaiser", "Blue Lock", "4 8 8 5 1 7 1 2 3 9 4 3 7 8 7 8 4"],
  ["Teruki Hanazawa", "teru|teruki|teruki hanazawa", "Mob Psycho 100", "5 7 7 2 2 6 6 2 3 6 4 2 4 4 6 5 3", "friend"],
  ["Ritsu Kageyama", "ritsu|ritsu kageyama", "Mob Psycho 100", "3 5 9 2 1 6 6 1 2 5 5 2 2 5 4 6 4"],
  ["Übel", "ubel|uebel", "Frieren", "6 8 6 6 2 8 3 3 3 8 3 7 1 3 4 7 3"],
  // Saiyuki
  ["Genjo Sanzo", "sanzo|genjo sanzo|genjyo sanzo", SAI, "4 7 8 3 1 8 3 5 4 6 2 5 2 9 2 7 4", "leader"],
  ["Cho Hakkai", "hakkai|cho hakkai", SAI, "6 6 9 2 1 7 8 1 3 6 5 3 1 1 6 8 5", "chef"],
  // Marmalade Boy
  ["Miki Koishikawa", "miki koishikawa", MRM, "6 3 5 0 6 6 8 2 4 5 7 0 3 6 7 3 6"],
  ["Yuu Matsuura", "yuu matsuura|yu matsuura", MRM, "6 4 8 1 2 6 6 2 3 5 5 0 3 2 4 6 5"],
  // Kitaro
  ["Kitaro", "gegege no kitaro|kitaro", KIT, "4 7 6 0 2 9 7 3 3 6 5 6 0 3 3 6 5", "hero"],
  ["Papa Œil", "medama oyaji|papa oeil|eyeball father|padre ojo", KIT, "6 1 9 0 3 6 8 2 4 2 6 3 0 2 7 6 4", "teacher"],
  ["Nezumi-otoko", "nezumi otoko|homme rat|rat man", KIT, "7 2 6 6 6 2 2 6 6 5 0 4 1 4 8 9 7"],
  // Dororo
  ["Hyakkimaru", "hyakkimaru", DRO, "1 9 6 2 2 10 6 1 2 9 2 6 0 4 0 4 10", "survivor"],
  ["Dororo", "dororo", DRO, "6 3 7 1 4 8 8 2 6 6 6 0 0 6 8 8 7", "survivor"],
  // Hikaru est mort
  ["Yoshiki Tsujinaka", "yoshiki|yoshiki tsujinaka", SHK, "2 3 7 0 2 7 6 2 3 4 4 1 1 5 3 5 9"],
  ["Hikaru (Hikaru est mort)", "hikaru ga shinda natsu|hikaru summer", SHK, "5 7 5 3 5 4 5 3 5 6 5 9 1 2 5 4 3"],
  // Wotakoi
  ["Narumi Momose", "narumi|narumi momose", WOT, "7 2 6 0 7 5 7 4 6 4 6 0 3 4 8 4 5"],
  ["Hirotaka Nifuji", "hirotaka|hirotaka nifuji", WOT, "4 4 8 0 2 4 7 8 4 4 3 0 4 1 2 5 2"],
  // Quand Takagi me taquine
  ["Takagi-san", "takagi san|teasing master takagi", TAK, "8 2 8 1 1 6 7 2 3 5 8 0 1 1 6 9 0"],
  ["Nishikata", "nishikata", TAK, "6 3 4 0 8 5 7 2 3 5 6 0 1 5 5 3 10"],
  // Un drôle de père
  ["Rin Kaga", "rin kaga|rin usagi drop", USD, "4 1 7 0 3 6 9 1 4 4 9 0 1 1 3 3 7"],
  ["Daikichi Kawachi", "daikichi", USD, "6 5 6 0 6 7 9 2 4 4 3 0 4 2 4 3 5"],
  // Beelzebub
  ["Tatsumi Oga", "oga|tatsumi oga", BEL, "7 9 2 2 4 9 6 6 5 8 2 8 1 8 4 4 8", "hero"],
  ["Baby Beel", "kaiser de emperana beelzebub iv|beel|baby beel", BEL, "6 8 1 1 6 6 6 4 6 4 9 4 9 6 0 1 3"],
  // Mangas classiques
  ["Capitaine Harlock (manga)", "albator manga|harlock|capitan harlock", "Albator|Space Pirate Captain Harlock|Capitán Harlock", "2 8 8 1 1 10 7 2 4 6 1 5 2 4 2 7 5", "leader|hero"],
  ["Koji Kabuto", "koji kabuto|mazinger z|mazinger", "Mazinger Z", "5 9 6 0 4 9 6 2 4 7 3 2 1 7 6 4 4", "hero"],
  ["Ryoma Nagare", "ryoma nagare|getter robo", "Getter Robo", "4 9 5 3 3 10 4 2 4 7 1 5 0 8 4 5 5", "hero"],
  ["Hattori-kun", "ninja hattori|hattori kanzo|ninja hattori kun", "Ninja Hattori-kun", "6 6 6 0 3 7 8 2 4 9 6 0 0 2 5 6 3", "speedster"],
  ["Q-taro", "obake no q taro|q taro|oba q", "Obake no Q-taro", "8 2 3 0 8 4 8 6 10 5 7 1 0 3 7 2 6", "glutton"],
  ["Gesicht", "gesicht", "Pluto", "2 8 9 0 1 8 7 1 2 6 2 3 2 2 3 7 9", "doomed"],
  ["Princesse Saphir", "sapphire|princess sapphire|princesa zafiro|ribbon no kishi", "Princesse Saphir|Princess Knight|La princesa caballero", "4 6 7 0 3 9 8 1 3 7 7 0 8 5 5 5 7", "hero"],
  ["Agni", "agni fire punch", "Fire Punch", "1 10 4 5 2 9 3 1 3 5 0 9 0 7 1 3 10", "survivor|doomed"],
  ["Akane Osaki", "akane osaki|akane banashi", "Akane-banashi", "6 3 8 0 2 9 6 1 4 6 5 0 1 6 10 6 5"],
  ["Inori Yuitsuka", "inori|inori yuitsuka", "Medalist", "4 3 5 0 7 9 8 1 4 7 8 0 1 2 6 2 7"],
  ["Chizuru Mizuhara", "chizuru|chizuru mizuhara", "Rent-a-Girlfriend", "4 3 8 0 2 6 7 1 3 5 7 0 2 5 6 7 6"],
  ["Akira Tendo", "akira tendo|zom 100", "Zom 100", "9 5 4 0 6 7 8 3 6 6 3 0 1 1 8 4 6", "survivor|friend"],
  ["Seras Victoria", "seras|seras victoria|police girl", "Hellsing", "4 9 5 1 6 8 7 2 5 8 6 7 1 4 6 3 7"],
  ["Kazuma Azuma", "kazuma azuma|yakitate japan", "Yakitate!! Japan", "8 4 5 0 6 8 8 2 6 5 4 0 0 2 6 5 3", "chef"],
  ["Shiro Yamaoka", "shiro yamaoka|oishinbo", "Oishinbo", "5 4 8 1 2 6 5 8 9 3 1 0 2 7 6 6 3", "chef"],
  ["Shinku", "shinku rozen maiden", "Rozen Maiden", "3 4 8 1 1 7 4 4 4 4 9 1 3 8 6 6 3"],
  ["Bossun", "bossun|yusuke fujisaki|sket dance", "Sket Dance", "9 4 5 0 6 7 9 3 4 5 3 0 1 3 8 6 5", "leader"],
  ["Yoshimori Sumimura", "yoshimori|kekkaishi", "Kekkaishi", "6 7 4 0 6 9 8 6 6 6 4 0 1 6 5 3 5", "chef"],
  ["Bobobo-bo Bo-bobo", "bobobo|bo bobo|bobobo bo bo bobo", "Bobobo-bo Bo-bobo", "10 8 1 1 8 7 6 4 6 6 1 3 0 5 9 4 3"],
  ["Kumiko Yamaguchi", "yankumi|kumiko yamaguchi|gokusen", "Gokusen", "8 9 4 0 6 10 10 2 5 7 4 3 1 6 8 4 4", "teacher|hero"],
  ["Yukino Miyazawa", "yukino miyazawa|kare kano|kareshi kanojo", "Entre elle et lui|His and Her Circumstances|Kare Kano", "6 3 9 1 4 6 6 4 4 5 6 0 2 7 6 8 3"],
  // Grandes séries : personnages principaux manquants
  ["Kin'emon", "kinemon|kin emon|kinemon wano", "One Piece", "6 7 6 0 5 9 8 1 4 6 1 2 2 5 7 6 6", "leader"],
  ["Carrot", "carrot|carrot minks", "One Piece", "7 7 4 0 6 8 9 1 7 9 9 2 1 4 8 3 3", "friend"],
  ["Sai (Naruto)", "sai naruto|sai racine", "Naruto", "5 6 7 1 4 6 5 1 2 7 2 2 1 2 5 6 4"],
  ["Asuma Sarutobi", "asuma|asuma sarutobi", "Naruto", "5 7 7 0 2 9 8 4 3 7 2 2 2 3 4 6 8", "teacher|doomed"],
  ["Kabuto Yakushi", "kabuto|kabuto yakushi", "Naruto", "2 7 9 8 1 6 2 1 2 6 1 7 2 4 6 10 5"],
  ["Hashirama Senju", "hashirama|hashirama senju|premier hokage|first hokage", "Naruto", "7 10 7 0 4 10 10 2 4 8 2 2 5 2 7 5 4", "leader"],
  ["Tobirama Senju", "tobirama|tobirama senju|deuxieme hokage|second hokage", "Naruto", "2 9 9 2 1 9 5 1 2 10 1 4 4 6 4 8 3", "leader"],
  ["Pan", "pan dragon ball|pan son", "Dragon Ball", "6 7 4 0 4 9 7 2 6 7 8 0 3 6 7 4 3"],
  ["Cooler", "cooler|coola", "Dragon Ball", "2 9 7 9 1 7 0 2 2 9 0 7 7 8 4 7 6"],
  ["Babidi", "babidi|babidi le sorcier", "Dragon Ball", "4 2 7 9 3 2 0 3 3 2 0 6 3 9 7 8 9"],
  ["Gotenks", "gotenks", "Dragon Ball", "9 9 3 1 6 9 5 4 6 9 5 1 1 6 10 4 4"],
  ["Soi Fon", "soi fon|sui feng|soifon", "Bleach", "2 8 7 3 1 8 3 1 2 10 4 5 4 9 3 6 4", "speedster"],
  ["Sajin Komamura", "komamura|sajin komamura", "Bleach", "2 9 6 0 1 9 8 1 3 5 3 4 2 4 3 3 6"],
  ["Nelliel Tu Odelschwanck", "nel|nelliel|nel tu", "Bleach", "8 9 6 0 7 8 9 2 4 7 9 1 0 2 8 3 5", "friend"],
  ["Kaname Tosen", "tosen|kaname tosen", "Bleach", "1 8 8 7 0 7 3 1 2 7 1 6 2 6 5 7 5"],
  ["Kyoka Jiro", "jiro|kyoka jiro|earphone jack", "My Hero Academia", "6 5 7 0 2 7 7 2 3 6 6 0 2 5 5 5 3"],
  ["Twice", "twice|jin bubaigawara", "My Hero Academia", "9 6 4 6 6 7 6 2 4 6 2 4 0 6 9 4 9", "doomed"],
  ["Hitoshi Shinso", "shinso|hitoshi shinso", "My Hero Academia", "3 4 8 1 2 7 6 3 3 5 3 3 1 4 3 8 6"],
  ["Eri (My Hero Academia)", "eri mha|eri my hero academia", "My Hero Academia", "2 1 3 0 3 4 8 1 3 2 10 1 0 1 1 1 9", "survivor"],
  ["Tamayo", "tamayo", "Demon Slayer", "2 3 10 0 1 7 8 1 1 4 5 2 3 3 4 7 8"],
  ["Daki", "daki|ume|gyutaro et daki", "Demon Slayer", "3 7 4 9 3 6 0 2 5 7 4 7 6 10 7 5 6", "doomed"],
  ["Yoriichi Tsugikuni", "yoriichi|yoriichi tsugikuni", "Demon Slayer", "1 10 9 0 1 10 9 1 2 10 2 3 2 1 2 4 8"],
  ["Kagaya Ubuyashiki", "kagaya|ubuyashiki|oyakata sama", "Demon Slayer", "2 1 9 0 1 9 10 0 1 1 3 2 6 0 4 8 9", "leader|doomed"],
  ["Kinji Hakari", "hakari|kinji hakari", "Jujutsu Kaisen", "8 9 5 1 3 9 6 3 4 8 2 3 1 5 8 6 4"],
  ["Yuki Tsukumo", "yuki tsukumo", "Jujutsu Kaisen", "7 10 8 1 2 9 6 6 4 8 3 2 2 3 7 6 5", "doomed"],
  ["Neferpitou", "pitou|neferpitou", "Hunter x Hunter", "6 9 6 8 2 8 3 3 3 10 7 9 0 4 4 6 5", "doomed"],
  ["Alluka Zoldyck", "alluka|alluka zoldyck|nanika", "Hunter x Hunter", "4 10 4 1 2 4 9 1 6 3 10 6 9 1 4 2 8"],
  ["Olivier Mira Armstrong", "olivier armstrong|olivier mira armstrong", "Fullmetal Alchemist", "2 9 8 3 0 10 3 1 2 8 1 6 8 9 5 8 2", "leader"],
  ["Mei Chang", "mei chang|may chang", "Fullmetal Alchemist", "7 5 7 0 6 7 8 1 5 7 8 0 1 5 7 5 6"],
  ["Gabi Braun", "gabi|gabi braun", "L'Attaque des Titans|Attack on Titan|Ataque a los titanes", "3 4 6 6 3 9 4 1 3 8 5 2 1 8 6 6 5"],
  ["Kenny Ackerman", "kenny|kenny ackerman|kenny l'eventreur", "L'Attaque des Titans|Attack on Titan|Ataque a los titanes", "6 9 6 8 1 8 2 3 3 9 0 8 3 7 6 8 6", "doomed"],
  ["Caesar Zeppeli", "caesar|caesar zeppeli", "JoJo's Bizarre Adventure", "6 7 7 0 2 9 7 2 3 7 2 1 2 6 7 6 8", "doomed"],
  ["Narancia Ghirga", "narancia|narancia ghirga", "JoJo's Bizarre Adventure", "7 6 2 2 6 8 7 3 5 7 5 2 0 7 7 3 9", "doomed"],
  ["Juvia Lockser", "juvia|juvia lockser", "Fairy Tail", "6 7 5 0 5 7 8 1 3 6 7 2 1 5 7 3 4"],
  ["Levy McGarden", "levy|levy mcgarden", "Fairy Tail", "4 3 9 0 3 6 8 1 3 4 8 0 1 3 7 5 4"],
  ["Laxus Dreyar", "laxus|laxus dreyar", "Fairy Tail", "3 10 6 3 1 8 5 3 4 9 1 4 3 7 4 4 4"],
  ["Mirajane Strauss", "mirajane|mira jane|mirajane strauss", "Fairy Tail", "6 9 6 1 2 8 9 1 4 7 8 4 2 3 7 5 3"],
  ["Zeref Dragneel", "zeref|zeref dragneel", "Fairy Tail", "1 10 10 8 1 5 3 2 2 7 4 8 3 4 4 7 10", "doomed"],
  ["Chibiusa", "chibiusa|chibi usa|sailor chibi moon", "Sailor Moon", "7 3 4 1 6 6 7 3 6 5 9 0 5 7 7 4 4"],
  ["Sailor Pluto", "sailor pluto|setsuna meio", "Sailor Moon", "1 6 9 0 0 8 7 1 2 5 4 3 3 2 3 6 7"],
  ["Sailor Uranus", "sailor uranus|haruka tenoh|haruka tenou", "Sailor Moon", "3 9 7 1 1 9 5 1 3 10 4 3 6 5 4 6 3", "speedster"],
  ["Professeur Agasa", "agasa|professeur agasa|hiroshi agasa", "Détective Conan|Case Closed|Detective Conan", "6 2 9 0 6 4 9 3 7 2 4 0 4 1 6 3 6"],
  ["Toru Amuro", "toru amuro|bourbon|rei furuya", "Détective Conan|Case Closed|Detective Conan", "4 8 10 2 1 8 6 1 3 8 3 2 3 4 5 10 3", "chef"],
  ["Sonoko Suzuki", "sonoko|sonoko suzuki", "Détective Conan|Case Closed|Detective Conan", "8 2 4 0 6 4 7 3 5 4 5 0 10 5 9 3 4"],
  // Personnages manquants de grandes séries déjà présentes
  ["Kuina", "kuina|kuina one piece", "One Piece|One Piece|One Piece", "3 6 7 0 2 9 7 1 2 7 6 0 1 6 4 4 9", "doomed"],
  ["Mr. 3", "mr 3|galdino|monsieur 3", "One Piece|One Piece|One Piece", "6 3 8 6 6 3 4 3 3 4 1 1 2 5 7 9 7", "survivor"],
  ["Bellamy", "bellamy|bellamy la hyene|bellamy the hyena", "One Piece|One Piece|One Piece", "4 7 3 6 4 7 3 3 4 7 1 4 2 8 6 4 8"],
  ["Kimimaro", "kimimaro|kimimaro kaguya", "Naruto|Naruto|Naruto", "1 8 6 6 1 9 2 1 1 8 3 7 0 3 2 4 9", "doomed"],
  ["Zetsu", "zetsu|zetsu noir|black zetsu", "Naruto|Naruto|Naruto", "3 5 8 9 1 4 0 2 4 6 0 8 0 3 5 10 2"],
  ["Mei Terumi", "mei terumi|mizukage", "Naruto|Naruto|Naruto", "6 8 8 1 3 8 6 2 3 6 4 3 4 6 6 6 5", "leader"],
  ["Maître Kaio", "kaio|maitre kaio|king kai|kaio du nord", "Dragon Ball|Dragon Ball|Dragon Ball", "9 5 7 0 4 4 7 3 4 3 4 0 1 3 8 5 6", "teacher"],
  ["Zarbon", "zarbon", "Dragon Ball|Dragon Ball|Dragon Ball", "2 7 6 7 2 5 1 2 3 7 1 6 3 6 5 6 6"],
  ["Uub", "uub|oob", "Dragon Ball|Dragon Ball|Dragon Ball", "4 8 4 0 3 7 7 2 5 7 6 0 0 3 2 2 3"],
  ["Ikkaku Madarame", "ikkaku|ikkaku madarame", "Bleach|Bleach|Bleach", "6 8 3 3 4 9 4 3 4 7 1 4 1 7 6 3 5"],
  ["Momo Hinamori", "hinamori|momo hinamori", "Bleach|Bleach|Bleach", "3 5 6 0 4 6 8 2 3 5 7 0 2 3 5 2 9"],
  ["Shinji Hirako", "shinji hirako|hirako", "Bleach|Bleach|Bleach", "8 8 8 1 2 7 5 6 3 8 2 3 2 4 7 8 4"],
  ["Mina Ashido", "mina ashido|pinky", "My Hero Academia|My Hero Academia|My Hero Academia", "8 6 4 0 4 7 8 2 4 7 6 0 2 2 8 3 3", "dancer"],
  ["Kurogiri", "kurogiri", "My Hero Academia|My Hero Academia|My Hero Academia", "2 5 7 7 1 5 2 2 2 8 0 6 2 2 4 7 6"],
  ["Best Jeanist", "best jeanist|tsunagu hakamada", "My Hero Academia|My Hero Academia|My Hero Academia", "3 7 8 0 1 8 6 1 2 6 2 1 6 5 4 6 6"],
  ["Gyutaro", "gyutaro", "Demon Slayer|Demon Slayer|Demon Slayer", "2 8 5 9 2 6 1 4 4 9 0 9 0 9 6 7 10", "doomed"],
  ["Kanae Kocho", "kanae|kanae kocho", "Demon Slayer|Demon Slayer|Demon Slayer", "5 7 7 0 2 8 10 1 3 7 7 0 3 1 5 4 9", "doomed"],
  ["Jogo", "jogo", "Jujutsu Kaisen|Jujutsu Kaisen|Jujutsu Kaisen", "3 9 6 9 3 8 2 3 4 7 1 7 0 9 6 4 8", "doomed"],
  ["Mei Mei", "mei mei|meimei", "Jujutsu Kaisen|Jujutsu Kaisen|Jujutsu Kaisen", "4 7 8 6 1 6 2 2 3 6 3 3 9 4 4 9 3"],
  ["Naoya Zenin", "naoya|naoya zenin", "Jujutsu Kaisen|Jujutsu Kaisen|Jujutsu Kaisen", "3 7 6 9 2 6 0 3 3 9 1 4 8 8 7 6 7", "speedster|doomed"],
  ["Silva Zoldyck", "silva|silva zoldyck", "Hunter x Hunter|Hunter x Hunter|Hunter x Hunter", "2 9 8 5 1 8 4 2 3 8 1 7 9 3 3 8 2"],
  ["Uvogin", "uvogin|uvo", "Hunter x Hunter|Hunter x Hunter|Hunter x Hunter", "5 10 2 8 4 9 3 3 7 7 1 8 1 8 6 2 9", "doomed"],
  ["Tonpa", "tonpa|tompa", "Hunter x Hunter|Hunter x Hunter|Hunter x Hunter", "5 2 4 6 6 1 1 4 4 3 1 1 1 4 8 7 8"],
  ["Shou Tucker", "shou tucker|tucker", "Fullmetal Alchemist|Fullmetal Alchemist|Fullmetal Alchemist", "1 2 8 10 2 1 0 2 2 2 0 9 2 5 4 6 7", "doomed"],
  ["Solf J. Kimblee", "kimblee|solf j kimblee", "Fullmetal Alchemist|Fullmetal Alchemist|Fullmetal Alchemist", "5 7 8 9 1 7 1 2 3 6 1 8 2 4 7 8 4"],
  ["Sloth", "sloth|paresse fma", "Fullmetal Alchemist|Fullmetal Alchemist|Fullmetal Alchemist", "2 10 1 7 6 4 1 10 5 9 1 7 0 2 2 1 4"],
  ["Pieck Finger", "pieck", "L'Attaque des Titans|Attack on Titan|Ataque a los titanes", "6 6 8 3 2 7 7 7 3 4 6 4 2 1 6 8 4"],
  ["Grisha Jäger", "grisha|grisha yeager|grisha jager", "L'Attaque des Titans|Attack on Titan|Ataque a los titanes", "2 5 8 5 2 8 6 1 3 4 1 3 3 5 4 6 9", "doomed"],
  ["Floch Forster", "floch", "L'Attaque des Titans|Attack on Titan|Ataque a los titanes", "3 5 5 7 3 6 2 2 3 5 1 3 1 7 7 5 7", "doomed"],
  ["Noriaki Kakyoin", "kakyoin|noriaki kakyoin", "JoJo's Bizarre Adventure|JoJo's Bizarre Adventure|JoJo's Bizarre Adventure", "5 6 8 1 2 8 6 1 7 6 3 2 2 3 4 7 8", "doomed"],
  ["Mohammed Avdol", "avdol|mohammed avdol", "JoJo's Bizarre Adventure|JoJo's Bizarre Adventure|JoJo's Bizarre Adventure", "4 7 7 0 2 8 7 1 3 5 1 3 3 4 5 6 8", "doomed"],
  ["Iggy", "iggy|iggy jojo", "JoJo's Bizarre Adventure|JoJo's Bizarre Adventure|JoJo's Bizarre Adventure", "7 6 7 2 3 7 3 8 8 8 4 3 0 7 0 6 8", "doomed|glutton"],
  ["Guido Mista", "mista|guido mista", "JoJo's Bizarre Adventure|JoJo's Bizarre Adventure|JoJo's Bizarre Adventure", "8 5 5 2 6 8 6 3 5 6 2 2 1 4 7 4 6"],
  ["Enrico Pucci", "pucci|enrico pucci", "JoJo's Bizarre Adventure|JoJo's Bizarre Adventure|JoJo's Bizarre Adventure", "2 7 8 9 1 6 2 1 2 9 0 7 3 5 6 9 6"],
  ["Jellal Fernandes", "jellal|jellal fernandes|mystogan", "Fairy Tail|Fairy Tail|Fairy Tail", "3 9 8 6 2 8 6 1 2 8 3 4 2 4 4 7 8"],
  ["Elfman Strauss", "elfman|elfman strauss", "Fairy Tail|Fairy Tail|Fairy Tail", "6 9 3 0 6 8 8 2 5 5 2 3 2 5 8 1 5"],
  ["Charle", "charle|carla|charles fairy tail", "Fairy Tail|Fairy Tail|Fairy Tail", "5 3 7 0 2 6 7 2 3 7 9 0 1 6 6 4 4"],
  ["Kotaro Katsura", "katsura|kotaro katsura|zura", "Gintama|Gintama|Gintama", "9 6 6 1 7 8 6 2 5 7 2 0 1 2 8 6 6", "leader"],
  ["Sadaharu", "sadaharu", "Gintama|Gintama|Gintama", "6 9 1 0 6 6 5 6 9 7 8 3 0 4 0 1 2", "glutton"],
  ["Kikyo", "kikyo", "Inuyasha|Inuyasha|Inuyasha", "1 7 8 3 1 8 6 1 2 6 4 5 1 5 3 6 10", "doomed"],
  ["Teru Mikami", "mikami|teru mikami|x kira", "Death Note|Death Note|Death Note", "1 3 8 8 2 5 1 1 1 4 0 6 3 7 3 5 7"],
  ["Franky Franklin", "franky franklin|franky spy x family", "Spy x Family|Spy x Family|Spy x Family", "8 3 7 1 5 4 7 4 4 4 2 0 2 3 8 6 9"],
  ["Yuri Briar", "yuri|yuri briar", "Spy x Family|Spy x Family|Spy x Family", "5 7 5 4 6 6 5 1 3 6 3 3 4 8 6 4 6"],
  // Personnages manquants de grandes séries (semaine du 14 décembre)
  ["Flora (Pokémon)", "may pokemon|haruka pokemon|flora pokemon", "Pokémon|Pokémon|Pokémon", "6 3 5 0 6 6 8 2 8 4 8 0 2 3 7 3 4", "glutton"],
  ["Aurore (Pokémon)", "dawn pokemon|hikari pokemon|aurore pokemon", "Pokémon|Pokémon|Pokémon", "6 3 6 0 5 6 8 1 3 4 8 0 3 4 7 3 4", "dancer"],
  ["Infirmière Joëlle", "nurse joy|infirmiere joelle|enfermera joy", "Pokémon|Pokémon|Pokémon", "3 2 7 0 1 5 10 1 2 3 7 0 3 1 5 2 2", "friend"],
  ["Kazuha Toyama", "kazuha|kazuha toyama", "Détective Conan|Case Closed|Detective Conan", "5 6 6 0 4 7 8 1 3 6 7 0 2 6 7 4 4"],
  ["Vermouth", "vermouth|chris vineyard|sharon vineyard", "Détective Conan|Case Closed|Detective Conan", "3 6 9 8 1 7 3 2 2 6 4 6 8 4 5 10 3"],
  ["Shuichi Akai", "shuichi akai|subaru okiya|silver bullet", "Détective Conan|Case Closed|Detective Conan", "2 8 10 1 1 9 6 1 3 7 2 4 3 3 3 9 4", "hero"],
  ["Sailor Neptune", "michiru kaioh|sailor neptune", "Sailor Moon|Sailor Moon|Sailor Moon", "2 7 8 0 1 8 6 1 2 6 5 2 8 4 4 6 3"],
  ["Sailor Saturn", "hotaru tomoe|sailor saturn", "Sailor Moon|Sailor Moon|Sailor Moon", "2 9 7 0 2 8 8 1 2 4 7 6 3 2 2 3 9", "doomed"],
  ["Artemis", "artemis", "Sailor Moon|Sailor Moon|Sailor Moon", "6 2 7 0 4 5 8 2 3 5 8 0 1 2 6 4 3", "teacher"],
  ["Koga", "koga loup|koga inuyasha|kouga", "Inuyasha|Inuyasha|Inuyasha", "6 7 4 2 4 8 5 2 4 10 3 2 1 8 6 3 4", "speedster|leader"],
  ["Kirara", "kirara chat demon", "Inuyasha|Inuyasha|Inuyasha", "1 8 4 0 1 8 8 2 3 8 9 3 0 2 0 2 2", "friend"],
  ["Shampoo", "shampoo|xian pu", "Ranma ½|Ranma ½|Ranma ½", "5 8 5 3 3 7 4 2 4 7 8 1 1 6 6 7 6"],
  ["Ukyo Kuonji", "ukyo|ukyo kuonji", "Ranma ½|Ranma ½|Ranma ½", "6 7 6 1 3 7 7 2 5 6 6 0 3 5 6 5 5", "chef"],
  ["Koenma", "koenma", "Yu Yu Hakusho|Yu Yu Hakusho|Yu Yu Hakusho", "7 2 7 1 4 4 6 5 4 2 6 0 7 6 6 5 5", "leader"],
  ["Botan", "botan", "Yu Yu Hakusho|Yu Yu Hakusho|Yu Yu Hakusho", "8 3 5 0 6 6 9 2 3 6 7 0 2 2 9 3 3"],
  ["Saga des Gémeaux", "saga des gemeaux|gemini saga|saga de geminis", "Saint Seiya|Saint Seiya|Saint Seiya", "1 10 9 9 1 8 5 1 2 8 2 8 5 7 5 9 6", "doomed"],
  ["Shaka de la Vierge", "shaka de la vierge|virgo shaka|shaka de virgo", "Saint Seiya|Saint Seiya|Saint Seiya", "1 10 10 2 0 8 6 3 1 7 3 6 3 4 4 7 2", "teacher"],
  ["Haruko Akagi", "haruko|haruko akagi", "Slam Dunk|Slam Dunk|Slam Dunk", "5 2 5 0 6 5 9 1 3 4 8 0 2 1 6 2 3"],
  ["Shintaro Midorima", "midorima|shintaro midorima", "Kuroko's Basket|Kuroko's Basket|Kuroko's Basket", "4 6 8 0 2 7 5 1 3 6 3 1 4 6 4 5 4"],
  ["Daiki Aomine", "aomine|daiki aomine", "Kuroko's Basket|Kuroko's Basket|Kuroko's Basket", "4 8 5 2 1 7 3 9 5 10 2 3 2 8 4 5 3", "speedster"],
  ["Himeno", "himeno chainsaw man", "Chainsaw Man|Chainsaw Man|Chainsaw Man", "6 5 6 1 3 7 6 4 4 5 5 2 2 3 7 5 9", "doomed"],
  ["Hideyoshi Nagachika", "hide nagachika|hideyoshi nagachika|hide tokyo ghoul", "Tokyo Ghoul|Tokyo Ghoul|Tokyo Ghoul", "8 3 8 0 3 9 10 3 5 5 5 0 2 1 8 8 9", "friend|doomed"],
  ["Mereoleona Vermillion", "mereoleona", "Black Clover|Black Clover|Black Clover", "3 10 5 1 2 10 4 2 6 8 1 6 8 10 5 3 2"],
  ["Secre Swallowtail", "secre|nero black clover", "Black Clover|Black Clover|Black Clover", "3 4 8 0 2 7 8 1 4 6 9 0 2 3 3 6 7"],
  ["Ryusui Nanami", "ryusui|ryusui nanami", "Dr. Stone|Dr. Stone|Dr. Stone", "8 5 8 1 2 8 6 1 5 5 2 0 10 4 8 7 2", "leader"],
  ["Suika", "suika", "Dr. Stone|Dr. Stone|Dr. Stone", "6 2 5 0 6 7 9 1 4 5 10 0 0 1 6 5 4"],
  ["Sœur Krone", "sister krone|soeur krone|hermana krone", "The Promised Neverland|The Promised Neverland|The Promised Neverland", "3 7 7 7 2 6 2 2 4 5 1 6 1 8 7 7 9", "doomed"],
  ["Fubuki", "fubuki|blizzard of hell", "One Punch Man|One Punch Man|One Punch Man", "3 7 6 3 2 7 5 2 3 5 6 2 5 8 5 6 5", "leader"],
  ["Metal Bat", "metal bat|bad", "One Punch Man|One Punch Man|One Punch Man", "4 8 3 1 3 10 6 2 3 6 2 4 2 8 4 2 4"],
  ["Sein (Frieren)", "sein frieren", "Frieren|Frieren|Frieren", "5 3 7 0 3 5 7 5 5 3 3 0 1 3 5 4 5"],
  ["Zodd", "nosferatu zodd|zodd l immortel", "Berserk|Berserk|Berserk", "1 10 5 7 1 10 1 2 4 8 0 9 1 7 3 3 2"],
  ["Kallen Kozuki", "kallen|kallen stadtfeld", "Code Geass|Code Geass|Code Geass", "3 8 7 1 2 9 7 1 3 8 5 1 6 6 4 5 6"],
  ["Kaworu Nagisa", "kaworu|kaworu nagisa", "Neon Genesis Evangelion|Neon Genesis Evangelion|Neon Genesis Evangelion", "3 8 9 3 1 7 9 2 2 6 5 3 2 1 6 5 10", "doomed"],
  ["Vicious", "vicious cowboy bebop", "Cowboy Bebop|Cowboy Bebop|Cowboy Bebop", "0 8 7 9 1 7 0 1 2 8 1 8 4 7 2 8 4"],
  ["Mai Valentine", "mai valentine|mai kujaku", "Yu-Gi-Oh!|Yu-Gi-Oh!|Yu-Gi-Oh!", "4 3 7 4 2 7 5 2 3 5 6 0 4 6 6 7 4"],
  ["Bakura", "bakura|ryo bakura|yami bakura", "Yu-Gi-Oh!|Yu-Gi-Oh!|Yu-Gi-Oh!", "2 4 8 9 2 6 2 2 3 5 4 9 2 7 6 9 5"],
  ["Medusa (Soul Eater)", "medusa gorgon|medusa soul eater", "Soul Eater|Soul Eater|Soul Eater", "2 7 9 10 1 6 0 2 2 6 3 9 3 5 6 10 4"],
  ["Crona", "crona", "Soul Eater|Soul Eater|Soul Eater", "2 7 3 4 7 3 4 3 2 5 5 6 0 4 2 1 9", "doomed"],
  ["Merlin (Seven Deadly Sins)", "merlin seven deadly sins|merlin peche de gourmandise", "Seven Deadly Sins|Seven Deadly Sins|Seven Deadly Sins", "4 8 10 4 1 7 4 3 3 7 5 3 6 3 5 10 2"],
  ["Gowther", "gowther", "Seven Deadly Sins|Seven Deadly Sins|Seven Deadly Sins", "4 7 9 3 3 6 5 3 2 6 5 3 1 1 6 7 5"],
  ["Keisuke Baji", "baji|keisuke baji", "Tokyo Revengers|Tokyo Revengers|Tokyo Revengers", "5 8 2 2 4 9 7 3 6 7 4 3 1 8 5 3 8", "doomed"],
  ["Chifuyu Matsuno", "chifuyu|chifuyu matsuno", "Tokyo Revengers|Tokyo Revengers|Tokyo Revengers", "5 6 6 0 3 8 8 2 4 6 5 1 1 5 6 5 5", "friend"],
  ["Ram (Re:Zero)", "ram re zero|ram oni", "Re:Zero|Re:Zero|Re:Zero", "5 7 6 2 2 7 4 6 3 7 7 2 2 8 6 6 6"],
  ["Beatrice", "beatrice|betty re zero", "Re:Zero|Re:Zero|Re:Zero", "5 6 9 1 2 5 5 6 4 4 9 1 2 9 6 4 5"],
  // Personnages manquants de séries déjà présentes (semaine du 21 décembre)
  ["Kawaki", "kawaki", "Boruto|Boruto|Boruto", "2 9 6 4 2 8 5 2 3 8 3 6 0 8 3 5 9", "survivor"],
  ["Himawari Uzumaki", "himawari|himawari uzumaki", "Boruto|Boruto|Boruto", "5 6 4 0 3 6 9 2 5 5 10 1 3 3 5 2 3"],
  ["Kaku", "kaku|kaku cp9", "One Piece|One Piece|One Piece", "5 8 6 5 2 7 3 2 3 8 2 4 3 4 4 6 4"],
  ["Dr Hiluluk", "hiluluk|hiriluk|dr hiluluk|docteur hiluluk", "One Piece|One Piece|One Piece", "8 2 3 0 9 8 10 2 4 2 2 1 0 2 8 2 10", "doomed"],
  ["Kukaku Shiba", "kukaku|kukaku shiba", "Bleach|Bleach|Bleach", "6 7 6 1 3 8 5 2 4 6 3 2 4 9 7 5 4"],
  ["Coyote Starrk", "starrk|coyote starrk", "Bleach|Bleach|Bleach", "3 9 7 3 1 6 5 10 3 8 2 3 1 1 2 6 7", "doomed"],
  ["Dabura", "dabura", "Dragon Ball|Dragon Ball|Dragon Ball", "4 8 6 9 2 7 1 2 3 7 0 7 3 7 4 7 6"],
  ["Caulifla", "caulifla", "Dragon Ball|Dragon Ball|Dragon Ball", "5 9 4 2 4 9 4 3 5 8 4 2 1 8 6 3 3"],
  ["Mirko", "mirko|rumi usagiyama", "My Hero Academia|My Hero Academia|My Hero Academia", "5 9 4 0 2 10 6 1 4 9 3 3 3 7 5 3 6", "hero"],
  ["Gran Torino", "gran torino", "My Hero Academia|My Hero Academia|My Hero Academia", "6 7 7 0 4 8 6 3 8 9 2 2 2 5 5 6 4", "teacher"],
  ["Gyokko", "gyokko", "Demon Slayer|Demon Slayer|Demon Slayer", "4 7 6 9 3 4 0 2 2 6 0 9 1 8 7 6 8", "doomed"],
  ["Hantengu", "hantengu", "Demon Slayer|Demon Slayer|Demon Slayer", "2 8 6 9 3 2 0 2 2 7 0 9 1 7 6 8 8", "doomed"],
  ["Daichi Sawamura", "daichi|daichi sawamura", "Haikyu!!|Haikyu!!|Haikyu!!", "4 6 7 0 2 7 8 1 4 5 3 3 1 5 4 5 3", "leader"],
  ["Asahi Azumane", "asahi|asahi azumane", "Haikyu!!|Haikyu!!|Haikyu!!", "4 8 5 0 4 5 8 2 4 5 4 2 1 1 3 2 5"],
  ["Koshi Sugawara", "sugawara|koshi sugawara|suga", "Haikyu!!|Haikyu!!|Haikyu!!", "6 4 7 0 2 6 9 1 4 5 5 0 1 2 6 6 3", "friend"],
  ["Hyoma Chigiri", "chigiri|hyoma chigiri", "Blue Lock|Blue Lock|Blue Lock", "3 5 6 1 2 6 5 2 3 10 6 0 2 6 3 5 6", "speedster"],
  ["Rensuke Kunigami", "kunigami|rensuke kunigami", "Blue Lock|Blue Lock|Blue Lock", "3 9 5 1 2 8 8 1 4 7 3 2 1 4 4 3 7", "hero"],
  ["Becky Blackbell", "becky|becky blackbell", "Spy x Family|Spy x Family|Spy x Family", "7 1 4 1 4 5 7 3 5 3 8 0 10 6 8 5 2"],
  ["Kishibe", "kishibe", "Chainsaw Man|Chainsaw Man|Chainsaw Man", "5 9 8 3 2 8 3 4 3 8 0 5 2 5 3 9 6", "teacher"],
  ["Angel Devil", "angel devil|diable ange", "Chainsaw Man|Chainsaw Man|Chainsaw Man", "3 3 5 2 3 4 5 9 4 3 7 1 0 6 4 3 9", "doomed"],
  ["Aira Shiratori", "aira|aira shiratori", "Dandadan|Dandadan|Dandadan", "6 5 4 1 6 6 6 2 3 5 7 0 3 6 7 3 6"],
  ["Jiji (Dandadan)", "jiji dandadan|jin enjoji", "Dandadan|Dandadan|Dandadan", "7 7 5 0 5 7 8 3 6 6 5 1 1 3 7 4 7"],
  ["Gen Narumi", "gen narumi|narumi kaiju", "Kaiju n°8|Kaiju No. 8|Kaiju No. 8", "7 9 7 1 6 7 4 8 3 9 2 3 2 7 6 6 3"],
  ["Akane Kurokawa", "akane kurokawa", "Oshi no Ko|Oshi no Ko|Oshi no Ko", "3 3 9 0 3 6 7 1 3 4 6 2 2 3 4 8 7"],
  ["MEM-cho", "mem cho|memcho", "Oshi no Ko|Oshi no Ko|Oshi no Ko", "7 2 6 0 4 5 8 2 4 4 7 0 3 2 8 6 4"],
  ["Einar", "einar", "Vinland Saga|Vinland Saga|Vinland Saga", "4 7 5 0 3 7 8 1 5 5 2 1 0 6 4 3 9", "survivor"],
  ["Ten (Kingdom)", "ten kingdom|karyo ten", "Kingdom|Kingdom|Kingdom", "8 2 7 0 6 5 8 2 7 4 8 0 1 4 9 6 4"],
  ["Kyou Kai", "kyou kai|kyoukai", "Kingdom|Kingdom|Kingdom", "2 7 6 1 2 9 6 1 3 9 4 4 1 5 2 6 6"],
  ["Toshizo Hijikata (Golden Kamuy)", "toshizo hijikata|hijikata golden kamuy", "Golden Kamuy|Golden Kamuy|Golden Kamuy", "3 8 9 5 1 9 3 1 3 6 0 6 3 5 4 9 3", "leader|survivor"],
  ["Lieutenant Tsurumi", "tsurumi|lieutenant tsurumi", "Golden Kamuy|Golden Kamuy|Golden Kamuy", "7 7 10 9 2 8 2 2 4 6 0 9 2 7 8 10 4", "leader"],
  ["Kaede Kayano", "kayano|kaede kayano|akari yukimura", "Assassination Classroom|Assassination Classroom|Assassination Classroom", "6 5 7 3 3 7 7 2 6 6 7 2 2 4 6 9 7"],
  ["Tadaomi Karasuma", "karasuma|tadaomi karasuma", "Assassination Classroom|Assassination Classroom|Assassination Classroom", "2 9 8 0 2 8 7 1 3 8 1 3 4 4 2 6 3", "teacher"],
  ["Shigure Soma", "shigure|shigure soma", "Fruits Basket|Fruits Basket|Fruits Basket", "7 5 8 4 3 4 5 7 4 4 4 1 6 3 7 9 3"],
  ["Akito Soma", "akito soma", "Fruits Basket|Fruits Basket|Fruits Basket", "2 3 6 7 2 3 2 4 2 3 3 5 9 10 5 7 9", "doomed"],
  ["Megumi Tadokoro", "megumi tadokoro|tadokoro", "Food Wars!|Food Wars!|Food Wars!", "3 3 6 0 7 5 10 2 5 3 8 0 1 1 3 2 6", "chef"],
  ["Ren Tao", "ren tao|len tao", "Shaman King|Shaman King|Shaman King", "3 8 7 4 2 8 4 1 3 7 3 4 8 8 4 5 3"],
  ["Horohoro", "horohoro|horo horo|horokeu usui", "Shaman King|Shaman King|Shaman King", "7 6 3 0 6 7 7 4 7 6 3 0 1 5 8 2 6"],
  ["Hidetoshi Dekisugi", "dekisugi|hidetoshi dekisugi", "Doraemon|Doraemon|Doraemon", "3 3 10 0 1 6 9 1 3 5 4 0 4 1 5 3 1"],
  ["Mammouth (Umibozu)", "umibozu|mammouth|falcon", "Nicky Larson|City Hunter|City Hunter", "4 10 6 0 4 8 7 2 4 5 1 6 3 5 2 5 3"],
  ["Julia (Ken le survivant)", "yuria|julia hokuto", "Ken le survivant|Fist of the North Star|El puño de la Estrella del Norte", "2 2 6 0 1 8 10 1 2 2 5 0 3 1 3 3 9", "doomed"],
  ["Shin (Ken le survivant)", "shin hokuto|shin nanto", "Ken le survivant|Fist of the North Star|El puño de la Estrella del Norte", "1 8 6 8 1 6 2 2 3 7 1 6 6 8 5 6 7", "doomed"],
  ["Ichiro Miyata", "miyata|ichiro miyata", "Hajime no Ippo|Hajime no Ippo|Hajime no Ippo", "2 7 7 0 1 8 5 1 2 9 3 1 2 5 2 6 5"],
  ["Megumi Takani", "megumi takani|takani", "Kenshin le vagabond|Rurouni Kenshin|Rurouni Kenshin", "6 2 9 1 2 6 7 1 3 4 4 0 2 6 7 7 6"],
  ["Aoshi Shinomori", "aoshi|aoshi shinomori", "Kenshin le vagabond|Rurouni Kenshin|Rurouni Kenshin", "1 8 8 4 1 8 3 1 2 9 1 5 2 6 2 8 5", "leader"],
  ["Yukito Tsukishiro", "yukito|yukito tsukishiro|yue", "Card Captor Sakura|Cardcaptor Sakura|Sakura, cazadora de cartas", "4 4 6 0 3 5 9 3 10 4 6 0 2 1 4 3 4", "glutton"],
];
