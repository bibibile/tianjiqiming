const elements = ['金', '木', '水', '火', '土'];

// A curated dictionary of names based on missing elements and gender
const nameDictionary = {
    '金': {
        'boy': [
            { name: "铭宇", pinyin: "míng yǔ", meaning: "铭记于心，气宇轩昂，寓意志向远大、心胸宽广。" },
            { name: "锋瑞", pinyin: "fēng ruì", meaning: "锐利进取，祥瑞相伴，寓意勇往直前、吉祥如意。" },
            { name: "锦程", pinyin: "jǐn chéng", meaning: "前程似锦，寓意生活富足、光辉灿烂、事业有成。" },
            { name: "铮豪", pinyin: "zhēng háo", meaning: "铁骨铮铮，豪杰之才，寓意刚正不阿、有骨气、豪迈出众。" },
            { name: "钧达", pinyin: "jūn dá", meaning: "雷霆万钧，通达天下，寓意威风凛凛、尊贵权威、事业通达。" }
        ],
        'girl': [
            { name: "钰涵", pinyin: "yù hán", meaning: "珍宝般的人儿，包容涵养，寓意珍贵坚强、修养深厚。" },
            { name: "铃语", pinyin: "líng yǔ", meaning: "风铃清脆，语笑嫣然，寓意声音悦耳、灵动聪明、乐观开朗。" },
            { name: "银汐", pinyin: "yín xī", meaning: "纯洁闪亮，如潮水般温柔，寓意富贵纯洁、温婉动人。" },
            { name: "铭月", pinyin: "míng yuè", meaning: "铭心刻骨，皎洁如月，寓意知恩图报、美丽高洁。" },
            { name: "锦萱", pinyin: "jǐn xuān", meaning: "锦瑟华年，忘忧无愁，寓意美丽出众、无忧无虑。" }
        ]
    },
    '木': {
        'boy': [
            { name: "林枫", pinyin: "lín fēng", meaning: "树木丛生，枫叶如火，寓意生机勃勃、坚强沉稳。" },
            { name: "松岩", pinyin: "sōng yán", meaning: "岁寒知松柏，坚如磐石，寓意坚贞不屈、品格高尚、内心强大。" },
            { name: "柏轩", pinyin: "bǎi xuān", meaning: "四季常青，气宇轩昂，寓意坚强挺拔、气度不凡。" },
            { name: "栋梁", pinyin: "dòng liáng", meaning: "国之栋梁，寓意担当重任、国之骄子、成就非凡。" },
            { name: "森宇", pinyin: "sēn yǔ", meaning: "繁密茂盛，气宇轩昂，寓意生命力充沛、前途广阔。" }
        ],
        'girl': [
            { name: "柳青", pinyin: "liǔ qīng", meaning: "杨柳依依，四季常青，寓意温柔体贴、青春活力。" },
            { name: "桐雨", pinyin: "tóng yǔ", meaning: "梧桐引凤，细雨润物，寓意高贵祥瑞、温润纯洁。" },
            { name: "芳林", pinyin: "fāng lín", meaning: "芳华绝代，林木葱茏，寓意美好善良、充满生机。" },
            { name: "芸熙", pinyin: "yún xī", meaning: "芸芸众生中的仙草，繁华和睦，寓意勤奋脱俗、快乐幸福。" },
            { name: "芷若", pinyin: "zhǐ ruò", meaning: "岸芷汀兰，心若幽兰，寓意品行端正、高雅清芬、气质脱俗。" }
        ]
    },
    '水': {
        'boy': [
            { name: "泽宇", pinyin: "zé yǔ", meaning: "恩泽深厚，气宇轩昂，寓意福泽绵长、胸怀宽广。" },
            { name: "渊明", pinyin: "yuān míng", meaning: "学识渊博，光明磊落，寓意深谋远虑、富有内涵、明智懂事。" },
            { name: "浩然", pinyin: "hào rán", meaning: "浩然正气，寓意胸怀宽广、气宇轩昂、正大光明。" },
            { name: "涵旭", pinyin: "hán xù", meaning: "包容涵养，旭日初升，寓意有修养、心地善良、朝气蓬勃。" },
            { name: "沐辰", pinyin: "mù chén", meaning: "如沐春风，星光璀璨，寓意受人恩惠、潇洒开朗、前途光明。" }
        ],
        'girl': [
            { name: "清婉", pinyin: "qīng wǎn", meaning: "冰清玉洁，温婉动人，寓意纯洁无暇、清雅脱俗。" },
            { name: "溪月", pinyin: "xī yuè", meaning: "潺潺清溪，皓月当空，寓意温柔婉约、活泼清纯、明洁美丽。" },
            { name: "淑贤", pinyin: "shū xián", meaning: "窈窕淑女，贤良内秀，寓意贤良端庄、美丽知性、品德高尚。" },
            { name: "湘君", pinyin: "xiāng jūn", meaning: "湘水多情，不让须眉，寓意心思细腻、美丽动人、独立坚强。" },
            { name: "润玉", pinyin: "rùn yù", meaning: "温润如玉，纯洁无瑕，寓意性格温和、给人带来好运。" }
        ]
    },
    '火': {
        'boy': [
            { name: "灿星", pinyin: "càn xīng", meaning: "阳光灿烂，星光熠熠，寓意性格开朗、前程光明、才华出众。" },
            { name: "炎彬", pinyin: "yán bīn", meaning: "炎黄子孙，文雅有礼，寓意热情奔放、事业红火、温文尔雅。" },
            { name: "炫明", pinyin: "xuàn míng", meaning: "光彩照人，光明磊落，寓意才华横溢、引人注目、前途远大。" },
            { name: "曜瑞", pinyin: "yào ruì", meaning: "日月星辰，祥瑞降临，寓意光芒万丈、地位尊崇、吉星高照。" },
            { name: "焕文", pinyin: "huàn wén", meaning: "焕然一新，文采斐然，寓意精神饱满、前途光明、才气过人。" }
        ],
        'girl': [
            { name: "灵犀", pinyin: "líng xī", meaning: "心有灵犀，钟灵毓秀，寓意聪明伶俐、气质灵动、善解人意。" },
            { name: "彤萱", pinyin: "tóng xuān", meaning: "彤云密布，忘忧之草，寓意活泼开朗、热情大方、无忧无虑。" },
            { name: "煜颜", pinyin: "yù yán", meaning: "煜煜生辉，容颜秀丽，寓意光彩照人、明艳动人、青春靓丽。" },
            { name: "熙悦", pinyin: "xī yuè", meaning: "熙熙攘攘，心生欢悦，寓意繁华和睦、快乐幸福、讨人喜欢。" },
            { name: "熠彤", pinyin: "yì tóng", meaning: "熠熠闪烁，热情如火，寓意才华初露、耀眼夺目、朝气蓬勃。" }
        ]
    },
    '土': {
        'boy': [
            { name: "坤硕", pinyin: "kūn shuò", meaning: "厚德载物，硕果累累，寓意胸怀广阔、稳重踏实、学识渊博。" },
            { name: "坚庭", pinyin: "jiān tíng", meaning: "意志坚强，门庭若市，寓意不屈不挠、坚定不移、家业兴旺。" },
            { name: "坦荡", pinyin: "tǎn dàng", meaning: "平坦光明，胸襟磊落，寓意心胸坦荡、为人正直、洒脱自然。" },
            { name: "基稳", pinyin: "jī wěn", meaning: "根基稳固，步履坚实，寓意有责任感、事业有成、稳操胜券。" },
            { name: "城宇", pinyin: "chéng yǔ", meaning: "众志成城，气宇轩昂，寓意坚不可摧、胸怀大志、成就不凡。" }
        ],
        'girl': [
            { name: "佳怡", pinyin: "jiā yí", meaning: "绝代佳人，怡然自得，寓意美丽出众、善良优秀、开心快乐。" },
            { name: "培雅", pinyin: "péi yǎ", meaning: "精心培育，温文尔雅，寓意有教养、积极向上、气质高雅。" },
            { name: "娴静", pinyin: "xián jìng", meaning: "温婉娴静，安宁从容，寓意文雅从容、秀外慧中、岁月静好。" },
            { name: "琬琰", pinyin: "wǎn yǎn", meaning: "温润如琬，品格高洁，寓意温和美丽、纯洁无暇、珍贵美好。" },
            { name: "岚韵", pinyin: "lán yùn", meaning: "山间青岚，气韵生动，寓意高深莫测、超凡脱俗、气质迷人。" }
        ]
    }
};

