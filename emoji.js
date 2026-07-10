const EMOJI_MAP = {
    '🌍': 'assets/emoji/1f30d.png',
    '🌐': 'assets/emoji/1f310.png',
    '🌦': 'assets/emoji/1f326.png',
    '🌱': 'assets/emoji/1f331.png',
    '🌿': 'assets/emoji/1f33f.png',
    '🎓': 'assets/emoji/1f393.png',
    '🎙': 'assets/emoji/1f399.png',
    '🎥': 'assets/emoji/1f3a5.png',
    '🎬': 'assets/emoji/1f3ac.png',
    '🎭': 'assets/emoji/1f3ad.png',
    '🎮': 'assets/emoji/1f3ae.png',
    '🎯': 'assets/emoji/1f3af.png',
    '🎰': 'assets/emoji/1f3b0.png',
    '🎵': 'assets/emoji/1f3b5.png',
    '🏋': 'assets/emoji/1f3cb.png',
    '🏗': 'assets/emoji/1f3d7.png',
    '🏠': 'assets/emoji/1f3e0.png',
    '🏪': 'assets/emoji/1f3ea.png',
    '🐺': 'assets/emoji/1f43a.png',
    '👁': 'assets/emoji/1f441.png',
    '💉': 'assets/emoji/1f489.png',
    '💣': 'assets/emoji/1f4a3.png',
    '💪': 'assets/emoji/1f4aa.png',
    '💬': 'assets/emoji/1f4ac.png',
    '💰': 'assets/emoji/1f4b0.png',
    '💸': 'assets/emoji/1f4b8.png',
    '💻': 'assets/emoji/1f4bb.png',
    '💾': 'assets/emoji/1f4be.png',
    '📈': 'assets/emoji/1f4c8.png',
    '📊': 'assets/emoji/1f4ca.png',
    '📍': 'assets/emoji/1f4cd.png',
    '📐': 'assets/emoji/1f4d0.png',
    '📚': 'assets/emoji/1f4da.png',
    '📝': 'assets/emoji/1f4dd.png',
    '📡': 'assets/emoji/1f4e1.png',
    '📢': 'assets/emoji/1f4e2.png',
    '📦': 'assets/emoji/1f4e6.png',
    '📱': 'assets/emoji/1f4f1.png',
    '📲': 'assets/emoji/1f4f2.png',
    '🔀': 'assets/emoji/1f500.png',
    '🔍': 'assets/emoji/1f50d.png',
    '🔐': 'assets/emoji/1f510.png',
    '🔒': 'assets/emoji/1f512.png',
    '🔓': 'assets/emoji/1f513.png',
    '🔔': 'assets/emoji/1f514.png',
    '🔗': 'assets/emoji/1f517.png',
    '🔧': 'assets/emoji/1f527.png',
    '🔪': 'assets/emoji/1f52a.png',
    '🔬': 'assets/emoji/1f52c.png',
    '🕵': 'assets/emoji/1f575.png',
    '🕸': 'assets/emoji/1f578.png',
    '🖥': 'assets/emoji/1f5a5.png',
    '🖼': 'assets/emoji/1f5bc.png',
    '🗺': 'assets/emoji/1f5fa.png',
    '😴': 'assets/emoji/1f634.png',
    '🚀': 'assets/emoji/1f680.png',
    '🛒': 'assets/emoji/1f6d2.png',
    '🛠': 'assets/emoji/1f6e0.png',
    '🛡': 'assets/emoji/1f6e1.png',
    '🟡': 'assets/emoji/1f7e1.png',
    '🤖': 'assets/emoji/1f916.png',
    '🤝': 'assets/emoji/1f91d.png',
    '🦁': 'assets/emoji/1f981.png',
    '🧠': 'assets/emoji/1f9e0.png',
    '🧩': 'assets/emoji/1f9e9.png',
    '🧬': 'assets/emoji/1f9ec.png',
    '🩸': 'assets/emoji/1fa78.png',
    '🪟': 'assets/emoji/1fa9f.png',
    '⚙': 'assets/emoji/2699.png',
    '⚡': 'assets/emoji/26a1.png',
    '⚽': 'assets/emoji/26bd.png',
    '⛓': 'assets/emoji/26d3.png',
    '✂': 'assets/emoji/2702.png',
    '✅': 'assets/emoji/2705.png',
    '✈': 'assets/emoji/2708.png'
};

function emojify(str) {
    if (!str) return str;

    const chars = Array.from(String(str));
    let html = '';

    for (const ch of chars) {
        if (ch === '\uFE0F') continue;

        const url = EMOJI_MAP[ch];

        if (url) html += `<img class="emoji-glyph" src="${url}" alt="" loading="lazy">`;
        
        else html += ch;
    }
    
    return html;
}
