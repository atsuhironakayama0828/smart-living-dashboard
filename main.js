/* ============================================
   Smart Living Dashboard - Main Logic
   Mock Data + Clock / Weather / Quote / News / YouTube
   ============================================ */

// ================================================
// Mock Data
// ================================================

const MOCK_WEATHER = {
    temp: 12,
    feelsLike: 9,
    description: '晴れ時々くもり',
    humidity: 55,
    wind: 3.2,
    icon: 'wi-day-cloudy',
    location: '東京都 渋谷区',
};

const MOCK_QUOTES = [
    { text: '最も大切なことは、たった一つの問いを持ち続けることだ。', author: 'アルベルト・アインシュタイン' },
    { text: '未来を予測する最良の方法は、未来を創ることだ。', author: 'アラン・ケイ' },
    { text: 'シンプルであることは、複雑であることよりも難しい。', author: 'スティーブ・ジョブズ' },
    { text: '千里の道も一歩から。', author: '老子' },
    { text: '想像力は知識よりも大切だ。知識には限界があるが、想像力は世界を包み込む。', author: 'アルベルト・アインシュタイン' },
    { text: '人生は自転車に乗るようなものだ。バランスを保つためには走り続けなければならない。', author: 'アルベルト・アインシュタイン' },
    { text: '偉大なことを成し遂げる唯一の方法は、自分のやっていることを愛することだ。', author: 'スティーブ・ジョブズ' },
    { text: 'まず自分が変わらなければ、何も変わらない。', author: 'マハトマ・ガンジー' },
    { text: '完璧を目指すよりまず終わらせろ。', author: 'マーク・ザッカーバーグ' },
    { text: '今日という日は、残りの人生の最初の日である。', author: 'チャールズ・ディードリッヒ' },
];

const MOCK_NEWS = [
    { title: 'Apple、新型M5チップ搭載のMacBook Proを発表。AIパフォーマンスが大幅に向上', source: 'TechCrunch Japan' },
    { title: '日経平均株価、4万2000円台に到達。半導体関連株が牽引', source: '日本経済新聞' },
    { title: 'NASA、火星表面で液体の水の痕跡を新たに発見と報告', source: 'NHKニュース' },
    { title: '東京都、2026年度から公立学校でAIアシスタント導入を検討', source: '朝日新聞デジタル' },
    { title: 'Google DeepMindの新AI「Gemini Ultra 2」、医療診断で人間の専門医を上回る精度', source: 'The Verge Japan' },
];

// Example: A reliable direct MP4 video stream to ensure video decoding works
const VIDEO_STREAM_URL = 'http://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4';
const VIDEO_STREAM_TITLE = 'Big Buck Bunny (Test MP4)';

// ================================================
// Clock Module
// ================================================

const DAY_NAMES = ['日', '月', '火', '水', '木', '金', '土'];

function updateClock() {
    const now = new Date();

    const hours = String(now.getHours()).padStart(2, '0');
    const minutes = String(now.getMinutes()).padStart(2, '0');
    const seconds = String(now.getSeconds()).padStart(2, '0');
    const timeText = `${hours}:${minutes}`;

    const timeEl = document.getElementById('clock-time');
    if (timeEl.textContent !== timeText) timeEl.textContent = timeText;

    const secEl = document.getElementById('clock-seconds');
    if (secEl.textContent !== seconds) secEl.textContent = seconds;

    const year = now.getFullYear();
    const month = now.getMonth() + 1;
    const date = now.getDate();
    const day = DAY_NAMES[now.getDay()];
    const dateText = `${year}年${month}月${date}日（${day}）`;

    const dateEl = document.getElementById('clock-date');
    if (dateEl.textContent !== dateText) dateEl.textContent = dateText;
}

// ================================================
// Weather Module (Mock)
// ================================================

function renderWeather() {
    const w = MOCK_WEATHER;

    const iconEl = document.getElementById('weather-icon');
    iconEl.classList.add(w.icon);

    document.getElementById('weather-temp').textContent = `${w.temp}°`;
    document.getElementById('weather-desc').textContent = w.description;
    document.getElementById('weather-humidity').textContent = `${w.humidity}%`;
    document.getElementById('weather-wind').textContent = `${w.wind} m/s`;
    document.getElementById('weather-feels').textContent = `${w.feelsLike}°`;
    document.getElementById('weather-location').textContent = `📍 ${w.location}`;
}

// ================================================
// Quote Module
// ================================================

let currentQuoteIndex = -1;

