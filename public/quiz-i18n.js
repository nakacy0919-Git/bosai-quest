import {plain,LANGUAGES} from './quiz-bank.js?v=20261229atlas';
export {LANGUAGES};
const lines=`
命を守る知識。|Knowledge that saves lives.|守护生命的知识。|Conhecimento que salva vidas.|Kiến thức bảo vệ sự sống.
防災 × 多文化共生の学び|Disaster preparedness & inclusion|防灾与多元文化共生|Prevenção de desastres e inclusão|Phòng chống thiên tai và hòa nhập
知る、考える、伝え合う。災害時の判断を、クイズで体験しよう。|Learn, think and communicate. Practise decisions in disasters.|学习、思考、沟通。通过测验练习灾害时的判断。|Aprenda, pense e comunique. Pratique decisões em desastres.|Học, suy nghĩ và giao tiếp. Luyện quyết định khi có thiên tai.
問題|Question|题目|Questão|Câu hỏi
場面|Topics|主题|Temas|Chủ đề
難易度|Level|难度|Nível|Mức độ
教室シャッフル|Classroom Shuffle|课堂随机问答|Quiz em sala|Quiz lớp học
先生と一緒に、大画面で考える。回答を話し合い、解説を確認。|Discuss answers with the teacher and learn together on a large screen.|与老师一起在大屏幕思考、讨论答案并阅读讲解。|Discuta respostas com o professor e aprenda em uma tela grande.|Thảo luận với giáo viên, học trên màn hình lớn.
出題設定|Set up quiz|设置出题|Configurar quiz|Cài đặt câu hỏi
知識チャレンジ|Knowledge Challenge|知识挑战|Desafio de conhecimento|Thử thách kiến thức
1台のタブレットで対面対戦、または各自の端末で競う。|Play face-to-face on one tablet or compete on separate devices.|用一台平板面对面对战，或各自使用设备竞赛。|Jogue frente a frente em um tablet ou em aparelhos separados.|Đối đầu trên một máy tính bảng hoặc thi trên thiết bị riêng.
遊び方を選ぶ|Choose a mode|选择模式|Escolher modo|Chọn chế độ
遊び方を選ぼう|Choose how to play|选择玩法|Escolha como jogar|Chọn cách chơi
正解1問100ポイント。速さのボーナスはありません。|100 points per correct answer. No speed bonus.|每答对一题得100分，无速度奖励。|100 pontos por resposta certa. Sem bônus de velocidade.|100 điểm mỗi câu đúng. Không thưởng tốc độ.
タブレット対面対戦|Face-to-face tablet|平板面对面对战|Duelo no tablet|Đối đầu trên máy tính bảng
1台のiPad・タブレットを机に置いて、2人で向かい合って対戦。ルーム作成や対戦サーバーは不要。|Two people play facing each other on one tablet. No room or server needed.|两人面对面使用一台平板，无需创建房间或服务器。|Duas pessoas frente a frente em um tablet. Sem sala ou servidor.|Hai người đối diện trên một máy, không cần phòng hay máy chủ.
ホスト（先生）|Host (teacher)|主持人（老师）|Anfitrião (professor)|Chủ phòng (giáo viên)
開催・投影・ライブ順位|Host, project, live rankings|举办、投影、实时排名|Organizar, projetar, ranking ao vivo|Tổ chức, trình chiếu, xếp hạng trực tiếp
参加者（生徒）|Player (student)|参与者（学生）|Participante (aluno)|Người chơi (học sinh)
8桁のコードまたはQRで参加|Join with 8-digit code or QR|用8位代码或二维码加入|Entrar com código de 8 dígitos ou QR|Tham gia bằng mã 8 số hoặc QR
1台で動作確認する|Try on one device|单设备测试|Testar em um aparelho|Thử trên một thiết bị
基本設定|Basic settings|基本设置|Configurações|Cài đặt cơ bản
場面・問題数|Topics and questions|主题与题数|Temas e questões|Chủ đề và số câu
最終確認|Confirm settings|最终确认|Confirmar|Xác nhận
難易度を選ぶ|Choose difficulty|选择难度|Escolher dificuldade|Chọn độ khó
基礎|Core|基础|Básico|Cơ bản
発展|Applied|进阶|Avançado|Nâng cao
ミックス|Mixed|混合|Misto|Hỗn hợp
知っておきたい共通の知識|Essential shared knowledge|共同必备知识|Conhecimentos essenciais|Kiến thức thiết yếu
場面から考える判断・助け合い|Scenario decisions and mutual help|情境判断与互助|Decisões e ajuda mútua|Quyết định tình huống và tương trợ
基礎・発展を混ぜて出題|Mix core and applied questions|混合基础和进阶题|Misturar níveis|Trộn câu cơ bản và nâng cao
考える時間|Thinking time|思考时间|Tempo para pensar|Thời gian suy nghĩ
時間制限なし|No time limit|不限时间|Sem limite de tempo|Không giới hạn thời gian
制限なし|No limit|不限|Sem limite|Không giới hạn
日頃の備え|Preparedness|日常准备|Preparação cotidiana|Chuẩn bị hằng ngày
家庭・学校・地域でできる準備|Home, school and community readiness|家庭、学校、社区的准备|Preparação em casa, escola e comunidade|Chuẩn bị tại nhà, trường và cộng đồng
地震・津波・火災|Earthquakes, tsunami & fire|地震、海啸、火灾|Terremotos, tsunamis e incêndios|Động đất, sóng thần, hỏa hoạn
揺れや火から命を守る|Protect life from shaking and fire|防震防火保护生命|Proteja a vida de tremores e fogo|Bảo vệ tính mạng khi rung lắc và cháy
大雨・台風・避難|Heavy rain, typhoons & evacuation|暴雨、台风、疏散|Chuva forte, tufão e evacuação|Mưa lớn, bão và sơ tán
危険を知り、早めに行動|Recognize danger and act early|认识危险，及早行动|Reconheça riscos e aja cedo|Nhận biết nguy hiểm, hành động sớm
情報・多文化共生|Information & multicultural inclusion|信息与多元文化共生|Informação e inclusão multicultural|Thông tin và hòa nhập đa văn hóa
言葉・文化の違いを越える|Bridge language and cultural differences|跨越语言与文化差异|Supere diferenças de idioma e cultura|Vượt khác biệt ngôn ngữ, văn hóa
避難所・共に暮らす|Shelters & living together|避难所与共同生活|Abrigos e convivência|Nơi trú ẩn và sống cùng nhau
誰も取り残さない環境|Leave no one behind|不让任何人掉队|Não deixar ninguém para trás|Không bỏ ai lại phía sau
物資・食事・支援|Supplies, food & support|物资、食物、支援|Materiais, alimentação e apoio|Vật tư, thực phẩm, hỗ trợ
一人ひとりに必要なものを届ける|Meet individual needs|满足每个人的需求|Atenda necessidades individuais|Đáp ứng nhu cầu từng người
地図・標識・避難経路|Maps, signs & evacuation routes|地图、标志、疏散路线|Mapas, placas e rotas|Bản đồ, biển báo và đường sơ tán
地図とピクトグラムを読み取る|Read maps and pictograms|读懂地图与图示|Leia mapas e pictogramas|Đọc bản đồ và biểu tượng
健康・衛生|Health & hygiene|健康与卫生|Saúde e higiene|Sức khỏe và vệ sinh
避難生活で体と心を守る|Protect body and mind in shelters|保护避难生活中的身心|Proteja corpo e mente no abrigo|Bảo vệ thể chất và tinh thần
復旧・地域の支え合い|Recovery & mutual aid|恢复与社区互助|Recuperação e ajuda mútua|Phục hồi và hỗ trợ cộng đồng
災害の後も共に暮らす|Rebuild together after disasters|灾后共同生活|Reconstruir juntos após desastres|Cùng tái thiết sau thiên tai
出題する場面|Choose topics|选择主题|Escolher temas|Chọn chủ đề
全場面ミックス|All topics|所有主题|Todos os temas|Tất cả chủ đề
全部解除|Clear all|清除全部|Limpar tudo|Bỏ chọn tất cả
問題数|Number of questions|题数|Número de questões|Số câu hỏi
問から選択| available|题可选| disponíveis| câu có sẵn
出題範囲|Topics|出题范围|Temas|Chủ đề
時間|Time|时间|Tempo|Thời gian
問|questions|题|questões|câu
全問|All|全部|Todas|Tất cả
秒|s|秒|s|giây
分|min|分钟|min|phút
秒 / 問|s / question|秒 / 题|s / questão|giây / câu
問題はランダムに出題されます。正解と理由を確認してから次に進みます。|Questions are randomized. Read the answer and explanation before continuing.|随机出题。确认正确答案和原因后再继续。|As questões são aleatórias. Leia a resposta e a explicação antes de avançar.|Câu hỏi ngẫu nhiên. Đọc đáp án và giải thích trước khi tiếp tục.
タブレットを机に置き、両側のプレイヤーが準備ボタンを押すと開始します。|Place the tablet flat. Both players tap Ready to start.|平放平板，两位玩家都点击准备后开始。|Coloque o tablet na mesa. Os dois jogadores tocam em Pronto.|Đặt máy tính bảng trên bàn. Hai người cùng bấm Sẵn sàng.
戻る|Back|返回|Voltar|Quay lại
次へ|Next|下一步|Avançar|Tiếp theo
出題開始|Start quiz|开始答题|Iniciar quiz|Bắt đầu
練習開始|Start practice|开始练习|Iniciar treino|Bắt đầu luyện tập
対面対戦を準備|Prepare face-to-face game|准备面对面对战|Preparar duelo|Chuẩn bị đối đầu
ルームを作る|Create room|创建房间|Criar sala|Tạo phòng
大会に参加|Join challenge|加入挑战|Entrar no desafio|Tham gia thử thách
8桁のルームコード|8-digit room code|8位房间代码|Código de sala de 8 dígitos|Mã phòng 8 số
ニックネーム・チーム名|Nickname / team name|昵称 / 队名|Apelido / equipe|Biệt danh / tên đội
参加する|Join|加入|Entrar|Tham gia
ふりがな|Furigana|日语注音|Furigana|Furigana
全画面|Fullscreen|全屏|Tela cheia|Toàn màn hình
終了|Exit|结束|Sair|Thoát
準備完了！|Ready!|准备好了！|Pronto!|Sẵn sàng!
準備はいい？|Ready?|准备好了吗？|Tudo pronto?|Sẵn sàng chưa?
相手の準備を待っています。|Waiting for the other player.|等待对方准备。|Aguardando o outro jogador.|Đang chờ người kia.
相手と向かい合い、準備ボタンを押してください。|Face your partner and tap Ready.|面对对方并点击准备。|Fique frente a frente e toque em Pronto.|Ngồi đối diện và bấm Sẵn sàng.
準備完了|Ready|已准备|Pronto|Đã sẵn sàng
準備OK|Ready|准备好|Pronto|Sẵn sàng
正解|Correct|正确|Correta|Đúng
正解！|Correct!|正确！|Correto!|Đúng rồi!
正解！ +100 pt|Correct! +100 pt|正确！+100分|Correto! +100 pt|Đúng! +100 điểm
正解を確認|Check the answer|确认正确答案|Confira a resposta|Xem đáp án
正解を確認しよう|Review the answer|确认正确答案|Confira a resposta|Xem đáp án
正解は…|The answer is…|正确答案是…|A resposta é…|Đáp án là…
答えを1つ選ぶ|Choose one answer|选择一个答案|Escolha uma resposta|Chọn một đáp án
残り時間|Time left|剩余时间|Tempo restante|Thời gian còn lại
勝利！|Victory!|获胜！|Vitória!|Chiến thắng!
引き分け！|Draw!|平局！|Empate!|Hòa!
おつかれさま！|Well done!|辛苦了！|Muito bem!|Làm tốt lắm!
相手|Partner|对方|Oponente|Đối thủ
解説を振り返る|Review explanations|回顾讲解|Rever explicações|Xem lại giải thích
学習メニューへ|Learning menu|返回学习菜单|Menu de aprendizagem|Menu học tập
全問終了！|All questions completed!|全部答完！|Todas concluídas!|Hoàn thành tất cả!
相手の終了を待っています。|Waiting for your partner to finish.|等待对方完成。|Aguardando o outro jogador terminar.|Chờ người kia hoàn thành.
一時停止中|Paused|已暂停|Pausado|Tạm dừng
再開|Resume|继续|Retomar|Tiếp tục
一時停止|Pause|暂停|Pausar|Tạm dừng
終了する|Finish|完成|Concluir|Hoàn thành
参考資料|Reference|参考资料|Referência|Tài liệu tham khảo
参考資料を読む|Learning resources|学习资料|Materiais de estudo|Tài liệu học tập
学習終了|Learning complete|学习结束|Aprendizagem concluída|Hoàn thành học tập
正解した問題数|Correct answers|正确题数|Respostas corretas|Số câu đúng
設定に戻る|Back to settings|返回设置|Voltar às configurações|Về cài đặt
なぜ？　解説|Why? Explanation|为什么？讲解|Por quê? Explicação|Vì sao? Giải thích
結果を見る|See results|查看结果|Ver resultado|Xem kết quả
次の問題|Next question|下一题|Próxima questão|Câu tiếp theo
正解を発表|Reveal answer|公布答案|Revelar resposta|Công bố đáp án
挙手を集計（任意）|Count votes (optional)|统计举手（可选）|Contar votos (opcional)|Đếm biểu quyết (tùy chọn)
取消|Clear|清除|Limpar|Xóa
自分の回答|Your answer|你的答案|Sua resposta|Câu trả lời của bạn
結果・振り返り|Results & reflection|结果与反思|Resultado e reflexão|Kết quả và ôn lại
問題と解説|Questions and explanations|题目与讲解|Questões e explicações|Câu hỏi và giải thích
復習する|Start review practice|开始复习|Começar revisão|Bắt đầu ôn tập
復習|Review practice|复习|Revisão|Ôn tập
復習完了！|Review complete!|复习完成！|Revisão concluída!|Ôn tập hoàn tất!
間違えた問題と関連問題を、自分のペースで練習。|Retry missed questions and related problems at your own pace.|按自己的节奏练习错题和相关题。|Refaça os erros e questões relacionadas no seu ritmo.|Luyện câu sai và câu liên quan theo nhịp riêng.
対戦の得点は変わりません。|Competition scores stay unchanged.|对战分数不会改变。|Os pontos do duelo não mudam.|Điểm thi đấu không thay đổi.
結果に戻る|Back to results|返回结果|Voltar ao resultado|Về kết quả
復習を終える|Finish review|结束复习|Encerrar revisão|Kết thúc ôn tập
関連問題でさらに練習|More related practice|练习更多相关题|Mais prática relacionada|Luyện thêm câu liên quan
異なる言語で対戦する場合は、5言語共通問題を選んでください。|Choose the five-language question set to play in different languages.|如需使用不同语言对战，请选择五语共通题库。|Escolha o conjunto de cinco idiomas para jogar em idiomas diferentes.|Chọn bộ câu hỏi 5 ngôn ngữ để chơi bằng các ngôn ngữ khác nhau.
問題の根拠を確認しよう。|Explore the sources behind the questions.|查看题目的参考依据。|Confira as fontes das questões.|Tìm hiểu tài liệu nguồn của câu hỏi.
言語|Language|语言|Idioma|Ngôn ngữ
出題言語|Question language|题目语言|Idioma das questões|Ngôn ngữ câu hỏi
5言語共通問題のみ|Five-language question set|五语共通题库|Questões em cinco idiomas|Bộ câu hỏi 5 ngôn ngữ
日本語の全問題|All Japanese questions|全部日语题|Todas as questões em japonês|Tất cả câu hỏi tiếng Nhật
この問題は日本語版のみです。|This question is currently Japanese-only.|此题目前仅有日语版。|Esta questão só está em japonês.|Câu này hiện chỉ có tiếng Nhật.
学習用の図（実際の標識・地図ではありません）|Practice diagram (not an official sign or map)|学习示意图（非官方标志或地图）|Figura de treino (não é placa ou mapa oficial)|Hình luyện tập (không phải biển/bản đồ chính thức)
身近なまちの防災設備|Disaster-ready town|身边的防灾设施|Prevenção na cidade|Thiết bị phòng thiên tai quanh ta
公園・学校・道の駅の工夫|Parks, schools and roadside stations|公园、学校与道路驿站|Parques, escolas e estações rodoviárias|Công viên, trường học và trạm dừng
多言語防災・データ|Multilingual alerts & data|多语言防灾与数据|Alertas multilíngues e dados|Cảnh báo đa ngôn ngữ và dữ liệu
Safety tips・外国人住民の統計|Safety tips and foreign resident data|Safety tips 与外国居民统计|Safety tips e dados de residentes estrangeiros|Safety tips và số liệu cư dân nước ngoài
防災ギャラリー|Disaster Atlas|防灾图鉴|Atlas de prevenção|Atlas phòng thiên tai
まちの設備・多言語アプリ・統計を写真とグラフで学ぶ|Explore town facilities, multilingual apps and statistics|通过图像和图表认识设施、多语言应用与统计|Explore instalações, aplicativos e estatísticas|Khám phá thiết bị, ứng dụng và số liệu
教育用の架空の場面です。実際の災害時は自治体・気象庁などの最新情報に従ってください。|Fictional learning scenarios. In a real disaster, follow current official local and JMA guidance.|虚构学习情境。实际灾害时请遵循当地政府及气象厅的最新信息。|Cenários fictícios. Em desastres reais, siga as orientações atuais das autoridades locais e da JMA.|Tình huống học tập giả định. Khi có thiên tai thật, theo hướng dẫn mới của chính quyền địa phương và JMA.
`.trim().split('\n').map(x=>x.split('|'));
const dictionary=new Map(lines.map(row=>[row[0],row.slice(1)]));
const idx={en:0,zh:1,pt:2,vi:3};
export function translateUI(str,lang){
 const s=plain(str);if(lang==='ja')return null;
 const exact=dictionary.get(s)?.[idx[lang]];if(exact)return exact;
 const pref=s.match(/^([▣⚠☂◎⌂✚◇↗]) (.+)$/);if(pref){const value=dictionary.get(pref[2])?.[idx[lang]];if(value)return pref[1]+' '+value}
 const dyn=s.match(/^(\d+)(問|分|秒|秒 \/ 問)$/);if(dyn)return dyn[1]+' '+(dictionary.get(dyn[2])?.[idx[lang]]||dyn[2]);
 return null;
}
