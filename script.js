const omikuji = ["大吉", "中吉", "小吉", "吉", "末吉"];

// おみくじデータ

const daikichiMessages = [
    //"一年頑張った自分にご褒美を🎁お気に入りの美容アイテムで贅沢な時間を✨",
    "クリスマスのお出かけには、いつもより少し華やかなメイクで気分を上げて🎄",
    "忘年会ではおいしく食べて、楽しく笑って😊笑顔は最高の美容アイテム💕",
    "年末の忙しい朝こそ、保湿と紫外線対策は忘れずに☀️",
    "冬の乾燥対策は、化粧水だけで終わらず乳液やクリームで潤いを守って🧴",
    "一年の疲れを感じたら、ゆっくりお風呂に浸かって自分をいたわろう🛀",
    "今日はケーキを食べるために生まれてきた日🍰クリスマスって素晴らしい🎅",
    "大掃除より大切なこと❗️それは今日の自分のご機嫌をとること☕️",
    //"まだ間に合う、クリスマスコフレをチェック🎁見ているだけでも気分は華やか✨",
    //"クリスマス限定スイーツ🍰今しか食べれないんだから、楽しまなくちゃ🎄"
];

const chukichiMessages = [
    "忘年会の翌朝は、水分補給と消化のよい朝食で胃腸をいたわって🍵",
    "イルミネーションを見に行くなら、足元からしっかり防寒を🧣",
    "年末のお買い物で歩き疲れたら、足首を回してふくらはぎをほぐそう🦵",
    "冬のリップケアはこまめな保湿が大切💋唇をなめる癖にも気をつけて",
    "お酒を楽しむ日は、お水も一緒に飲んで無理のないペースで乾杯🥂",
    "大掃除で洗剤を使うときは手袋を🧤終わったらハンドクリームで保湿してね",
    //"予定がいっぱい❓全部こなさなくても大丈夫。キャンセルも立派な選択📅",
    "クリスマスプレゼントを選んでいたら、自分の分まで買っちゃった🎁大正解💕",
    //"いつもより少し華やかなネイルで、指先からクリスマス気分を💅",
    //"冬のお出かけは、保湿リップをバックに忍ばせて💋"
];

const shoukichiMessages = [
    "大掃除でホコリを浴びた日は、優しく洗顔して肌を清潔に🫧",
    "寒い日の朝は、肩をゆっくり回して固まった筋肉をほぐそう☺️",
    "年末の夜更かしが続いたら、今日は少し早めに布団に入ろう🛌",
    "お正月の買い出しは重い荷物に注意❗️左右のバランスを意識して持ってね🛍️",
    "冬のかかとは乾燥しがち。お風呂上がりにクリームで保湿を🦶",
    "温かいスープに旬の野菜をたっぷり入れて、体も心もほっこり🍲",
    //"今年できなかったこと❓来年の楽しみに取っておけばいいじゃない🌱",
    "大掃除は引き出し一つで終了❗️今日はそこだけピカピカなら大成功✨",
    //"今年使い切れなかった化粧品、使用期限や状態をチェックして整理しよう🧴",
    //"プレゼント選びに迷ったら、自分が欲しいものを想像してみて🎁"
];

const kichiMessages = [
    "暖房で乾燥しやすい室内は、加湿や換気で心地よい環境を整えて🌿",
    "冬の洗顔はゴシゴシ洗わず、たっぷりの泡で優しく洗ってね🫧",
    "年賀状やスマホで目が疲れたら、遠くを眺めてひと休み👀",
    "おせちの準備で立ちっぱなし❓時々足踏みをして血流を促そう🦶",
    "寒い季節もタンパク質をしっかり摂って、肌と筋肉の健康を守ろう🥚",
    "マフラーやタートルネックが触れる首元は、摩擦と乾燥に気をつけて🧣",
    "冷蔵庫の大掃除は、残り物でごちそうを作るチャンス🍳",
    //"今年の反省会は5分で終了❗️よかったことだけ思い出して乾杯🥂",
    //"クリスマスのごちそうを楽しんだら、翌日はいつもの食事に戻せば大丈夫🍽️",
    //"年末の美容室は混みがち💇‍♀️予約は早めにチェックしてね📱"
];

