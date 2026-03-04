// --- 1. 語言資料庫 ---
const i18n = {
    'zh-TW': {
        greeting: "你好，世界",
        subtitle: "歡迎來到程式設計的無限宇宙。",
        btn: "再次問候"
    },
    'en': {
        greeting: "Hello World",
        subtitle: "Welcome to the infinite universe of coding.",
        btn: "Say Hello"
    },
    'jp': {
        greeting: "こんにちは、世界",
        subtitle: "プログラミングの無限の世界へようこそ。",
        btn: "挨拶する"
    },
    'es': {
        greeting: "Hola Mundo",
        subtitle: "Bienvenido al universo infinito de la programación.",
        btn: "Decir Hola"
    },
    'fr': {
        greeting: "Bonjour le monde",
        subtitle: "Bienvenue dans l'univers infini du codage.",
        btn: "Dire Bonjour"
    },
    'code': {
        greeting: "console.log('Hi')",
        subtitle: "System.out.println(\"Welcome Dev\");",
        btn: "Run()"
    }
};

// --- 2. DOM 元素選取 ---
const greetingEl = document.getElementById('greeting-text');
const subtitleEl = document.getElementById('subtitle-text');
const btnTextEl = document.getElementById('btn-text');
const langSelect = document.getElementById('lang-select');
const actionBtn = document.getElementById('action-btn');
const themeToggle = document.getElementById('theme-toggle');

// --- 3. 狀態變數 ---
let currentLang = 'zh-TW';
let isTyping = false;

// --- 4. 核心功能：打字機效果 ---
function typeWriter(text, element, speed = 100) {
    return new Promise((resolve) => {
        element.innerHTML = ''; // 清空
        let i = 0;
        
        // 創建游標
        const cursor = document.createElement('span');
        cursor.className = 'cursor';
        cursor.innerHTML = '&nbsp;';
        element.appendChild(cursor);

        function type() {
            if (i < text.length) {
                // 在游標前插入文字
                cursor.insertAdjacentText('beforebegin', text.charAt(i));
                i++;
                setTimeout(type, speed);
            } else {
                // 完成後移除游標 (可選)
                // cursor.remove(); 
                resolve();
            }
        }
        type();
    });
}

// --- 5. 更新 UI 內容 ---
async function updateContent(lang) {
    if (isTyping) return; // 防止重複觸發
    isTyping = true;

    const data = i18n[lang];
    
    // 更新按鈕文字 (直接切換，不打字)
    btnTextEl.textContent = data.btn;

    // 標題打字效果
    await typeWriter(data.greeting, greetingEl, 80);
    
    // 副標題簡單淡入效果 (模擬)
    subtitleEl.style.opacity = 0;
    subtitleEl.textContent = data.subtitle;
    setTimeout(() => {
        subtitleEl.style.opacity = 1;
    }, 100);

    isTyping = false;
}

// --- 6. 事件監聽 ---

// 語言切換
langSelect.addEventListener('change', (e) => {
    currentLang = e.target.value;
    updateContent(currentLang);
});

// 按鈕點擊 (重新觸發動畫)
actionBtn.addEventListener('click', () => {
    // 增加一點隨機趣味：隨機切換背景圖形顏色 (簡易版)
    document.documentElement.style.setProperty('--primary-color', 
        `hsl(${Math.random() * 360}, 70%, 65%)`);
    updateContent(currentLang);
});

// 日夜間模式切換
themeToggle.addEventListener('click', () => {
    const body = document.body;
    const icon = themeToggle.querySelector('i');
    
    if (body.getAttribute('data-theme') === 'dark') {
        body.setAttribute('data-theme', 'light');
        icon.classList.replace('fa-sun', 'fa-moon');
    } else {
        body.setAttribute('data-theme', 'dark');
        icon.classList.replace('fa-moon', 'fa-sun');
    }
});

// --- 7. 初始化 ---
function init() {
    // 嘗試偵測瀏覽器語言
    const browserLang = navigator.language.slice(0, 2);
    // 簡單對應邏輯
    if (browserLang === 'en') currentLang = 'en';
    else if (browserLang === 'ja') currentLang = 'jp';
    else if (browserLang === 'zh') currentLang = 'zh-TW';
    
    // 設定下拉選單的值
    langSelect.value = i18n[currentLang] ? currentLang : 'en'; // 預設回退到英文
    
    // 執行第一次渲染
    updateContent(langSelect.value);
}

// 啟動
init();