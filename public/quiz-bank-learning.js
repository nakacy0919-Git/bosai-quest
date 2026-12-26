// Original scenario-based learning set. All language versions share the same answer indices.
// Translations are educational drafts; primary references are official Japanese materials.
export const LEARNING_SOURCES={
 stock2026:{name:'農林水産省｜災害時に備えた食品ストックガイド',url:'https://www.maff.go.jp/j/zyukyu/foodstock/chapter02.html'},
 prep2026:{name:'消防庁｜防災に関する質問',url:'https://www.fdma.go.jp/about/question/cat3/'},
 outside2026:{name:'消防庁｜地震にあったら 屋外編',url:'https://www.fdma.go.jp/relocation/bousai_manual/occ/occurrence210.html'},
 tsunami2026:{name:'気象庁｜津波からいのちをまもる',url:'https://www.data.jma.go.jp/sendai/knowledge/kyouiku/eqvol/a_tunami_mamoru_ws.pdf'},
 risk2026:{name:'気象庁｜キキクル',url:'https://www.jma.go.jp/jma/kishou/know/bosai/riskmap.html'},
 alert2026:{name:'気象庁｜防災気象情報と警戒レベル',url:'https://www.jma.go.jp/jma/kishou/know/bosai/alertlevel.html'},
 maps2026:{name:'国土地理院｜ハザードマップポータルサイト',url:'https://disaportal.gsi.go.jp/'},
 signs2026:{name:'国土交通省｜案内用図記号（ピクトグラム）',url:'https://www.mlit.go.jp/sogoseisaku/barrierfree/sosei_barrierfree_tk_000145.html'},
 mapfaq2026:{name:'国土地理院｜ハザードマップの留意点・FAQ',url:'https://disaportal.gsi.go.jp/hazardmapportal/hazardmap/faq/faq.html'},
 plain2026:{name:'出入国在留管理庁・文化庁｜やさしい日本語ガイドライン',url:'https://www.moj.go.jp/isa/support/portal/plainjapanese_guideline.html?lang=ja'},
 shelter2026:{name:'防災情報｜避難所の生活環境対策（令和6年12月改定資料）',url:'https://www.bousai.go.jp/taisaku/hinanjo/'},
 health2026:{name:'厚生労働省｜災害時における健康管理',url:'https://www.mhlw.go.jp/stf/seisakunitsuite/bunya/tiiki/saigai_00001.html'},
 infection2026:{name:'厚生労働省｜避難所での感染症対策',url:'https://www.mhlw.go.jp/stf/newpage_00346.html'},
 food2026:{name:'農林水産省｜災害時のために、備えていますか？',url:'https://www.maff.go.jp/j/syokuiku/plan/4_plan/togo/html/part8.html'},
 volunteer2026:{name:'防災情報｜災害ボランティアセンター',url:'https://www.bousai.go.jp/kyoiku/bousai-vol/saigaivc.html'}
};
// Lines: topic, difficulty, source, visual; then JP, EN, ZH, PT, VI.
// Six fields per language: question, correct option, three distractors, explanation.
const data=`
prepare basic stock2026 stock
{図|ず}は{食品|しょくひん}のストック。{古|ふる}いものを{食|た}べた{後|あと}は？~{食|た}べた{分|ぶん}を{買|か}い{足|た}す~{全部|ぜんぶ}{捨|す}てる~{期限|きげん}を{見|み}ない~{新|あたら}しいものから{使|つか}う~{普段|ふだん}から{使|つか}いながら{補充|ほじゅう}すると{備蓄|びちく}を{続|つづ}けやすい。
The picture shows food supplies. What should you do after using the oldest items?~Replace what you used~Throw everything away~Ignore expiry dates~Use the newest items first~Replace supplies as you use them to maintain an emergency stock.
图中是储备食品。吃完较早购买的食品后该怎么做？~补充用掉的食品~全部丢弃~不看保质期~先吃新买的~日常食用并及时补充，能持续保持应急储备。
A imagem mostra alimentos guardados. O que fazer após usar os mais antigos?~Repor o que foi usado~Jogar tudo fora~Ignorar a validade~Usar primeiro os mais novos~Consumir e repor regularmente mantém a reserva de emergência.
Hình cho thấy thực phẩm dự trữ. Sau khi dùng đồ cũ nhất, nên làm gì?~Mua bù phần đã dùng~Vứt bỏ tất cả~Bỏ qua hạn dùng~Dùng đồ mới trước~Dùng rồi bổ sung thường xuyên giúp duy trì dự trữ khẩn cấp.
prepare basic prep2026 -
{学校|がっこう}で{防災訓練|ぼうさいくんれん}をする{理由|りゆう}は？~{実際|じっさい}に{安全|あんぜん}な{行動|こうどう}を{練習|れんしゅう}する~{授業|じゅぎょう}を{休|やす}む~{速|はや}く{走|はし}る{競争|きょうそう}をする~{誰|だれ}が{強|つよ}いか{決|き}める~{避難経路|ひなんけいろ}や{役割|やくわり}を{事前|じぜん}に{確認|かくにん}すると、{急|きゅう}な{災害|さいがい}でも{行動|こうどう}しやすい。
Why do schools hold disaster drills?~To practise safe actions~To skip lessons~To race each other~To decide who is strongest~Practising evacuation routes and roles helps people act during emergencies.
学校为什么举行防灾演练？~练习安全行动~不用上课~比赛跑步~决定谁最强~提前练习疏散路线和分工，有助于灾害时行动。
Por que a escola faz simulados de desastre?~Para praticar ações seguras~Para faltar às aulas~Para disputar uma corrida~Para ver quem é mais forte~Praticar rotas de fuga e funções ajuda a agir em emergências.
Vì sao trường học diễn tập phòng chống thiên tai?~Để thực hành hành động an toàn~Để nghỉ học~Để thi chạy~Để xem ai khỏe nhất~Tập trước đường sơ tán và vai trò giúp hành động khi có thiên tai.
prepare advanced food2026 -
{四人|よにん}{家族|かぞく}の{備蓄|びちく}に{乳児|にゅうじ}の{分|ぶん}がない。どう{見直|みなお}す？~{家族|かぞく}それぞれの{必要|ひつよう}なものを{確認|かくにん}する~{大人|おとな}{用|よう}だけ{増|ふ}やす~{飲|の}み{水|みず}をなくす~{全員|ぜんいん}が{同|おな}じ{食事|しょくじ}でよいとする~{年齢|ねんれい}や{健康|けんこう}、{食事|しょくじ}の{条件|じょうけん}に{合|あ}わせ、{人数分|にんずうぶん}を{準備|じゅんび}しよう。
A family of four has no supplies for its baby. What should it change?~Check each family member's needs~Only add adult food~Remove drinking water~Assume everyone eats the same food~Prepare supplies suited to age, health and dietary needs for everyone.
四口之家没有为婴儿储备物资。怎样调整？~确认每位家庭成员的需要~只增加成人食品~不储备饮用水~认为所有人吃一样的食物~按照年龄、健康和饮食条件为每个人准备物资。
Uma família de quatro pessoas não tem reserva para o bebê. O que mudar?~Verificar as necessidades de cada pessoa~Aumentar só alimentos de adultos~Retirar a água potável~Supor que todos comem igual~Prepare reservas conforme a idade, saúde e alimentação de cada pessoa.
Gia đình bốn người chưa dự trữ đồ cho em bé. Nên điều chỉnh thế nào?~Kiểm tra nhu cầu của từng người~Chỉ thêm đồ ăn người lớn~Bỏ nước uống~Cho rằng mọi người ăn giống nhau~Chuẩn bị theo độ tuổi, sức khỏe và nhu cầu ăn uống của từng người.
prepare advanced prep2026 -
{非常持|ひじょうも}ち{出|だ}し{袋|ぶくろ}が{重|おも}くて{運|はこ}べない{家族|かぞく}がいる。どうする？~{本人|ほんにん}と{相談|そうだん}し、{必要品|ひつようひん}を{運|はこ}べる{量|りょう}に{分|わ}ける~{全員|ぜんいん}に{同|おな}じ{重|おも}さを{持|も}たせる~{袋|ふくろ}を{持|も}つことを{強制|きょうせい}する~{備|そな}えをやめる~{実際|じっさい}に{持|も}てるか{試|ため}し、{家族|かぞく}の{役割|やくわり}や{保管場所|ほかんばしょ}も{考|かんが}える。
Someone cannot carry a heavy emergency bag. What is a better plan?~Agree on a manageable load together~Make everyone carry equal weight~Force them to take the bag~Give up preparing~Test what people can carry and plan roles and storage.
有人无法搬动沉重的应急包。怎样安排更好？~一起商量，把必需品分成可携带的重量~让所有人背一样重的包~强迫他们带包~不再准备~实际试一试能携带多少，并考虑分工和存放位置。
Uma pessoa não consegue carregar uma mochila de emergência pesada. O que fazer?~Combinar uma carga que consiga levar~Todos levarem o mesmo peso~Obrigá-la a levar a mochila~Desistir da preparação~Teste a carga e planeje funções e locais de armazenamento.
Có người không mang nổi túi khẩn cấp nặng. Nên làm gì?~Bàn bạc để chia đồ thành phần có thể mang~Bắt mọi người mang cùng trọng lượng~Ép người đó mang túi~Bỏ việc chuẩn bị~Thử sức mang thực tế, phân công và chọn nơi cất đồ.
quake basic outside2026 wall
{地震|じしん}で{図|ず}のような{塀|へい}のそばにいる。どうする？~{塀|へい}から{離|はな}れ、{周囲|しゅうい}の{安全|あんぜん}を{確認|かくにん}する~{塀|へい}によりかかる~{塀|へい}を{手|て}で{押|お}さえる~{塀|へい}の{上|うえ}に{登|のぼ}る~{強|つよ}い{揺|ゆ}れではブロック{塀|べい}などが{倒|たお}れるおそれがある。
An earthquake begins near the wall in the picture. What should you do?~Move away and check your surroundings~Lean against the wall~Hold up the wall~Climb on top~Strong shaking can cause masonry walls to collapse.
地震时你在图中的围墙旁。该怎么做？~远离围墙，确认周围安全~靠在墙上~用手撑墙~爬上墙~强烈摇晃可能使砖石围墙倒塌。
Um terremoto começa perto do muro da figura. O que fazer?~Afastar-se e verificar o entorno~Encostar no muro~Segurar o muro~Subir no muro~Tremores fortes podem derrubar muros de blocos.
Động đất xảy ra khi bạn ở cạnh bức tường trong hình. Nên làm gì?~Rời xa tường và kiểm tra xung quanh~Tựa vào tường~Dùng tay giữ tường~Trèo lên tường~Rung lắc mạnh có thể làm tường gạch đổ.
quake basic prep2026 -
{教室|きょうしつ}で{強|つよ}い{揺|ゆ}れ。まず{守|まも}るのは？~{頭|あたま}と{体|からだ}の{安全|あんぜん}~{机|つくえ}の{上|うえ}の{本|ほん}~{窓|まど}の{外|そと}の{景色|けしき}~{友達|ともだち}の{荷物|にもつ}~{丈夫|じょうぶ}な{机|つくえ}の{下|した}などで{落下物|らっかぶつ}から{身|み}を{守|まも}る。
Strong shaking starts in class. What comes first?~Protect your head and body~Save books on the desk~Look outside the window~Save a friend's bag~Use safe cover such as a sturdy desk to protect yourself from falling objects.
教室发生强烈摇晃，首先要保护什么？~头部和身体安全~桌上的书~窗外的风景~朋友的书包~在坚固桌子下等安全位置防止落物伤害。
Há um tremor forte na sala. Qual a primeira prioridade?~Proteger a cabeça e o corpo~Salvar os livros~Olhar pela janela~Salvar a mochila do colega~Use abrigo seguro, como uma mesa resistente, contra objetos que possam cair.
Lớp học rung lắc mạnh. Ưu tiên đầu tiên là gì?~Bảo vệ đầu và cơ thể~Cứu sách trên bàn~Nhìn ra cửa sổ~Cứu cặp của bạn~Núp an toàn dưới bàn chắc chắn để tránh vật rơi.
quake advanced tsunami2026 -
{海辺|うみべ}で{長|なが}い{揺|ゆ}れ。まだ{津波警報|つなみけいほう}を{聞|き}いていない。どうする？~{海|うみ}や{川|かわ}から{離|はな}れ、すぐ{高|たか}い{安全|あんぜん}な{場所|ばしょ}へ~{警報|けいほう}が{出|で}るまで{海岸|かいがん}で{待|ま}つ~{波|なみ}を{撮影|さつえい}する~{船|ふね}を{見|み}に{行|い}く~{強|つよ}い{揺|ゆ}れや{長|なが}い{揺|ゆ}れを{感|かん}じたら、{情報|じょうほう}を{待|ま}たずに{避難|ひなん}する。
You feel prolonged shaking by the coast but have not heard a tsunami warning. What now?~Move away from the sea and rivers to safe high ground immediately~Wait on the beach for a warning~Film the waves~Go check the boats~Evacuate after strong or prolonged shaking without waiting for information.
海边长时间摇晃，还没听到海啸警报。怎么办？~立即远离海岸和河流，去安全高处~在海边等待警报~拍摄海浪~去查看船只~强烈或长时间摇晃时，不要等待消息，立即疏散。
Você sente um tremor prolongado na costa, sem alerta de tsunami. O que fazer?~Afastar-se do mar e rios e ir logo para local alto seguro~Esperar o alerta na praia~Filmar as ondas~Verificar os barcos~Após tremor forte ou prolongado, evacue sem esperar informações.
Bạn thấy rung lắc kéo dài bên bờ biển nhưng chưa nghe cảnh báo sóng thần. Làm gì?~Rời xa biển và sông, lên nơi cao an toàn ngay~Chờ cảnh báo ở bãi biển~Quay phim sóng~Đi xem thuyền~Sau rung lắc mạnh hoặc dài, sơ tán mà không chờ thông tin.
quake advanced tsunami2026 -
{津波|つなみ}の{第一波|だいいっぱ}が{通過|つうか}したようだ。{警報|けいほう}はまだ{続|つづ}いている。どうする？~{安全|あんぜん}な{場所|ばしょ}にとどまる~{海岸|かいがん}へ{戻|もど}る~{川|かわ}の{水位|すいい}を{見|み}に{行|い}く~{家|いえ}の{荷物|にもつ}を{取|と}りに{行|い}く~{津波|つなみ}は{繰|く}り{返|かえ}し{来|く}る。{警報|けいほう}が{解除|かいじょ}されるまで{避難|ひなん}を{続|つづ}ける。
The first tsunami wave seems to have passed, but the warning remains. What should you do?~Stay in the safe place~Return to the coast~Check the river level~Go home for belongings~Tsunami waves recur. Stay evacuated until the warning is lifted.
海啸第一波似乎过去，但警报仍未解除。怎么办？~继续留在安全地点~返回海岸~去看河流水位~回家拿物品~海啸会反复到来，警报解除前保持疏散。
A primeira onda do tsunami parece ter passado, mas o alerta continua. O que fazer?~Permanecer em local seguro~Voltar à costa~Ver o nível do rio~Voltar para buscar objetos~Tsunamis têm ondas sucessivas. Fique evacuado até o fim do alerta.
Đợt sóng thần đầu dường như đã qua nhưng cảnh báo còn hiệu lực. Làm gì?~Ở lại nơi an toàn~Trở về bờ biển~Đi xem mực nước sông~Về nhà lấy đồ~Sóng thần có nhiều đợt. Tiếp tục sơ tán đến khi cảnh báo được dỡ bỏ.
weather basic risk2026 -
{大雨|おおあめ}のとき、キキクルは{何|なに}を{知|し}るのに{役立|やくだ}つ？~{地域|ちいき}ごとの{災害|さいがい}の{危険度|きけんど}~{明日|あした}の{給食|きゅうしょく}~{電車|でんしゃ}の{料金|りょうきん}~{家族|かぞく}の{位置|いち}~{気象庁|きしょうちょう}のキキクルで{大雨|おおあめ}による{洪水|こうずい}や{土砂災害|どしゃさいがい}などの{危険度|きけんど}の{高|たか}まりを{確認|かくにん}できる。
During heavy rain, what does Japan's Kikikuru risk map help you check?~Local disaster risk levels~Tomorrow's school lunch~Train fares~Family locations~The JMA risk map shows increasing danger from floods, landslides and related hazards.
暴雨时，日本的 Kikikuru 风险地图可以查看什么？~各地区的灾害危险程度~明天的学校午餐~火车票价~家人的位置~气象厅风险地图可查看洪水、滑坡等风险上升的情况。
Durante chuva forte, o que o mapa Kikikuru permite verificar?~Níveis locais de risco de desastre~Almoço escolar de amanhã~Tarifas de trem~Localização da família~O mapa da JMA mostra o aumento do risco de inundações e deslizamentos.
Khi mưa lớn, bản đồ Kikikuru giúp kiểm tra điều gì?~Mức nguy hiểm thiên tai tại từng khu vực~Bữa trưa ở trường ngày mai~Giá vé tàu~Vị trí gia đình~Bản đồ JMA cho thấy nguy cơ lũ lụt, sạt lở và các hiểm họa gia tăng.
weather basic alert2026 -
{危険|きけん}な{場所|ばしょ}にいる。{警戒|けいかい}レベル4の{避難指示|ひなんしじ}が{出|で}たら？~{安全|あんぜん}な{場所|ばしょ}へ{避難|ひなん}する~レベル5まで{待|ま}つ~{友達|ともだち}の{返事|へんじ}が{来|く}るまで{待|ま}つ~{川|かわ}を{見|み}に{行|い}く~{警戒|けいかい}レベル4では{危険|きけん}な{場所|ばしょ}から{避難|ひなん}する。{移動|いどう}が{危険|きけん}なら{命|いのち}を{守|まも}る{最善|さいぜん}の{行動|こうどう}をとる。
You are in a dangerous area and a level 4 evacuation order is issued. What now?~Evacuate to a safe place~Wait for level 5~Wait for a friend's reply~Go look at the river~At level 4, leave dangerous places. If travel is dangerous, take the safest available life-protecting action.
你在危险区域，发布了警戒级别4避难指示。怎么办？~撤离到安全地点~等到级别5~等朋友回复~去看河流~级别4应撤离危险区域；若移动危险，采取最能保护生命的行动。
Você está em área de risco e recebe ordem de evacuação nível 4. O que fazer?~Evacuar para um local seguro~Esperar o nível 5~Esperar a resposta de um amigo~Ir olhar o rio~No nível 4, saia dos locais perigosos. Se o deslocamento for perigoso, proteja a vida da forma mais segura possível.
Bạn ở khu vực nguy hiểm và có lệnh sơ tán cấp 4. Nên làm gì?~Sơ tán đến nơi an toàn~Chờ cấp 5~Chờ bạn trả lời~Đi xem sông~Cấp 4 cần rời nơi nguy hiểm. Nếu di chuyển nguy hiểm, hãy chọn hành động bảo vệ tính mạng an toàn nhất.
weather advanced risk2026 -
{雨|あめ}が{弱|よわ}くなったが、{上流|じょうりゅう}で{大雨|おおあめ}が{続|つづ}く。{川|かわ}のそばは？~{増水|ぞうすい}のおそれがあるので{近|ちか}づかない~{自分|じぶん}のいる{場所|ばしょ}の{雨|あめ}だけで{判断|はんだん}する~{水|みず}が{透明|とうめい}なら{安全|あんぜん}~{橋|はし}から{確認|かくにん}する~{上流|じょうりゅう}の{雨|あめ}でも{川|かわ}が{増水|ぞうすい}する。{危険度|きけんど}や{水位|すいい}の{情報|じょうほう}を{安全|あんぜん}な{場所|ばしょ}で{確認|かくにん}しよう。
Rain eases where you are, but heavy rain continues upstream. Is the riverbank safe?~Avoid it because the river may rise~Judge only by local rain~Clear water means safety~Check from the bridge~Rain upstream can raise river levels. Check risk and water-level information from a safe place.
当地雨势减弱，但上游仍有暴雨。河边安全吗？~可能涨水，不要靠近~只根据当地雨势判断~水清就安全~从桥上查看~上游降雨也会使水位上涨。在安全地点查看危险度和水位信息。
A chuva diminuiu onde você está, mas continua forte rio acima. A margem é segura?~Evitar a margem, pois o rio pode subir~Julgar só pela chuva local~Água clara significa segurança~Olhar da ponte~Chuva a montante pode elevar o rio. Consulte riscos e níveis de água de local seguro.
Mưa đã nhẹ tại chỗ bạn nhưng thượng nguồn vẫn mưa lớn. Bờ sông có an toàn không?~Tránh xa vì nước sông có thể dâng~Chỉ xét mưa tại chỗ~Nước trong nghĩa là an toàn~Ra cầu để kiểm tra~Mưa thượng nguồn có thể làm nước dâng. Xem thông tin rủi ro, mực nước từ nơi an toàn.
weather advanced alert2026 -
{避難|ひなん}に{時間|じかん}がかかる{人|ひと}と{暮|く}らしている。{警戒|けいかい}レベル3では？~{早|はや}めの{避難|ひなん}を{支援|しえん}する~{必|かなら}ずレベル4まで{待|ま}つ~{本人|ほんにん}に{知|し}らせない~{一人|ひとり}で{急|いそ}がせる~レベル3は{高齢者等|こうれいしゃとう}の{避難|ひなん}。{避難|ひなん}に{時間|じかん}が{必要|ひつよう}な{人|ひと}は{早|はや}く{安全|あんぜん}に{移動|いどう}できるよう{相談|そうだん}する。
You live with someone who needs extra time to evacuate. At alert level 3, what should you do?~Support early evacuation~Always wait for level 4~Keep the information from them~Rush them alone~Level 3 calls for early evacuation of people who need extra time; plan safe support together.
与你同住的人撤离需要较长时间。警戒级别3时怎么办？~协助尽早撤离~一定等到级别4~不告诉本人~让本人独自匆忙撤离~级别3要求需要更多时间的人提前疏散，一起安排安全支援。
Você mora com alguém que precisa de mais tempo para evacuar. No nível 3, o que fazer?~Apoiar a evacuação antecipada~Sempre esperar nível 4~Esconder a informação~Mandar a pessoa correr sozinha~O nível 3 orienta evacuação antecipada de quem precisa de tempo extra. Planeje apoio seguro.
Bạn sống cùng người cần thêm thời gian sơ tán. Khi cảnh báo cấp 3, nên làm gì?~Hỗ trợ sơ tán sớm~Luôn đợi cấp 4~Không báo cho họ~Thúc họ tự đi vội~Cấp 3 yêu cầu người cần thêm thời gian sơ tán sớm; cùng lập kế hoạch hỗ trợ an toàn.
communication basic signs2026 signs
{図|ず}のように{絵|え}を{使|つか}う{案内|あんない}の{良|よ}さは？~{言葉|ことば}が{違|ちが}っても{意味|いみ}を{伝|つた}えやすい~{説明|せつめい}は{絶対|ぜったい}{不要|ふよう}になる~{全員|ぜんいん}が{同|おな}じ{言語|げんご}になる~{絵|え}だけで{必|かなら}ず{伝|つた}わる~{絵|え}と{短|みじか}い{言葉|ことば}を{組|く}み{合|あ}わせ、{相手|あいて}が{理解|りかい}できたか{確認|かくにん}しよう。
Why are picture signs like these useful?~They can communicate across languages~They remove all need for explanation~Everyone will speak the same language~Pictures always communicate perfectly~Combine pictures with short words and check understanding.
使用图中的图示指引有什么好处？~即使语言不同也更容易传达意思~完全不需要解释~大家会说同一种语言~图示一定能完全传达~结合图片和简短文字，确认对方是否理解。
Por que placas com figuras como estas ajudam?~Facilitam a comunicação entre idiomas~Eliminam toda explicação~Todos passam a falar igual~Figuras sempre são entendidas~Combine figuras com palavras curtas e confirme a compreensão.
Vì sao hướng dẫn bằng hình như hình này hữu ích?~Giúp truyền đạt dù khác ngôn ngữ~Không cần giải thích nữa~Mọi người nói cùng một ngôn ngữ~Hình ảnh luôn truyền đạt hoàn hảo~Kết hợp hình với từ ngắn và kiểm tra người nghe đã hiểu.
communication basic plain2026 -
「{直|ただ}ちに{避難|ひなん}してください」をやさしい{日本語|にほんご}にするなら？~「いま、{安全|あんぜん}な{場所|ばしょ}へ{逃|に}げてください」~「{速|すみ}やかな{退避|たいひ}を{要請|ようせい}」~「{避難|ひなん}について{検討|けんとう}」~「ご{高配|こうはい}ください」~{短|みじか}く、{具体的|ぐたいてき}に{何|なに}をするか{伝|つた}える。
Which message is clearer for a beginner in Japanese?~Go to a safe place now, please.~Prompt withdrawal is hereby requested.~Consider evacuation.~We appreciate your consideration.~Use short, concrete words that tell people what to do.
哪条消息更容易让日语初学者理解？~请现在去安全的地方避难。~请迅速进行退避。~请考虑避难事宜。~敬请关照。~用简短具体的词传达需要采取的行动。
Qual mensagem é mais clara para quem está aprendendo japonês?~Vá para um lugar seguro agora, por favor.~Solicita-se retirada célere.~Considere a evacuação.~Agradecemos a consideração.~Use palavras curtas e concretas que indiquem o que fazer.
Thông báo nào dễ hiểu hơn cho người mới học tiếng Nhật?~Hãy đến nơi an toàn ngay bây giờ.~Yêu cầu thoái lui khẩn trương.~Hãy cân nhắc việc sơ tán.~Xin quý vị lưu tâm.~Dùng từ ngắn, cụ thể, chỉ rõ cần làm gì.
communication advanced plain2026 -
{避難所|ひなんじょ}の{説明|せつめい}を{聞|き}いた{人|ひと}がうなずいた。{理解|りかい}したかどうかは？~{指差|ゆびさ}しや{本人|ほんにん}の{言葉|ことば}で{確認|かくにん}する~うなずきだけで{理解|りかい}したと{決|き}める~{同|おな}じ{説明|せつめい}を{大声|おおごえ}で{繰|く}り{返|かえ}す~{他|ほか}の{人|ひと}に{全部|ぜんぶ}{任|まか}せる~{理解|りかい}を{確認|かくにん}すると、{言葉|ことば}の{違|ちが}いによる{誤解|ごかい}を{減|へ}らせる。
A person nods during shelter instructions. How can you check understanding?~Ask them to point or explain in their own words~Assume nodding proves understanding~Repeat the same words loudly~Leave everything to someone else~Checking understanding reduces misunderstandings across languages.
有人听避难所说明时点头。如何确认其理解？~请对方指示或用自己的话说明~认为点头就一定理解~大声重复同样的话~把事情全交给别人~确认理解能减少语言差异造成的误解。
Uma pessoa acena com a cabeça durante instruções no abrigo. Como confirmar se entendeu?~Pedir que aponte ou explique com suas palavras~Supor que o aceno prova compreensão~Repetir em voz alta~Deixar tudo para outra pessoa~Confirmar a compreensão reduz mal-entendidos entre idiomas.
Một người gật đầu khi nghe hướng dẫn ở nơi trú ẩn. Làm sao kiểm tra họ hiểu?~Nhờ họ chỉ tay hoặc diễn đạt bằng lời của mình~Cho rằng gật đầu là đã hiểu~Lặp lại cùng lời thật to~Giao hết cho người khác~Kiểm tra sự hiểu giúp giảm hiểu lầm giữa các ngôn ngữ.
communication advanced shelter2026 -
{館内放送|かんないほうそう}だけで{物資|ぶっし}の{案内|あんない}をした。{聞|き}こえにくい{人|ひと}にも{伝|つた}えるには？~{文字|もじ}・{絵|え}・{個別|こべつ}の{案内|あんない}を{加|くわ}える~{同|おな}じ{放送|ほうそう}だけ{続|つづ}ける~{聞|き}こえた{人|ひと}だけに{配|くば}る~{案内|あんない}をやめる~{聞|き}く、{見|み}るなど{複数|ふくすう}の{方法|ほうほう}で{情報|じょうほう}を{届|とど}けよう。
Supply distribution is announced only over a loudspeaker. How can people with hearing difficulties get the message?~Add written, visual and personal notices~Keep only the same announcements~Distribute only to those who heard~Stop giving information~Use multiple channels, including visual ones, to make information accessible.
物资发放只通过广播通知。如何让听力困难的人也得到消息？~增加文字、图示和个人通知~继续使用同样的广播~只给听到的人发放~停止通知~通过听觉、视觉等多种方式传达信息。
A distribuição é anunciada apenas pelo alto-falante. Como incluir pessoas com dificuldade auditiva?~Adicionar avisos escritos, visuais e individuais~Manter apenas o mesmo anúncio~Distribuir só a quem ouviu~Parar de informar~Use vários canais, inclusive visuais, para tornar a informação acessível.
Thông báo phát đồ chỉ qua loa. Làm sao để người khó nghe cũng biết?~Thêm thông báo bằng chữ, hình và trực tiếp~Chỉ tiếp tục phát loa~Chỉ phát đồ cho người nghe được~Ngừng thông báo~Dùng nhiều phương thức, kể cả hình ảnh, để truyền thông tin.
shelter basic shelter2026 -
{避難所|ひなんじょ}の{受付|うけつけ}で{必要|ひつよう}な{支援|しえん}を{聞|き}くのはなぜ？~{本人|ほんにん}に{合|あ}った{支援|しえん}を{考|かんが}えるため~{秘密|ひみつ}を{集|あつ}めるため~{出身国|しゅっしんこく}で{順位|じゅんい}を{決|き}めるため~{全員|ぜんいん}の{条件|じょうけん}を{同|おな}じにするため~{必要|ひつよう}な{範囲|はんい}だけ{確認|かくにん}し、{個人情報|こじんじょうほう}に{配慮|はいりょ}する。
Why does shelter reception ask what help people need?~To plan support suited to each person~To collect secrets~To rank people by nationality~To make everyone's needs identical~Ask only for needed information and protect privacy.
避难所登记时为什么询问所需帮助？~为每个人安排合适的支援~收集秘密~按国籍排名~让所有人的需求相同~只确认必要信息，并保护隐私。
Por que a recepção do abrigo pergunta de que ajuda a pessoa precisa?~Para planejar apoio adequado a cada pessoa~Para recolher segredos~Classificar por nacionalidade~Igualar todas as necessidades~Pergunte apenas o necessário e preserve a privacidade.
Vì sao nơi tiếp nhận hỏi người sơ tán cần hỗ trợ gì?~Để bố trí hỗ trợ phù hợp từng người~Để thu thập bí mật~Để xếp hạng theo quốc tịch~Để mọi nhu cầu giống nhau~Chỉ hỏi thông tin cần thiết và bảo vệ riêng tư.
shelter basic shelter2026 floor
{図|ず}の{避難所|ひなんじょ}で{中央|ちゅうおう}の{通路|つうろ}を{空|あ}ける{理由|りゆう}は？~{誰|だれ}もが{移動|いどう}できるようにするため~{物資|ぶっし}を{積|つ}み{上|あ}げるため~{寝|ね}る{場所|ばしょ}を{増|ふ}やすため~{受付|うけつけ}を{閉|と}じるため~{通路|つうろ}は{避難|ひなん}や{車|くるま}いすでの{移動|いどう}、{支援|しえん}のために{確保|かくほ}する。
Why should the central aisle in this shelter plan stay clear?~So everyone can move through~To stack supplies~To add sleeping space~To close reception~Keep routes clear for evacuation, wheelchair access and assistance.
图中避难所的中央通道为什么要保持畅通？~方便所有人通行~用于堆放物资~增加睡眠区域~关闭登记处~保持通道畅通，便于撤离、轮椅通行和支援。
Por que o corredor central do abrigo deve ficar livre?~Para todos conseguirem circular~Para empilhar materiais~Para aumentar o espaço de dormir~Para fechar a recepção~Mantenha rotas livres para evacuação, cadeiras de rodas e apoio.
Vì sao lối đi giữa nơi trú ẩn trong hình phải thông thoáng?~Để mọi người có thể di chuyển~Để chất đồ tiếp tế~Để tăng chỗ ngủ~Để đóng khu tiếp nhận~Giữ lối đi cho sơ tán, xe lăn và hỗ trợ.
shelter advanced shelter2026 -
{夜|よる}に{授乳|じゅにゅう}や{着替|きが}えをする{場所|ばしょ}がない。どう{改善|かいぜん}する？~{安全|あんぜん}でプライバシーを{守|まも}れる{場所|ばしょ}を{相談|そうだん}して{設|もう}ける~{廊下|ろうか}で{行|おこな}うよう{求|もと}める~{必要|ひつよう}な{人|ひと}に{我慢|がまん}してもらう~{誰|だれ}も{使|つか}えないようにする~{利用|りよう}する{人|ひと}の{意見|いけん}を{聞|き}き、{安全|あんぜん}とプライバシーの{両方|りょうほう}に{配慮|はいりょ}する。
There is no private place for feeding a baby or changing clothes at night. What improves the shelter?~Arrange a safe private area with users~Tell people to use the corridor~Ask those people to endure it~Make the area unavailable to all~Listen to users and consider both safety and privacy.
晚上没有哺乳或更衣的私密空间。如何改善？~与使用者商量，设置安全的私密空间~要求在走廊进行~要求有需求者忍耐~不让任何人使用~听取使用者意见，同时考虑安全和隐私。
Não há local privado para amamentar ou trocar de roupa à noite. Como melhorar?~Organizar espaço seguro e reservado com os usuários~Mandar usar o corredor~Pedir que suportem a situação~Impedir todos de usar o local~Ouça os usuários e considere segurança e privacidade.
Ban đêm không có nơi riêng để cho trẻ bú hoặc thay đồ. Cải thiện thế nào?~Thảo luận để bố trí nơi an toàn, riêng tư~Yêu cầu dùng hành lang~Bảo người cần chịu đựng~Không cho ai dùng~Lắng nghe người sử dụng, chú ý cả an toàn và riêng tư.
shelter advanced shelter2026 -
{騒音|そうおん}で{休|やす}めない{住民|じゅうみん}がいる。どう{対応|たいおう}する？~{静|しず}かな{場所|ばしょ}や{時間|じかん}の{工夫|くふう}を{本人|ほんにん}と{相談|そうだん}する~{退所|たいしょ}を{強制|きょうせい}する~{苦情|くじょう}を{無視|むし}する~{全員|ぜんいん}の{会話|かいわ}を{禁止|きんし}する~{生活|せいかつ}の{状況|じょうきょう}や{健康|けんこう}の{違|ちが}いを{尊重|そんちょう}し、{皆|みな}で{調整|ちょうせい}する。
A resident cannot rest because of noise. How should the shelter respond?~Discuss quiet areas or quiet hours with the resident~Force them to leave~Ignore their concern~Ban all conversation~Respect differences in health and daily needs and work together on solutions.
有居民因噪音无法休息。如何应对？~与本人商量安静区域或安静时段~强迫其离开避难所~忽视意见~禁止所有人交谈~尊重健康和生活需求的差异，共同协调。
Uma pessoa não consegue descansar por causa do barulho. Como agir?~Combinar espaços ou horários silenciosos com ela~Obrigá-la a sair~Ignorar a reclamação~Proibir todas as conversas~Respeite diferenças de saúde e rotina e busque soluções em conjunto.
Có người không nghỉ ngơi được vì tiếng ồn. Nên xử lý thế nào?~Bàn bạc về khu vực hoặc giờ yên tĩnh~Ép họ rời đi~Bỏ qua ý kiến~Cấm mọi người nói chuyện~Tôn trọng khác biệt sức khỏe, sinh hoạt và cùng tìm cách điều chỉnh.
support basic food2026 -
{物資|ぶっし}の{配布|はいふ}で{赤|あか}ちゃん{用|よう}の{食品|しょくひん}が{必要|ひつよう}な{人|ひと}がいる。どうする？~{必要|ひつよう}な{種類|しゅるい}を{確認|かくにん}して{担当者|たんとうしゃ}へ{伝|つた}える~{大人|おとな}{用|よう}の{食事|しょくじ}を{渡|わた}すだけ~{誰|だれ}にも{聞|き}かない~{全員|ぜんいん}に{同|おな}じ{食品|しょくひん}しか{配|くば}らない~{年齢|ねんれい}や{健康|けんこう}に{応|おう}じた{食品|しょくひん}を{選|えら}べるよう{支援|しえん}する。
Someone needs baby food at a supply station. What should you do?~Confirm the type needed and tell the coordinator~Only give adult food~Ask no one~Give everyone only identical food~Help people access food appropriate for their age and health.
物资发放处有人需要婴儿食品。怎么办？~确认所需种类，告知负责人~只发成人食品~不询问任何人~只给所有人发相同食品~协助获得适合年龄和健康状况的食品。
Alguém precisa de comida para bebê na distribuição. O que fazer?~Confirmar o tipo necessário e informar o responsável~Dar só alimento de adulto~Não perguntar a ninguém~Dar apenas alimentos iguais a todos~Ajude a obter alimentos adequados à idade e à saúde.
Có người cần thực phẩm cho em bé tại điểm phát đồ. Làm gì?~Xác nhận loại cần và báo người phụ trách~Chỉ đưa đồ ăn người lớn~Không hỏi ai~Chỉ phát cùng loại đồ ăn~Hỗ trợ tiếp cận thực phẩm phù hợp tuổi và sức khỏe.
support basic shelter2026 -
{支援|しえん}の{品物|しなもの}が{足|た}りないとき、{最初|さいしょ}に{役立|やくだ}つのは？~{何|なに}がどれだけ{必要|ひつよう}か{記録|きろく}する~{届|とど}いた{箱|はこ}を{隠|かく}す~{不足|ふそく}を{誰|だれ}にも{知|し}らせない~{全部|ぜんぶ}{別|べつ}の{場所|ばしょ}へ{移|うつ}す~{在庫|ざいこ}と{必要量|ひつようりょう}を{見|み}えるようにして{追加|ついか}の{調整|ちょうせい}につなげる。
When relief supplies are insufficient, what is a useful first step?~Record what is needed and how much~Hide the delivered boxes~Tell no one about the shortage~Move everything elsewhere~Make stock and needs visible to coordinate additional supplies.
救援物资不足时，首先做什么有帮助？~记录需要什么及所需数量~藏起送来的箱子~不告诉任何人短缺情况~把全部物资搬走~明确库存和需求，便于协调补充物资。
Quando faltam materiais de ajuda, qual o primeiro passo útil?~Registrar o que falta e a quantidade~Esconder as caixas recebidas~Não avisar ninguém da falta~Levar tudo para outro local~Torne visíveis o estoque e as necessidades para coordenar reposição.
Khi thiếu vật tư cứu trợ, bước đầu hữu ích là gì?~Ghi lại loại và số lượng cần~Giấu thùng đồ đã nhận~Không báo ai về thiếu hụt~Chuyển hết đồ đi nơi khác~Làm rõ tồn kho và nhu cầu để điều phối bổ sung.
support advanced food2026 -
{食事|しょくじ}は{足|た}りているが、{特定|とくてい}の{食材|しょくざい}を{避|さ}ける{人|ひと}が{食|た}べられない。どうする？~{原材料|げんざいりょう}を{確認|かくにん}し、{食|た}べられる{選択肢|せんたくし}を{探|さが}す~{無理|むり}に{食|た}べてもらう~{国籍|こくせき}だけで{決|き}める~{希望|きぼう}を{聞|き}かない~アレルギーや{宗教|しゅうきょう}などの{事情|じじょう}は{本人|ほんにん}に{確認|かくにん}し、{安全|あんぜん}に{選|えら}べるようにする。
There is enough food, but a person cannot eat certain ingredients. What should you do?~Check ingredients and look for suitable alternatives~Force them to eat it~Decide based on nationality alone~Do not ask their preference~Check individual allergy, religious or other needs and enable a safe choice.
食物总量足够，但有人不能食用某些成分。怎么办？~核对配料，寻找合适的替代食品~强迫进食~只按国籍决定~不询问本人~确认个人过敏、宗教等需求，让其安全选择。
Há comida suficiente, mas alguém não pode consumir certos ingredientes. O que fazer?~Verificar ingredientes e buscar alternativas adequadas~Obrigar a comer~Decidir apenas pela nacionalidade~Não perguntar a preferência~Confirme alergias, religião e outras necessidades individuais para permitir uma escolha segura.
Đủ thực phẩm nhưng có người không ăn được một số thành phần. Làm gì?~Kiểm tra nguyên liệu và tìm lựa chọn phù hợp~Ép họ ăn~Chỉ quyết định theo quốc tịch~Không hỏi mong muốn~Xác nhận dị ứng, tôn giáo và nhu cầu cá nhân để họ chọn an toàn.
support advanced shelter2026 -
{物資|ぶっし}の{受|う}け{取|と}り{時間|じかん}に{仕事|しごと}や{介護|かいご}で{来|こ}られない{人|ひと}がいる。どうする？~{別|べつ}の{時間|じかん}や{受取方法|うけとりほうほう}を{相談|そうだん}する~{支援|しえん}を{終了|しゅうりょう}する~{本人|ほんにん}を{責|せ}める~{来|き}た{人|ひと}だけが{全部|ぜんぶ}{受|う}け{取|と}る~{受取|うけとり}の{障壁|しょうへき}を{減|へ}らし、{必要|ひつよう}な{人|ひと}へ{届|とど}く{方法|ほうほう}を{考|かんが}える。
Work or caregiving prevents someone collecting supplies on time. What helps?~Arrange another time or collection method~Stop their support~Blame the person~Give everything to those who arrived~Reduce access barriers so help reaches people who need it.
有人因工作或照护无法按时领取物资。怎么办？~商量其他时间或领取方式~停止支援~责怪本人~把全部物资给到场者~减少领取障碍，让支援到达有需要的人。
Trabalho ou cuidados impedem alguém de buscar materiais no horário. O que ajuda?~Combinar outro horário ou forma de retirada~Encerrar o apoio~Culpar a pessoa~Dar tudo a quem chegou~Reduza barreiras para que a ajuda chegue a quem precisa.
Người nhận không thể đến đúng giờ vì công việc hoặc chăm sóc người thân. Nên làm gì?~Hẹn giờ hoặc cách nhận khác~Dừng hỗ trợ họ~Đổ lỗi cho họ~Phát hết cho người đã đến~Giảm rào cản tiếp cận để sự hỗ trợ đến người cần.
maps basic maps2026 -
ハザードマップは{何|なに}を{調|しら}べる{資料|しりょう}？~{災害|さいがい}の{危険|きけん}がある{場所|ばしょ}や{避難先|ひなんさき}~{人気|にんき}の{店|みせ}~{学校|がっこう}の{成績|せいせき}~{明日|あした}の{気温|きおん}だけ~{洪水|こうずい}・{津波|つなみ}・{土砂災害|どしゃさいがい}などの{想定|そうてい}や{避難場所|ひなんばしょ}を{確認|かくにん}できる。
What is a hazard map for?~Checking hazard areas and evacuation destinations~Finding popular shops~Checking school grades~Only tomorrow's temperature~Use it to check modeled flood, tsunami and landslide risks and evacuation locations.
灾害风险地图用于查看什么？~危险区域和避难地点~热门商店~学校成绩~仅明天气温~可查看洪水、海啸、滑坡等预估风险及避难地点。
Para que serve um mapa de riscos?~Verificar áreas de risco e destinos de evacuação~Encontrar lojas populares~Consultar notas escolares~Só a temperatura de amanhã~Use-o para verificar riscos previstos de inundações, tsunamis, deslizamentos e locais de evacuação.
Bản đồ hiểm họa dùng để làm gì?~Kiểm tra vùng nguy hiểm và điểm sơ tán~Tìm cửa hàng nổi tiếng~Xem điểm học tập~Chỉ xem nhiệt độ ngày mai~Dùng để xem nguy cơ lũ, sóng thần, sạt lở và địa điểm sơ tán dự kiến.
maps basic signs2026 sign
この{学習用|がくしゅうよう}のピクトグラムは、{何|なに}を{案内|あんない}している？~{人|ひと}が{出口|でぐち}へ{進|すす}む{方向|ほうこう}~{飲|の}み{水|みず}の{場所|ばしょ}~{食事|しょくじ}を{配|くば}る{場所|ばしょ}~{休憩|きゅうけい}する{場所|ばしょ}~{人|ひと}と{出口|でぐち}、{矢印|やじるし}から{移動|いどう}の{方向|ほうこう}が{読|よ}み{取|と}れる。{本物|ほんもの}の{標識|ひょうしき}は{現地|げんち}の{案内|あんない}を{確認|かくにん}する。
What does this practice pictogram indicate?~The direction toward an exit~A drinking-water station~Food distribution~A resting area~A person, doorway and arrow indicate movement. In real facilities, follow local signs.
这个练习用图示表示什么？~前往出口的方向~饮用水地点~食品发放处~休息区~人物、门和箭头表示移动方向。实际场所应遵循当地指引。
O que indica este pictograma de treino?~A direção de uma saída~Local de água potável~Distribuição de alimentos~Área de descanso~Pessoa, porta e seta indicam movimento. Em locais reais, siga as placas do local.
Biểu tượng luyện tập này chỉ điều gì?~Hướng đi đến lối ra~Điểm nước uống~Nơi phát thức ăn~Khu nghỉ ngơi~Người, cửa và mũi tên chỉ hướng di chuyển. Tại nơi thực tế, theo biển chỉ dẫn tại chỗ.
maps advanced maps2026 map
{図|ず}では{青|あお}い{部分|ぶぶん}が{浸水|しんすい}の{想定区域|そうていくいき}。{大雨|おおあめ}の{前|まえ}に{家|いえ}から{避難先|ひなんさき}Aへ{行|い}く{計画|けいかく}は？~{浸水|しんすい}{想定区域|そうていくいき}を{避|さ}ける{道|みち}を{選|えら}ぶ~{青|あお}い{区域|くいき}の{最短|さいたん}ルートのみ~{川|かわ}のそばを{優先|ゆうせん}~{地図|ちず}を{見|み}ず{決|き}める~この{架空|かくう}の{地図|ちず}では{青|あお}を{避|さ}ける{経路|けいろ}を{考|かんが}える。{実際|じっさい}は{最新|さいしん}の{情報|じょうほう}と{道路|どうろ}の{安全|あんぜん}を{確認|かくにん}する。
Blue on the practice map marks expected flooding. Before heavy rain, how should you plan a route from home to shelter A?~Choose a route avoiding the flood zone~Use only the shortest route through blue~Prefer the riverbank~Plan without looking at the map~Avoid the blue zone on this fictional map; in reality check current information and road safety.
练习地图中蓝色是预估淹水区。暴雨前怎样计划从家到避难点A的路线？~选择避开淹水区的道路~只选穿过蓝区的最短路线~优先河边道路~不看地图就决定~在这张虚构地图上考虑避开蓝区；实际要核查最新消息和道路安全。
No mapa de treino, azul indica área de inundação prevista. Antes da chuva forte, como planejar a rota de casa ao abrigo A?~Escolher caminho fora da área de inundação~Só a rota mais curta pela área azul~Preferir a margem do rio~Não consultar o mapa~Evite a área azul neste mapa fictício. Na realidade, verifique informações atuais e a segurança da rota.
Màu xanh trên bản đồ mẫu chỉ vùng dự kiến ngập. Trước mưa lớn, lập đường từ nhà tới điểm A thế nào?~Chọn đường tránh vùng ngập~Chỉ chọn đường ngắn nhất qua vùng xanh~Ưu tiên bờ sông~Không xem bản đồ~Tránh vùng xanh trên bản đồ giả định này; thực tế cần xem thông tin mới và an toàn đường đi.
maps advanced mapfaq2026 -
ハザードマップで{自宅|じたく}に{色|いろ}がついていない。{災害|さいがい}は{起|お}きない？~{想定外|そうていがい}の{危険|きけん}もあり、{最新|さいしん}の{情報|じょうほう}を{確認|かくにん}する~{絶対|ぜったい}に{安全|あんぜん}~{避難情報|ひなんじょうほう}を{無視|むし}する~{備|そな}えは{不要|ふよう}~{色|いろ}がないことは{安全|あんぜん}の{保証|ほしょう}ではない。{地形|ちけい}や{現地|げんち}の{状況|じょうきょう}、{自治体|じちたい}の{情報|じょうほう}も{確認|かくにん}する。
Your home is not colored on the hazard map. Does that mean disasters cannot occur there?~Unexpected hazards are possible; check current information~It is absolutely safe~Ignore evacuation information~No preparation is needed~No shading is not a safety guarantee. Check terrain, conditions and local official information.
风险地图上你家没有着色。是否表示不会发生灾害？~仍可能有预估之外的危险，应确认最新信息~绝对安全~忽略疏散消息~无需准备~无着色并不保证安全，还要核查地形、现场状况和地方政府信息。
Sua casa não está colorida no mapa de risco. Isso garante que não haverá desastre?~Riscos não previstos existem; consulte informações atuais~É totalmente seguro~Ignore avisos de evacuação~Não precisa se preparar~Ausência de cor não garante segurança. Verifique terreno, condições e informações oficiais locais.
Nhà bạn không có màu trên bản đồ hiểm họa. Có nghĩa thiên tai không thể xảy ra ở đó?~Có thể có nguy cơ ngoài dự kiến; xem thông tin mới~Chắc chắn an toàn~Bỏ qua thông tin sơ tán~Không cần chuẩn bị~Không tô màu không bảo đảm an toàn. Kiểm tra địa hình, tình hình và thông tin chính thức địa phương.
health basic infection2026 hands
{図|ず}の{手洗|てあら}いが{特|とく}に{大切|たいせつ}な{場面|ばめん}は？~{食事|しょくじ}の{前|まえ}とトイレの{後|あと}~{一日|いちにち}の{終|お}わりだけ~{手|て}が{見|み}た{目|め}できれいなときだけ~{避難所|ひなんじょ}を{出|で}るときだけ~{手|て}を{清潔|せいけつ}にすることで{感染症|かんせんしょう}を{広|ひろ}げにくくする。
When is the handwashing shown especially important?~Before eating and after using the toilet~Only at the end of the day~Only when hands look clean~Only when leaving the shelter~Hand hygiene reduces the spread of infections.
图中洗手在哪些时候尤其重要？~饭前和如厕后~只在一天结束时~只在手看起来干净时~只在离开避难所时~保持手部清洁有助于减少传染病传播。
Quando lavar as mãos, como na figura, é especialmente importante?~Antes de comer e após usar o banheiro~Só no fim do dia~Só quando parecem limpas~Só ao sair do abrigo~Higiene das mãos reduz a transmissão de infecções.
Khi nào rửa tay như hình đặc biệt quan trọng?~Trước khi ăn và sau khi đi vệ sinh~Chỉ cuối ngày~Chỉ khi tay trông sạch~Chỉ khi rời nơi trú ẩn~Vệ sinh tay giảm lây lan bệnh truyền nhiễm.
health basic health2026 -
{暑|あつ}い{避難所|ひなんじょ}での{熱中症|ねっちゅうしょう}を{防|ふせ}ぐために{大切|たいせつ}なのは？~{涼|すず}しく{過|す}ごし、{水分|すいぶん}をこまめに{取|と}る~{暑|あつ}さを{我慢|がまん}する~{水|みず}を{飲|の}まない~{厚着|あつぎ}で{運動|うんどう}する~{暑|あつ}い{環境|かんきょう}では{体調|たいちょう}を{確認|かくにん}し、{冷房|れいぼう}や{休息|きゅうそく}、{水分|すいぶん}などを{工夫|くふう}する。
What helps prevent heat illness in a hot shelter?~Keep cool and drink fluids regularly~Endure the heat~Avoid drinking water~Exercise in heavy clothing~Monitor health, use cooling and rest, and stay hydrated.
炎热避难所中，怎样预防中暑？~保持凉爽，经常补充水分~忍耐炎热~不喝水~穿厚衣服运动~关注身体状况，利用降温、休息和补水等方法。
O que ajuda a prevenir problemas de calor num abrigo quente?~Manter-se fresco e beber líquidos regularmente~Suportar o calor~Evitar beber água~Exercitar-se com roupa pesada~Observe a saúde, refresque-se, descanse e hidrate-se.
Điều gì giúp phòng bệnh do nóng tại nơi trú ẩn oi bức?~Giữ mát và uống nước thường xuyên~Chịu đựng nóng~Không uống nước~Mặc dày để vận động~Theo dõi sức khỏe, làm mát, nghỉ ngơi và bổ sung nước.
health advanced health2026 -
{車|くるま}の{中|なか}で{長時間|ちょうじかん}{座|すわ}って{避難生活|ひなんせいかつ}をしている。{健康面|けんこうめん}で{気|き}をつけたいのは？~{安全|あんぜん}に{体|からだ}を{動|うご}かし、{水分|すいぶん}を{取|と}る~{足|あし}を{動|うご}かさない~{飲|の}む{量|りょう}を{減|へ}らす~{同|おな}じ{姿勢|しせい}を{続|つづ}ける~{狭|せま}い{場所|ばしょ}で{長|なが}く{動|うご}かないと{血流|けつりゅう}が{悪|わる}くなる。{体調|たいちょう}に{異変|いへん}があれば{医療|いりょう}に{相談|そうだん}する。
You are sitting in a car for long periods during evacuation. What helps protect your health?~Move safely and drink fluids~Keep your legs still~Reduce drinking~Stay in one position~Prolonged immobility can impair blood flow. Seek medical advice if symptoms occur.
避难期间长时间坐在车里，怎样保护健康？~安全活动身体并补充水分~双腿保持不动~减少饮水~一直保持同一姿势~长时间不动可能影响血液循环，如身体不适应咨询医疗人员。
Você passa muito tempo sentado em um carro durante a evacuação. Como proteger a saúde?~Movimentar-se com segurança e beber líquidos~Manter as pernas imóveis~Beber menos~Continuar na mesma posição~Longa imobilidade pode prejudicar a circulação. Procure orientação médica se tiver sintomas.
Bạn ngồi trong xe lâu khi sơ tán. Nên làm gì để bảo vệ sức khỏe?~Vận động an toàn và uống nước~Giữ chân bất động~Uống ít đi~Giữ nguyên một tư thế~Bất động lâu có thể ảnh hưởng tuần hoàn. Nếu có triệu chứng, hãy xin tư vấn y tế.
health advanced infection2026 -
{発熱|はつねつ}やせきのある{人|ひと}が{避難所|ひなんじょ}にいる。どうする？~{本人|ほんにん}を{責|せ}めず、{担当者|たんとうしゃ}に{相談|そうだん}して{感染対策|かんせんたいさく}をする~{本人|ほんにん}の{名前|なまえ}を{放送|ほうそう}する~{誰|だれ}にも{相談|そうだん}しない~{支援|しえん}を{拒否|きょひ}する~{必要|ひつよう}な{情報|じょうほう}を{担当者|たんとうしゃ}と{共有|きょうゆう}し、{衛生|えいせい}・{換気|かんき}などの{対策|たいさく}を{行|おこな}う。
Someone at the shelter has fever and cough. How should you respond?~Consult staff without blaming them and take infection precautions~Announce their name publicly~Consult no one~Refuse support~Share necessary information with staff and take hygiene and ventilation measures.
避难所有人发烧、咳嗽。怎么办？~不责怪本人，咨询工作人员并采取防感染措施~广播其姓名~不咨询任何人~拒绝支援~与负责人共享必要信息，并采取卫生、通风等措施。
Uma pessoa no abrigo tem febre e tosse. Como agir?~Consultar a equipe sem culpá-la e adotar prevenção~Anunciar o nome publicamente~Não consultar ninguém~Negar apoio~Compartilhe o necessário com a equipe e tome medidas de higiene e ventilação.
Có người ở nơi trú ẩn bị sốt và ho. Nên làm gì?~Không đổ lỗi, hỏi người phụ trách và phòng lây nhiễm~Phát loa tên của họ~Không hỏi ai~Từ chối hỗ trợ~Chia sẻ thông tin cần thiết với người phụ trách và thực hiện vệ sinh, thông gió.
recovery basic volunteer2026 -
{被災地|ひさいち}を{手伝|てつだ}いたい。まず{何|なに}を{確認|かくにん}する？~{地域|ちいき}の{災害|さいがい}ボランティアセンターの{案内|あんない}~{自分|じぶん}の{行|い}きたい{場所|ばしょ}だけ~{有名|ゆうめい}な{写真|しゃしん}の{場所|ばしょ}~{交通|こうつう}の{規制|きせい}を{無視|むし}する~{受入|うけいれ}の{状況|じょうきょう}、{必要|ひつよう}な{支援|しえん}、{安全|あんぜん}を{確認|かくにん}してから{協力|きょうりょく}する。
You want to volunteer in a disaster area. What should you check first?~Guidance from the local disaster volunteer center~Only places you want to visit~Famous photo locations~Ignore traffic restrictions~Check volunteer acceptance, needs and safety before helping.
想去灾区当志愿者。首先应确认什么？~当地灾害志愿者中心的指引~只看自己想去的地方~著名照片的地点~忽视交通管制~先确认接收志愿者情况、支援需求和安全。
Você quer atuar como voluntário numa área atingida. O que verificar primeiro?~Orientações do centro local de voluntariado em desastres~Só locais que deseja visitar~Locais de fotos famosas~Ignorar bloqueios de trânsito~Confira a recepção de voluntários, as necessidades e a segurança antes de ajudar.
Bạn muốn tình nguyện tại vùng bị thiên tai. Trước hết kiểm tra gì?~Hướng dẫn của trung tâm tình nguyện thiên tai địa phương~Chỉ nơi muốn đến~Nơi có ảnh nổi tiếng~Bỏ qua hạn chế giao thông~Kiểm tra việc tiếp nhận, nhu cầu hỗ trợ và an toàn trước khi tham gia.
recovery basic shelter2026 -
{災害|さいがい}の{後|あと}に{友達|ともだち}が{不安|ふあん}そう。どう{接|せっ}する？~{話|はな}したいときに{聞|き}き、{必要|ひつよう}なら{大人|おとな}や{相談先|そうだんさき}につなぐ~{無理|むり}に{話|はな}させる~{気持|きも}ちを{否定|ひてい}する~{皆|みな}の{前|まえ}で{質問|しつもん}する~{人|ひと}によって{気持|きも}ちは{違|ちが}う。{安心|あんしん}できる{関係|かんけい}と{相談|そうだん}できる{環境|かんきょう}が{大切|たいせつ}。
A friend looks anxious after a disaster. What helps?~Listen when they want to talk and help connect them to trusted adults or support~Force them to talk~Dismiss their feelings~Question them in front of everyone~People respond differently. Offer a safe relationship and access to support.
灾害后朋友看起来很焦虑。怎样相处？~在对方愿意时倾听，必要时联系可信的大人或咨询机构~强迫其说话~否定其感受~当众询问~每个人感受不同，提供安心的关系和求助环境很重要。
Um amigo parece ansioso após um desastre. O que ajuda?~Ouvir quando quiser falar e conectar a adultos de confiança ou apoio~Forçar a falar~Negar seus sentimentos~Questioná-lo na frente de todos~Cada pessoa reage de modo diferente. Ofereça confiança e acesso a apoio.
Bạn của bạn lo lắng sau thiên tai. Nên làm gì?~Lắng nghe khi bạn muốn nói và kết nối người lớn tin cậy hoặc nơi hỗ trợ~Ép bạn kể chuyện~Phủ nhận cảm xúc~Hỏi trước mặt mọi người~Mỗi người có cảm xúc khác nhau. Tạo sự tin cậy và cơ hội được hỗ trợ.
recovery advanced volunteer2026 -
{寄付|きふ}したい{品物|しなもの}があるが、{現地|げんち}では{別|べつ}の{物資|ぶっし}が{必要|ひつよう}らしい。どうする？~{受入先|うけいれさき}の{最新|さいしん}の{要望|ようぼう}を{確認|かくにん}する~{要望|ようぼう}を{無視|むし}して{送|おく}る~{大量|たいりょう}に{一方的|いっぽうてき}に{送|おく}る~{受入先|うけいれさき}を{困|こま}らせても{気|き}にしない~{被災地|ひさいち}のニーズに{合|あ}う{支援|しえん}は、{仕分|しわ}けや{保管|ほかん}の{負担|ふたん}を{減|へ}らす。
You want to donate goods, but the area reportedly needs other items. What should you do?~Check the recipient's current requests~Send them regardless~Send large quantities without coordination~Ignore the burden on recipients~Needs-based support reduces sorting and storage burdens.
你想捐物，但灾区似乎需要其他物品。怎么办？~确认接收方最新需求~无视需求照样寄送~未经协调大量寄送~不管接收方负担~按需求支援能减轻分类和储存负担。
Você quer doar itens, mas a região parece precisar de outros. O que fazer?~Verificar os pedidos atuais de quem recebe~Enviar mesmo assim~Enviar grande quantidade sem coordenação~Ignorar a carga de trabalho local~Apoio baseado nas necessidades reduz o trabalho de triagem e armazenamento.
Bạn muốn quyên góp đồ nhưng nơi bị nạn có vẻ cần đồ khác. Nên làm gì?~Kiểm tra yêu cầu mới của bên nhận~Cứ gửi bất kể nhu cầu~Gửi lượng lớn không điều phối~Không quan tâm gánh nặng bên nhận~Hỗ trợ theo nhu cầu giảm công phân loại, lưu kho.
recovery advanced shelter2026 -
{復旧|ふっきゅう}について{地域|ちいき}の{会議|かいぎ}を{開|ひら}く。{日本語|にほんご}が{苦手|にがて}な{住民|じゅうみん}の{意見|いけん}も{聞|き}くには？~{通訳|つうやく}・{絵|え}・{短|みじか}い{言葉|ことば}などで{参加|さんか}しやすくする~{日本語|にほんご}だけで{早|はや}く{進|すす}める~{参加|さんか}を{断|ことわ}る~{本人|ほんにん}の{代|か}わりにすべて{決|き}める~{復旧|ふっきゅう}は{生活|せいかつ}する{人|ひと}の{多様|たよう}な{声|こえ}を{反映|はんえい}すると、{地域|ちいき}の{支|ささ}え{合|あ}いにつながる。
A community holds a recovery meeting. How can residents with limited Japanese share their views?~Offer interpreting, pictures and short plain messages~Proceed quickly in Japanese only~Exclude them~Decide everything for them~Including diverse residents' voices supports community recovery.
社区举行恢复重建会议。如何让日语能力有限的居民也表达意见？~提供口译、图片和简短易懂的信息~只用日语快速进行~拒绝其参与~替其决定一切~恢复重建反映不同居民的意见，有助于社区互助。
A comunidade faz uma reunião de recuperação. Como incluir opiniões de quem tem pouco japonês?~Oferecer intérprete, imagens e linguagem simples~Avançar rápido só em japonês~Impedir a participação~Decidir tudo por eles~Incluir as vozes diversas ajuda na recuperação comunitária.
Cộng đồng họp về phục hồi sau thiên tai. Làm sao nghe ý kiến người hạn chế tiếng Nhật?~Cung cấp phiên dịch, hình ảnh và lời ngắn dễ hiểu~Họp nhanh chỉ bằng tiếng Nhật~Từ chối họ tham gia~Quyết định mọi việc thay họ~Lắng nghe tiếng nói đa dạng giúp cộng đồng phục hồi và hỗ trợ nhau.
`.trim().split('\n');
export const LANGUAGES=[{id:'ja',label:'日本語'},{id:'en',label:'English'},{id:'zh',label:'简体中文'},{id:'pt',label:'Português'},{id:'vi',label:'Tiếng Việt'}];
const assets={stock:['stock','食品のストックを示す学習用イラスト'],wall:['wall','人とブロック塀のイラスト'],signs:['signs','複数の案内ピクトグラム'],floor:['floor','避難所の見取り図'],sign:['sign','人、ドア、矢印の学習用ピクトグラム'],map:['map','架空の地図：青い浸水想定区域、家、避難先A'],hands:['hands','手洗いのイラスト']};
export const LEARNING_ROWS=[],LEARNING_TRANSLATIONS=[];
for(let i=0;i<data.length;i+=6){
 const [topic,level,source,img]=data[i].split(' '),versions=data.slice(i+1,i+6).map(line=>line.split('~'));
 if(versions.length!==5||versions.some(row=>row.length!==6))throw new Error('Invalid learning row '+i);
 const [prompt,...rest]=versions[0], media=assets[img]?{src:'./assets/quiz-learning-'+assets[img][0]+'.svg',alt:assets[img][1],stage:'question',illustrative:true}:undefined;
 LEARNING_ROWS.push([topic,level,source,prompt,rest.slice(0,4),0,rest[4],media]);
 LEARNING_TRANSLATIONS.push(Object.fromEntries(LANGUAGES.slice(1).map((l,j)=>{const v=versions[j+1];return [l.id,{prompt:v[0],choices:v.slice(1,5),explanation:v[5]}]})));
}