function renderQuote() {
    // Pick a random quote different from the current one
    let idx;
    do {
        idx = Math.floor(Math.random() * MOCK_QUOTES.length);
    } while (idx === currentQuoteIndex && MOCK_QUOTES.length > 1);
    currentQuoteIndex = idx;

    const q = MOCK_QUOTES[idx];

    const textEl = document.getElementById('quote-text');
    const authorEl = document.getElementById('quote-author');

    // Fade-out then fade-in
    textEl.style.animation = 'none';
    authorEl.style.animation = 'none';

    // Trigger reflow
    void textEl.offsetWidth;

    textEl.textContent = q.text;
    authorEl.textContent = q.author;

    textEl.style.animation = 'quoteFadeIn 1s ease-out';
    authorEl.style.animation = 'quoteFadeIn 1.2s ease-out';
}

// ================================================
// News Module (Mock)
// ================================================

let isNewsRendered = false;

function renderNews() {
    if (isNewsRendered) return; // Prevent re-rendering and flickering

    const listEl = document.getElementById('news-list');
    listEl.innerHTML = '';

    MOCK_NEWS.forEach((item) => {
        const li = document.createElement('li');
        li.className = 'news-item';
        li.innerHTML = `
      <div class="news-item-title">${item.title}</div>
      <div class="news-item-source">${item.source}</div>
    `;
        listEl.appendChild(li);
    });

    isNewsRendered = true;
}

// ================================================
// YouTube IFrame Player Module
// ================================================

let ytPlayer = null;

// Called automatically by YouTube IFrame API when ready
function onYouTubeIframeAPIReady() {
    console.log('✅ YouTube IFrame API ready');
}

const isCastDevice = navigator.userAgent.includes('CrKey');

/**
 * Show YouTube player (fullscreen bg in browser, thumbnail in Chromecast)
 * and hide the CAF player.
 */
function showYouTubePlayer() {
    const castPlayer = document.getElementById('cast-player');
    const bgLayer = document.getElementById('youtube-bg-layer');
    const thumbnail = document.getElementById('youtube-thumbnail');
    if (castPlayer) castPlayer.style.display = 'none';

    if (isCastDevice) {
        // Chromecast: show thumbnail, keep iframe off-screen for audio
        if (bgLayer) {
            bgLayer.style.display = 'none';
            bgLayer.classList.add('audio-only');
        }
        if (thumbnail) thumbnail.style.display = 'block';
    } else {
        // Browser: show fullscreen YouTube video
        if (bgLayer) {
            bgLayer.classList.remove('audio-only');
            bgLayer.style.display = 'block';
        }
        if (thumbnail) thumbnail.style.display = 'none';
    }
}

/**
 * Show the CAF player and hide YouTube elements.
 */
function showCastPlayer() {
    const castPlayer = document.getElementById('cast-player');
    const bgLayer = document.getElementById('youtube-bg-layer');
    const thumbnail = document.getElementById('youtube-thumbnail');
    if (castPlayer) castPlayer.style.display = '';
    if (bgLayer) {
        bgLayer.style.display = 'none';
        bgLayer.classList.remove('audio-only');
    }
    if (thumbnail) thumbnail.style.display = 'none';
}

/**
 * Play a YouTube video by its video ID.
 * - Browser: IFrame Player API with fullscreen video
 * - Chromecast: IFrame Player for audio + thumbnail image for visual
 */
function playYouTubeVideo(videoId, title) {
    showYouTubePlayer();

    // Update thumbnail for Chromecast visual
    const thumbnail = document.getElementById('youtube-thumbnail');
    if (thumbnail) {
        thumbnail.src = `https://img.youtube.com/vi/${videoId}/maxresdefault.jpg`;
    }

    if (ytPlayer) {
        ytPlayer.loadVideoById(videoId);
    } else if (typeof YT !== 'undefined' && YT.Player) {
        ytPlayer = new YT.Player('youtube-iframe-player', {
            width: '100%',
            height: '100%',
            videoId: videoId,
            playerVars: {
                autoplay: 1,
                controls: 0,
                modestbranding: 1,
                rel: 0,
                showinfo: 0,
                iv_load_policy: 3,
                fs: 0,
                disablekb: 1,
                playsinline: 1,
            },
            events: {
                onReady: (event) => {
                    console.log('✅ YouTube player ready, playing:', videoId);
                    event.target.playVideo();
                },
                onError: (event) => {
                    console.error('❌ YouTube player error:', event.data);
                },
            },
        });
    } else {
        console.warn('⚠️ YouTube IFrame API not ready, retrying...');
        setTimeout(() => playYouTubeVideo(videoId, title), 500);
        return;
    }

    document.getElementById('youtube-title').textContent = title || `YouTube: ${videoId}`;
    console.log(`▶️ Playing YouTube video: ${videoId}`);
}

// ================================================
// CAF Native Media Player Module
// ================================================