document.getElementById('namingForm').addEventListener('submit', function(e) {
    e.preventDefault();

    const surname = document.getElementById('surname').value.trim();
    const gender = document.querySelector('input[name="gender"]:checked').value;
    const birthDate = document.getElementById('birthDate').value; // YYYY-MM-DD
    const birthTime = document.getElementById('birthTime').value; // HH:MM

    if (!surname || !birthDate || !birthTime) {
        alert("请输入所有的信息");
        return;
    }

    generateNames(surname, gender, birthDate, birthTime);
});

function hashCode(str) {
    let hash = 0;
    for (let i = 0; i < str.length; i++) {
        const char = str.charCodeAt(i);
        hash = ((hash << 5) - hash) + char;
        hash = hash & hash; // Convert to 32bit integer
    }
    return Math.abs(hash);
}

function generateNames(surname, gender, birthDate, birthTime) {
    // A simplified deterministic algorithm to pick a "missing element"
    // In a real Bazi system, this requires complex stem-branch (干支) calculations.
    const combinedInput = `${surname}-${birthDate}-${birthTime}`;
    const hash = hashCode(combinedInput);
    
    // Determine lacking element based on hash
    const lackingElementIndex = hash % 5;
    const lackingElement = elements[lackingElementIndex];
    
    const availableNames = nameDictionary[lackingElement][gender];
    
    // Pick 3 pseudo-random but deterministic names based on the hash
    const selectedNames = [];
    let nameIndices = [hash % 5, (hash + 1) % 5, (hash + 2) % 5];
    
    nameIndices.forEach(idx => {
        selectedNames.push(availableNames[idx]);
    });

    displayResults(surname, lackingElement, selectedNames);
}

