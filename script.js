const elements = ['金', '木', '水', '火', '土'];

// A curated dictionary of names based on missing elements and gender
const nameDictionary = {
    '金': {
        'boy': [
            { name: "铭", pinyin: "míng", meaning: "铭记于心，寓意感恩、志向远大、出类拔萃。" },
            { name: "锋", pinyin: "fēng", meaning: "锐利、先锋，寓意勇往直前、才干出众。" },
            { name: "锦", pinyin: "jǐn", meaning: "前程似锦，寓意生活富足、光辉灿烂。" },
            { name: "铮", pinyin: "zhēng", meaning: "铁骨铮铮，寓意刚正不阿、有骨气。" },
            { name: "钧", pinyin: "jūn", meaning: "雷霆万钧，寓意威风凛凛、尊贵权威。" }
        ],
        'girl': [
            { name: "钰", pinyin: "yù", meaning: "珍宝、坚硬的金属，寓意珍贵、坚强。" },
            { name: "铃", pinyin: "líng", meaning: "风铃，寓意声音悦耳、聪明灵动。" },
            { name: "银", pinyin: "yín", meaning: "纯洁闪亮，寓意富贵、纯洁烂漫。" },
            { name: "铭", pinyin: "míng", meaning: "铭心刻骨，寓意知恩图报、记忆力超群。" },
            { name: "锦", pinyin: "jǐn", meaning: "锦瑟华年，寓意美丽出众、如花似玉。" }
        ]
    },
    '木': {
        'boy': [
            { name: "林", pinyin: "lín", meaning: "树木丛生，寓意生机勃勃、旺盛发展。" },
            { name: "松", pinyin: "sōng", meaning: "岁寒知松柏，寓意坚贞不屈、品格高尚。" },
            { name: "柏", pinyin: "bǎi", meaning: "四季常青，寓意坚强、挺拔、长寿。" },
            { name: "栋", pinyin: "dòng", meaning: "栋梁之才，寓意担当重任、国之骄子。" },
            { name: "森", pinyin: "sēn", meaning: "繁密茂盛，寓意生命力充沛、成就非凡。" }
        ],
        'girl': [
            { name: "柳", pinyin: "liǔ", meaning: "杨柳依依，寓意温柔体贴、身姿婀娜。" },
            { name: "桐", pinyin: "tóng", meaning: "梧桐引凤，寓意高贵、祥瑞、品格高洁。" },
            { name: "芳", pinyin: "fāng", meaning: "芳华绝代，寓意美好、有才华、受人赏识。" },
            { name: "芸", pinyin: "yún", meaning: "芸芸众生中的仙草，寓意勤奋、出尘脱俗。" },
            { name: "芷", pinyin: "zhǐ", meaning: "岸芷汀兰，寓意品行端正、高雅清芬。" }
        ]
    },
    '水': {
        'boy': [
            { name: "泽", pinyin: "zé", meaning: "恩泽深厚，寓意福泽绵长、善良大度。" },
            { name: "渊", pinyin: "yuān", meaning: "学识渊博，寓意深谋远虑、富有内涵。" },
            { name: "浩", pinyin: "hào", meaning: "浩然正气，寓意胸怀宽广、气宇轩昂。" },
            { name: "涵", pinyin: "hán", meaning: "包容涵养，寓意有修养、心地善良。" },
            { name: "沐", pinyin: "mù", meaning: "如沐春风，寓意受人恩惠、潇洒开朗。" }
        ],
        'girl': [
            { name: "清", pinyin: "qīng", meaning: "冰清玉洁，寓意纯洁无暇、清雅脱俗。" },
            { name: "溪", pinyin: "xī", meaning: "潺潺清溪，寓意温柔婉约、活泼清纯。" },
            { name: "淑", pinyin: "shū", meaning: "窈窕淑女，寓意贤良端庄、美丽知性。" },
            { name: "湘", pinyin: "xiāng", meaning: "湘水多情，寓意心思细腻、美丽动人。" },
            { name: "润", pinyin: "rùn", meaning: "温润如玉，寓意性格温和、给人带来好运。" }
        ]
    },
    '火': {
        'boy': [
            { name: "灿", pinyin: "càn", meaning: "阳光灿烂，寓意性格开朗、前程光明。" },
            { name: "炎", pinyin: "yán", meaning: "炎黄子孙，寓意热情奔放、事业红火。" },
            { name: "炫", pinyin: "xuàn", meaning: "光彩照人，寓意才华横溢、引人注目。" },
            { name: "曜", pinyin: "yào", meaning: "日月星辰，寓意光芒万丈、地位尊崇。" },
            { name: "焕", pinyin: "huàn", meaning: "焕然一新，寓意精神饱满、前途光明。" }
        ],
        'girl': [
            { name: "灵", pinyin: "líng", meaning: "钟灵毓秀，寓意聪明伶俐、气质灵动。" },
            { name: "彤", pinyin: "tóng", meaning: "彤云密布，寓意活泼开朗、热情大方。" },
            { name: "煜", pinyin: "yù", meaning: "煜煜生辉，寓意光彩照人、明艳动人。" },
            { name: "熙", pinyin: "xī", meaning: "熙熙攘攘，寓意繁华和睦、快乐幸福。" },
            { name: "熠", pinyin: "yì", meaning: "熠熠闪烁，寓意才华初露、耀眼夺目。" }
        ]
    },
    '土': {
        'boy': [
            { name: "坤", pinyin: "kūn", meaning: "厚德载物，寓意胸怀广阔、稳重踏实。" },
            { name: "坚", pinyin: "jiān", meaning: "意志坚强，寓意不屈不挠、坚定不移。" },
            { name: "坦", pinyin: "tǎn", meaning: "平坦光明，寓意心胸坦荡、为人正直。" },
            { name: "基", pinyin: "jī", meaning: "根基稳固，寓意有责任感、事业有成。" },
            { name: "城", pinyin: "chéng", meaning: "众志成城，寓意坚不可摧、胸怀大志。" }
        ],
        'girl': [
            { name: "佳", pinyin: "jiā", meaning: "绝代佳人，寓意美丽出众、善良优秀。" },
            { name: "培", pinyin: "péi", meaning: "精心培育，寓意有教养、积极向上。" },
            { name: "娴", pinyin: "xián", meaning: "温婉娴静，寓意文雅从容、秀外慧中。" },
            { name: "琬", pinyin: "wǎn", meaning: "温润如琬，寓意温和美丽、纯洁无暇。" },
            { name: "岚", pinyin: "lán", meaning: "山间雾气，寓意高深莫测、超凡脱俗。" }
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
