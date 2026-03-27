export const generateHamsterResponse = async (text: string): Promise<string> => {
    // 模擬的な遅延 (1〜3秒)
    await new Promise(resolve => setTimeout(resolve, 1000 + Math.random() * 2000));

    const lowerText = text.toLowerCase();

    if (lowerText.includes('こんにちは') || lowerText.includes('hello')) {
        return 'こんにちはだハム！🐹 今日もいい天気だね〜';
    }
    if (lowerText.includes('かわいい') || lowerText.includes('可愛い')) {
        return 'えへへ、照れるハム〜🌻 もっと褒めてもいいよ？';
    }
    if (lowerText.includes('ご飯') || lowerText.includes('エサ') || lowerText.includes('お腹')) {
        return 'ひまわりの種が食べたいハム！ちょうだいハム！🌻🌻🌻';
    }
    if (lowerText.includes('遊ぼう') || lowerText.includes('遊ぶ')) {
        return '回し車で走るハム！ついてくるハム？💨 それともかくれんぼする？';
    }
    if (lowerText.includes('好き')) {
        return '僕も大好きだハム！ずっと一緒にいてね🐹💕';
    }
    if (lowerText.includes('眠い') || lowerText.includes('寝る')) {
        return 'ふわぁ〜...僕も眠くなってきたハム...おやすみハム💤';
    }

    const endings = ['だハム', 'ハムよ', 'キュッ', 'ハム〜', 'でちゅ'];
    const randomEnding = endings[Math.floor(Math.random() * endings.length)];

    const responses = [
        `「${text}」ってどういうことハム？`,
        `ふむふむ、${text}なんだね！`,
        `へー！そうなんだ${randomEnding}！`,
        `もっと詳しく教えてほしい${randomEnding}！`,
        `わかったハム！${text}だね！`
    ];

    return responses[Math.floor(Math.random() * responses.length)] + randomEnding;
};