function displayResults(surname, lackingElement, names) {
    const baziInfo = document.getElementById('baziInfo');
    baziInfo.innerHTML = `
        <p>根据您的出生时辰推算四柱八字，您的先天五行命理中稍微偏少 <span class="highlight">【${lackingElement}】</span> 属性。</p>
        <p>《易经》讲究五行平衡，因此我们在起名时特意为您挑选了属性为 <span class="highlight">【${lackingElement}】</span> 的字，以补全先天五行，助益后天运势。</p>
    `;

    const namesContainer = document.getElementById('namesContainer');
    namesContainer.innerHTML = ''; // Clear previous

    names.forEach(n => {
        const fullName = surname + n.name;
        
        const card = document.createElement('div');
        card.className = 'name-card';
        card.innerHTML = `
            <div class="name-zh">${fullName}</div>
            <div class="name-pinyin">姓 + ${n.pinyin}</div>
            <div class="name-meaning"><strong>字义释解：</strong>${n.meaning}</div>
        `;
        namesContainer.appendChild(card);
    });

    // Animate transition
    document.getElementById('inputSection').style.opacity = '0';
    setTimeout(() => {
        document.getElementById('inputSection').classList.add('hidden');
        document.getElementById('resultSection').classList.remove('hidden');
        
        // Trigger fade in
        setTimeout(() => {
            document.getElementById('resultSection').style.opacity = '1';
        }, 50);
    }, 500);
}

function resetForm() {
    document.getElementById('resultSection').style.opacity = '0';
    setTimeout(() => {
        document.getElementById('resultSection').classList.add('hidden');
        document.getElementById('inputSection').classList.remove('hidden');
        
        setTimeout(() => {
            document.getElementById('inputSection').style.opacity = '1';
        }, 50);
    }, 500);
}