function playNativeVideo(url, title) {
    if (typeof cast === 'undefined' || !cast.framework) {
        console.warn('⚠️ Cannot play native video outside of Chromecast environment');
        return;
    }

    showCastPlayer();

    const context = cast.framework.CastReceiverContext.getInstance();
    const playerManager = context.getPlayerManager();

    // Create MediaInformation object
    const mediaInfo = new cast.framework.messages.MediaInformation();
    mediaInfo.contentId = url;

    // Explicitly add metadata so Chromecast UI doesn't fall back to "Audio/Idle" screen
    const metadata = new cast.framework.messages.GenericMediaMetadata();
    metadata.title = title;
    mediaInfo.metadata = metadata;

    // Set appropriate content type based on URL extension
    if (url.includes('.m3u8')) {
        mediaInfo.contentType = 'application/x-mpegurl'; // HLS
        mediaInfo.streamType = cast.framework.messages.StreamType.LIVE;
    } else {
        mediaInfo.contentType = 'video/mp4';
        mediaInfo.streamType = cast.framework.messages.StreamType.BUFFERED;
    }

    const request = new cast.framework.messages.LoadRequestData();
    request.media = mediaInfo;
    request.autoplay = true;

    // Load and play the media
    playerManager.load(request)
        .then(() => {
            console.log('✅ Native video loaded successfully');
            document.getElementById('youtube-title').textContent = title || 'Now Playing';
        })
        .catch((error) => {
            console.error('❌ Failed to load native video:', error);
        });
}

// ================================================
// Cast Receiver - Message Handler
// ================================================

const CAST_NAMESPACE = 'urn:x-cast:com.smartliving.dashboard';

function initCastReceiver() {
    // Check if running inside a Chromecast receiver context
    if (typeof cast === 'undefined' || !cast.framework) {
        console.log('ℹ️ Cast Receiver SDK not available (running in browser)');
        return;
    }

    const context = cast.framework.CastReceiverContext.getInstance();
    const options = new cast.framework.CastReceiverOptions();
    options.disableIdleTimeout = true; // Dashboard should stay on forever

    // Register custom message handler for our namespace
    context.addCustomMessageListener(CAST_NAMESPACE, (event) => {
        console.log('📩 Received Cast message:', event.data);
        handleCastMessage(event.data);
    });

    context.start(options);
    console.log('✅ Cast Receiver initialized');
}

function handleCastMessage(data) {
    let message;

    // Parse JSON string if needed
    if (typeof data === 'string') {
        try {
            message = JSON.parse(data);
        } catch (e) {
            console.error('❌ Failed to parse Cast message:', e);
            return;
        }
    } else {
        message = data;
    }

    const { type, payload } = message;

    switch (type) {
        case 'quote':
            // Update displayed quote from Sender
            if (payload && payload.text) {
                const textEl = document.getElementById('quote-text');
                const authorEl = document.getElementById('quote-author');

                textEl.style.animation = 'none';
                authorEl.style.animation = 'none';
                void textEl.offsetWidth;

                textEl.textContent = payload.text;
                authorEl.textContent = payload.author || '';

                textEl.style.animation = 'quoteFadeIn 1s ease-out';
                authorEl.style.animation = 'quoteFadeIn 1.2s ease-out';
            }
            break;

        case 'youtube':
            if (payload && payload.videoId) {
                playYouTubeVideo(payload.videoId, payload.title);
            }
            break;

        default:
            console.warn('⚠️ Unknown Cast message type:', type);
    }
}

// ================================================
// Display Scaling Module
// ================================================

function handleResize() {
    // Chromecastのハードウェア動画レイヤー（コンポジター）のバグを防ぐため、
    // JavaScriptによる dashboard-container への `zoom` や `transform: scale` 指定を無効化します。
    // 代わりに CSS の 100vw / 100vh と Flexbox によって、TV画面 (16:9) に自然にフィットさせます。
}

// ================================================
// Initialization
// ================================================

function init() {
    // Initial scaling and listen to window resize
    handleResize();
    window.addEventListener('resize', handleResize);

    // Clock: update immediately, then every second
    updateClock();
    setInterval(updateClock, 1000);

    // Weather (mock)
    renderWeather();

    // Quote: show one, then rotate every 30 seconds
    renderQuote();
    setInterval(renderQuote, 30000);

    // News (mock)
    renderNews();

    // Always initialize Cast receiver so it can handle messages when connected
    initCastReceiver();

    if (isCastDevice) {
        // Chromecast: use CAF native player by default
        showCastPlayer();
        setTimeout(() => {
            playNativeVideo(VIDEO_STREAM_URL, VIDEO_STREAM_TITLE);
        }, 1000);
    } else {
        // Browser: use YouTube IFrame player
        console.log('ℹ️ Browser mode: using YouTube IFrame player');
        showYouTubePlayer();
        setTimeout(() => {
            playYouTubeVideo('jfKfPfyJRdk', 'Lo-Fi Hip Hop Radio');
        }, 1000);
    }
}

// Start everything when DOM is ready
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
} else {
    init();
}