const suekitiMessages = [
    "年末の忙しさで食事を抜かないように🍙簡単でも栄養補給を忘れずに",
    "冷たい風にさらされた肌は、帰宅後の優しい洗顔と保湿でいたわって🧴",
    "人混みから帰ったら、手洗いを忘れずに🤲",
    "大掃除で無理な姿勢を続けないで❗️腰や膝をいたわりながら少しずつ🧹",
    "疲れがたまった日は、予定を減らして睡眠時間を確保しよう💤",
    "年末の慌ただしい時こそ、温かいお茶でひと息ついて🫖",
    //"やり残したことがあっても大丈夫🙆来年の自分に引き継ぎましょう📦",
    "今年最後の大仕事は、こたつでみかんを食べること🍊異論は認めません❗️",
    //"クリスマスケーキは別腹🍰その別腹、今日は特別営業中🎅",
    //"今年頑張った自分に、ちょっといいハンドクリームをプレゼント🎀"
];

const openDate = new Date();
const openMonth = openDate.getMonth();
const openDay = openDate.getDate();

if (openMonth === 11 && (openDay === 24 || openDay === 25)) {
    document.getElementById("title").textContent = "🎄 美容と健康 おみくじ 🎄";
}

else if (openMonth === 11 && openDay === 31) {
    document.getElementById("title").textContent = "🎍 美容と健康 おみくじ 🎍";
    document.getElementById("omikujiButton").textContent = "🌅 おみくじを引く 🌅";
}

else if (openMonth === 0 && openDay === 1) {
    document.getElementById("title").textContent = "🎍 美容と健康 おみくじ 🎍";
    document.getElementById("omikujiButton").textContent = "🌅 おみくじを引く 🌅";
}

const button = document.getElementById("omikujiButton");

button.addEventListener("click", function() {

    const today = new Date();
    const month = today.getMonth();
    const day = today.getDate();

    if (month === 11 && day === 24) {
        document.getElementById("result").textContent = "メリークリスマス🎄";
        document.getElementById("message").textContent = "今日は自分にもプレゼントを。好きなものを食べて、好きなことをして、心が喜ぶ時間を過ごしましょう🎁";
        return;
    }

    else if (month === 11 && day === 25) {
        document.getElementById("result").textContent = "メリークリスマス🎄";
        document.getElementById("message").textContent = "今日一番の美容液は、あなたの笑顔です。心も体も温かく、幸せなクリスマスをお過ごしください✨";
        return;
    }

    else if (month === 11 && day === 31) {
        document.getElementById("result").textContent = "今年もありがとう🔔";
        document.getElementById("message").textContent = "できたことも、できなかったことも、全部ひっくるめて今年の自分に花丸を💮今年もおみくじを楽しんでくださり、ありがとうございました。どうぞ良いお年をお迎えください。";
        return;
    }

    else if (month === 0 && day === 1) {
        document.getElementById("result").textContent = "あけましておめでとう㊗️";
        document.getElementById("message").textContent = "感謝を胸に素敵な一年のスタートを。皆さまにとって良い一年となりますように。";
        return;
    }

    const result = omikuji[Math.floor(Math.random() * omikuji.length)];

    document.getElementById("result").textContent = result;

    if (result === "大吉") {
        const message = daikichiMessages[Math.floor(Math.random() * daikichiMessages.length)];
        document.getElementById("message").textContent = message;
    }

    else if (result === "中吉") {
        const message = chukichiMessages[Math.floor(Math.random() * chukichiMessages.length)];
        document.getElementById("message").textContent = message;   
    }

    else if (result === "小吉") {
        const message = shoukichiMessages[Math.floor(Math.random() * shoukichiMessages.length)];
        document.getElementById("message").textContent = message;
    }

    else if (result === "吉") {
        const message = kichiMessages[Math.floor(Math.random() * kichiMessages.length)];
        document.getElementById("message").textContent = message;    
    }

    else {
        const message = suekitiMessages[Math.floor(Math.random() * suekitiMessages.length)];
        document.getElementById("message").textContent = message;
    }
    
});

