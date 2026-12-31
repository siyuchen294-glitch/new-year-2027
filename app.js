(() => {
  'use strict';

  /* =========================================================
     1. 常量、配色与文案库
     ========================================================= */
  const TARGET_YEAR = 2027;
  const TARGET_TIME = new Date(TARGET_YEAR, 0, 1, 0, 0, 0).getTime();
  const STORAGE_KEY = 'ny2027_wishes_v1';

  const FIREWORK_PALETTES = [
    ['#ffe799', '#ffb84d', '#ff6b4a'], // 鎏金赤焰
    ['#ff9a9e', '#fad0c4', '#ffd166'], // 樱粉流金
    ['#9ef0ff', '#5ec8ff', '#fff3c4'], // 星河冰蓝
    ['#d7a8ff', '#ff82c4', '#ffe9a6'], // 紫微霞光
    ['#8affc1', '#48e5c2', '#fff4b8'], // 青玉翠微
    ['#fff7d6', '#ffd275', '#e59a3c'], // 纯金锦冠
  ];

  const LANTERN_THEMES = {
    amber: {
      bodyTop: '#ffdc8a',
      bodyMid: '#ff9c38',
      bodyBot: '#c94e1c',
      glow: 'rgba(255, 178, 72, 0.42)',
      core: '#fff7d6',
    },
    crimson: {
      bodyTop: '#ff9f8e',
      bodyMid: '#eb493b',
      bodyBot: '#8f171b',
      glow: 'rgba(245, 86, 68, 0.44)',
      core: '#ffe3c4',
    },
    violet: {
      bodyTop: '#e3c7ff',
      bodyMid: '#9f6cf5',
      bodyBot: '#4c268c',
      glow: 'rgba(176, 126, 255, 0.42)',
      core: '#f5e8ff',
    },
    jade: {
      bodyTop: '#d7fff1',
      bodyMid: '#58c9a8',
      bodyBot: '#1d6b5e',
      glow: 'rgba(116, 224, 192, 0.40)',
      core: '#ebfff8',
    },
  };

  const AMBIENT_WISHES = [
    { text: '2027 岁岁常欢愉，年年皆胜意', author: '跨年夜行人', color: 'amber' },
    { text: '愿家人平安健康，灯火可亲', author: '归途人', color: 'crimson' },
    { text: '保持热爱，奔赴下一场山海', author: '追光者', color: 'amber' },
    { text: '所有遗憾留在 2026，2027 轻装前行', author: '星河客', color: 'violet' },
    { text: '心想事成，钱包与灵感一起丰盈', author: '许愿人', color: 'amber' },
    { text: '愿新的一年温柔以待每一个认真生活的人', author: '守岁人', color: 'jade' },
    { text: '万事顺遂，平安喜乐，长乐未央', author: '锦鲤', color: 'crimson' },
  ];

  const FORTUNES = [
    {
      no: '第 〇一 签',
      rank: '上上签',
      title: '星河长明',
      poem: '旧岁霜雪尽消散，\n新年星火照前程。',
      note: '你在过去一年埋下的伏笔，将在 2027 年迎来清晰回响。保持笃定，好消息正在路上。',
      color: '鎏金色',
      action: '开启新计划',
    },
    {
      no: '第 〇二 签',
      rank: '大吉签',
      title: '扶摇直上',
      poem: '长风破浪会有时，\n直挂云帆济沧海。',
      note: '事业与学业迎来突破窗口，敢于跨出舒适区的一步，会带来超出预期的成长。',
      color: '朱砂红',
      action: '主动争取机会',
    },
    {
      no: '第 〇三 签',
      rank: '上上签',
      title: '岁岁安澜',
      poem: '人间烟火常相伴，\n四时安康万事宁。',
      note: '2027 是身心舒展的一年。少一点内耗，多一点松弛，健康与平静就是最好的底气。',
      color: '松石青',
      action: '好好吃顿饭、早点睡',
    },
    {
      no: '第 〇四 签',
      rank: '福禄签',
      title: '金玉满堂',
      poem: '勤耕自有丰年报，\n财源滚滚入柴门。',
      note: '正财稳健，偏有惊喜。善用自己的专长与积累，2027 年收获感满满。',
      color: '琥珀金',
      action: '整理年度小目标',
    },
    {
      no: '第 〇五 签',
      rank: '上上签',
      title: '春风得意',
      poem: '一朝看尽长安花，\n步履生风皆坦途。',
      note: '困扰许久的难题即将柳暗花明，轻舟已过万重山，只管自信向前。',
      color: '绯霞红',
      action: '表达感谢与爱意',
    },
    {
      no: '第 〇六 签',
      rank: '良缘签',
      title: '灯火可亲',
      poem: '山川异域风月同，\n良友知音自相逢。',
      note: '贵人与同频伙伴悄然靠近，真诚交流会为你带来温暖长久的关系与合作。',
      color: '暖橘橙',
      action: '约老友见一面',
    },
    {
      no: '第 〇七 签',
      rank: '灵犀签',
      title: '妙笔生花',
      poem: '灵感如泉涌不绝，\n所思所作皆成章。',
      note: '创造力与学习力在线的一年，适合深耕作品、打磨技能，惊艳所有人。',
      color: '星黛紫',
      action: '记录奇思妙想',
    },
    {
      no: '第 〇八 签',
      rank: '上上签',
      title: '万象更新',
      poem: '冬去春来草木苏，\n人间处处是新途。',
      note: '告别不再适合的旧习惯与旧包袱，2027 会给你一场畅快淋漓的全新开局。',
      color: '月光白',
      action: '断舍离并轻装出发',
    },
    {
      no: '第 〇九 签',
      rank: '锦鲤签',
      title: '吉星高照',
      poem: '行到水穷坐看云，\n自有清风送好音。',
      note: '小确幸接二连三降临，保持好奇与善意，你会不断撞见生活中的意外之喜。',
      color: '锦鲤红',
      action: '说走就走的小旅行',
    },
    {
      no: '第 一〇 签',
      rank: '顺遂签',
      title: '静水流深',
      poem: '不疾不徐行大道，\n岁末回望已成峰。',
      note: '稳扎稳打就是最快的捷径。按自己的节奏前进，年底你会为自己骄傲。',
      color: '墨玉蓝',
      action: '坚持一件热爱的事',
    },
    {
      no: '第 一一 签',
      rank: '上上签',
      title: '喜乐长安',
      poem: '但愿年年常如此，\n眼底有光心有诗。',
      note: '快乐变得更简单，烦恼变得更轻盈。愿你在 2027 依旧保有少年的赤诚与清欢。',
      color: '香槟金',
      action: '拍下此刻的夜空',
    },
    {
      no: '第 一二 签',
      rank: '大吉签',
      title: '如愿以偿',
      poem: '念念不忘必回响，\n所求皆得梦成真。',
      note: '你最挂念的那个心愿正在悄悄靠岸，耐心等待花开，好结果值得期待。',
      color: '赤金红',
      action: '放飞一盏祈福灯',
    },
  ];

  /* =========================================================
     2. Web Audio API 合成音效引擎（零外部资源，离线可用）
     ========================================================= */
  class SoundEngine {
    constructor() {
      this.ctx = null;
      this.enabled = false;
      this.noiseBuffer = null;
    }

    init() {
      if (this.ctx) return;
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return;
      this.ctx = new AudioCtx();
      // 预生成 1.5 秒白噪声缓冲，用于烟花升空呼啸与炸裂声
      const sampleRate = this.ctx.sampleRate;
      const length = Math.floor(sampleRate * 1.5);
      const buffer = this.ctx.createBuffer(1, length, sampleRate);
      const data = buffer.getChannelData(0);
      for (let i = 0; i < length; i++) {
        data[i] = Math.random() * 2 - 1;
      }
      this.noiseBuffer = buffer;
    }

    setEnabled(val) {
      this.enabled = val;
      if (val) {
        this.init();
        if (this.ctx && this.ctx.state === 'suspended') {
          this.ctx.resume();
        }
      }
    }

    playLaunch() {
      if (!this.enabled || !this.ctx || !this.noiseBuffer) return;
      const now = this.ctx.currentTime;
      const src = this.ctx.createBufferSource();
      src.buffer = this.noiseBuffer;

      const filter = this.ctx.createBiquadFilter();
      filter.type = 'bandpass';
      filter.frequency.setValueAtTime(520, now);
      filter.frequency.exponentialRampToValueAtTime(1600, now + 0.32);
      filter.Q.value = 3.2;

      const gain = this.ctx.createGain();
      gain.gain.setValueAtTime(0.001, now);
      gain.gain.linearRampToValueAtTime(0.045, now + 0.06);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.36);

      src.connect(filter);
      filter.connect(gain);
      gain.connect(this.ctx.destination);
      src.start(now);
      src.stop(now + 0.38);
    }

    playBurst(intensity = 1) {
      if (!this.enabled || !this.ctx || !this.noiseBuffer) return;
      const now = this.ctx.currentTime;

      // 低频闷响（烟花礼花弹在远处炸开的胸腔共鸣）
      const osc = this.ctx.createOscillator();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(98 + Math.random() * 24, now);
      osc.frequency.exponentialRampToValueAtTime(32, now + 0.36);

      const oscGain = this.ctx.createGain();
      oscGain.gain.setValueAtTime(0.14 * intensity, now);
      oscGain.gain.exponentialRampToValueAtTime(0.001, now + 0.42);

      osc.connect(oscGain);
      oscGain.connect(this.ctx.destination);
      osc.start(now);
      osc.stop(now + 0.44);

      // 爆裂星火沙沙声
      const src = this.ctx.createBufferSource();
      src.buffer = this.noiseBuffer;

      const filter = this.ctx.createBiquadFilter();
      filter.type = 'bandpass';
      filter.frequency.setValueAtTime(1350 + Math.random() * 600, now);
      filter.frequency.exponentialRampToValueAtTime(320, now + 0.65);
      filter.Q.value = 0.85;

      const gain = this.ctx.createGain();
      gain.gain.setValueAtTime(0.11 * intensity, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.72);

      src.connect(filter);
      filter.connect(gain);
      gain.connect(this.ctx.destination);
      src.start(now);
      src.stop(now + 0.75);
    }

    playChime() {
      if (!this.enabled || !this.ctx) return;
      const now = this.ctx.currentTime;
      // 中国五声音阶（宫商角徵羽）柔美风铃和弦
      const notes = [523.25, 659.25, 783.99, 1046.5];
      notes.forEach((freq, idx) => {
        const osc = this.ctx.createOscillator();
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(freq, now + idx * 0.08);

        const gain = this.ctx.createGain();
        gain.gain.setValueAtTime(0.001, now + idx * 0.08);
        gain.gain.linearRampToValueAtTime(0.06, now + idx * 0.08 + 0.03);
        gain.gain.exponentialRampToValueAtTime(0.0008, now + idx * 0.08 + 1.1);

        osc.connect(gain);
        gain.connect(this.ctx.destination);
        osc.start(now + idx * 0.08);
        osc.stop(now + idx * 0.08 + 1.15);
      });
    }

    playMidnightBell() {
      if (!this.enabled || !this.ctx) return;
      const now = this.ctx.currentTime;
      const chord = [261.63, 392.0, 523.25, 659.25, 783.99, 1046.5];
      chord.forEach((freq, idx) => {
        const osc = this.ctx.createOscillator();
        osc.type = idx < 2 ? 'sine' : 'triangle';
        osc.frequency.setValueAtTime(freq, now + idx * 0.09);

        const gain = this.ctx.createGain();
        gain.gain.setValueAtTime(0.001, now + idx * 0.09);
        gain.gain.linearRampToValueAtTime(idx < 2 ? 0.09 : 0.055, now + idx * 0.09 + 0.04);
        gain.gain.exponentialRampToValueAtTime(0.0006, now + idx * 0.09 + 2.4);

        osc.connect(gain);
        gain.connect(this.ctx.destination);
        osc.start(now + idx * 0.09);
        osc.stop(now + idx * 0.09 + 2.5);
      });
    }
  }

  const sound = new SoundEngine();

  /* =========================================================
     3. 全屏 Canvas 夜空、烟花与孔明灯物理引擎
     ========================================================= */
  const canvas = document.getElementById('sky-canvas');
  const ctx = canvas.getContext('2d');

  let viewW = window.innerWidth;
  let viewH = window.innerHeight;
  let dpr = Math.min(window.devicePixelRatio || 1, 2);

  const stars = [];
  const shootingStars = [];
  const rockets = [];
  const particles = [];
  const lanterns = [];
  const cityLights = [];

  let autoFireworks = true;
  let lastAutoLaunch = 0;
  let finaleEndTime = 0;
  let lastFinaleShot = 0;
  let skyFlash = 0;
  let pointerDown = false;
  let pointerX = 0;
  let pointerY = 0;
  let lastHoldLaunch = 0;
  let isCelebrating = false;

  function rand(min, max) {
    return min + Math.random() * (max - min);
  }

  function pick(arr) {
    return arr[Math.floor(Math.random() * arr.length)];
  }

  function resizeCanvas() {
    viewW = window.innerWidth;
    viewH = window.innerHeight;
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.floor(viewW * dpr);
    canvas.height = Math.floor(viewH * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    initBackdropAssets();
  }

  function initBackdropAssets() {
    stars.length = 0;
    const count = Math.min(180, Math.max(90, Math.floor((viewW * viewH) / 9500)));
    for (let i = 0; i < count; i++) {
      stars.push({
        x: Math.random() * viewW,
        y: Math.random() * viewH * 0.78,
        r: rand(0.55, 1.85),
        phase: Math.random() * Math.PI * 2,
        speed: rand(0.012, 0.036),
        hue: Math.random() < 0.25 ? '#ffe7b3' : Math.random() < 0.5 ? '#d9ecff' : '#ffffff',
      });
    }

    cityLights.length = 0;
    const lightCount = Math.floor(viewW / 18);
    for (let i = 0; i < lightCount; i++) {
      cityLights.push({
        x: (i + Math.random() * 0.7) * 18,
        y: viewH - rand(10, 48),
        w: rand(1.5, 3.2),
        h: rand(1.5, 3.5),
        alpha: rand(0.2, 0.78),
        phase: Math.random() * Math.PI * 2,
        color: Math.random() < 0.75 ? '#ffcf7d' : '#ff8a5b',
      });
    }
  }

  // ----- 烟花火箭 -----
  class Rocket {
    constructor(sx, sy, tx, ty, pattern = null) {
      this.x = sx;
      this.y = sy;
      this.tx = tx;
      this.ty = ty;
      this.palette = pick(FIREWORK_PALETTES);
      this.pattern = pattern || pick(['chrysanthemum', 'willow', 'ring', 'heart', 'crossette', 'brocade']);
      const dist = Math.hypot(tx - sx, ty - sy);
      const flightFrames = Math.max(26, Math.min(52, dist / 14));
      this.vx = (tx - sx) / flightFrames;
      this.vy = (ty - sy) / flightFrames - 0.5 * 0.09 * flightFrames;
      this.gravity = 0.09;
      this.age = 0;
      this.maxAge = flightFrames;
      this.trail = [];
      sound.playLaunch();
    }

    update() {
      this.trail.push({ x: this.x, y: this.y });
      if (this.trail.length > 10) this.trail.shift();

      this.x += this.vx;
      this.y += this.vy;
      this.vy += this.gravity;
      this.age++;

      // 尾部轻微火星
      if (Math.random() < 0.65) {
        particles.push({
          x: this.x + rand(-1.5, 1.5),
          y: this.y + rand(-1.5, 1.5),
          vx: rand(-0.4, 0.4),
          vy: rand(0.4, 1.4),
          alpha: 0.75,
          decay: 0.05,
          size: rand(1.1, 2.0),
          color: '#ffd98a',
          drag: 0.96,
          gravity: 0.03,
          trail: [],
          twinkle: false,
          split: false,
        });
      }

      if (this.age >= this.maxAge || this.vy >= -0.6) {
        explode(this.x, this.y, this.palette, this.pattern);
        return false;
      }
      return true;
    }

    draw() {
      if (this.trail.length < 2) return;
      ctx.save();
      ctx.beginPath();
      ctx.moveTo(this.trail[0].x, this.trail[0].y);
      for (let i = 1; i < this.trail.length; i++) {
        ctx.lineTo(this.trail[i].x, this.trail[i].y);
      }
      ctx.strokeStyle = 'rgba(255, 224, 152, 0.78)';
      ctx.lineWidth = 2.2;
      ctx.lineCap = 'round';
      ctx.stroke();

      ctx.beginPath();
      ctx.arc(this.x, this.y, 2.6, 0, Math.PI * 2);
      ctx.fillStyle = '#fff9e6';
      ctx.fill();
      ctx.restore();
    }
  }

  function explode(x, y, palette, pattern) {
    skyFlash = Math.min(0.24, skyFlash + 0.12);
    sound.playBurst(pattern === 'willow' || pattern === 'brocade' ? 1.15 : 0.95);

    // 中心瞬时闪光粒子
    particles.push({
      x,
      y,
      vx: 0,
      vy: 0,
      alpha: 0.9,
      decay: 0.12,
      size: 28,
      color: palette[0],
      drag: 1,
      gravity: 0,
      trail: [],
      isFlash: true,
    });

    if (pattern === 'heart') {
      const count = 78;
      for (let i = 0; i < count; i++) {
        const t = (Math.PI * 2 * i) / count;
        const hx = 16 * Math.pow(Math.sin(t), 3);
        const hy = -(13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t));
        const scale = rand(0.24, 0.28);
        particles.push({
          x,
          y,
          vx: hx * scale,
          vy: hy * scale,
          alpha: 1,
          decay: rand(0.011, 0.017),
          size: rand(1.9, 3.0),
          color: i % 3 === 0 ? '#ffe7a6' : '#ff6b7a',
          drag: 0.962,
          gravity: 0.036,
          trail: [],
          twinkle: true,
        });
      }
      return;
    }

    if (pattern === 'ring') {
      const count = 64;
      const tilt = rand(0.35, 0.72);
      const rot = rand(-0.5, 0.5);
      for (let ringIdx = 0; ringIdx < 2; ringIdx++) {
        const speedBase = ringIdx === 0 ? 5.6 : 3.2;
        const col = palette[ringIdx % palette.length];
        for (let i = 0; i < count; i++) {
          const angle = (Math.PI * 2 * i) / count;
          const rx = Math.cos(angle) * speedBase;
          const ry = Math.sin(angle) * speedBase * tilt;
          const vx = rx * Math.cos(rot) - ry * Math.sin(rot);
          const vy = rx * Math.sin(rot) + ry * Math.cos(rot);
          particles.push({
            x,
            y,
            vx,
            vy,
            alpha: 1,
            decay: rand(0.012, 0.018),
            size: rand(1.8, 2.8),
            color: col,
            drag: 0.965,
            gravity: 0.035,
            trail: [],
            twinkle: ringIdx === 1,
          });
        }
      }
      return;
    }

    if (pattern === 'willow') {
      const count = 88;
      for (let i = 0; i < count; i++) {
        const angle = Math.random() * Math.PI * 2;
        const speed = rand(1.6, 5.8);
        particles.push({
          x,
          y,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed - 0.5,
          alpha: 1,
          decay: rand(0.0075, 0.012),
          size: rand(1.6, 2.5),
          color: i % 4 === 0 ? '#fff5cf' : '#f5c768',
          drag: 0.955,
          gravity: 0.072,
          trail: [],
          maxTrail: 10,
          twinkle: true,
        });
      }
      return;
    }

    if (pattern === 'crossette') {
      const count = 24;
      for (let i = 0; i < count; i++) {
        const angle = (Math.PI * 2 * i) / count + rand(-0.08, 0.08);
        const speed = rand(4.2, 5.8);
        particles.push({
          x,
          y,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          alpha: 1,
          decay: 0.022,
          size: 2.8,
          color: pick(palette),
          drag: 0.962,
          gravity: 0.04,
          trail: [],
          split: true,
          splitPalette: palette,
        });
      }
      return;
    }

    // chrysanthemum & brocade
    const isBrocade = pattern === 'brocade';
    const count = isBrocade ? 105 : 86;
    for (let i = 0; i < count; i++) {
      const angle = Math.random() * Math.PI * 2;
      const speed = isBrocade
        ? rand(1.5, 6.8)
        : (Math.random() < 0.72 ? rand(4.2, 6.4) : rand(1.6, 3.6));
      particles.push({
        x,
        y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        alpha: 1,
        decay: rand(0.011, 0.018),
        size: rand(1.7, 3.0),
        color: isBrocade ? (i % 2 === 0 ? '#fff5d1' : '#f4be58') : pick(palette),
        drag: 0.962,
        gravity: 0.046,
        trail: [],
        maxTrail: isBrocade ? 8 : 6,
        twinkle: isBrocade || Math.random() < 0.35,
      });
    }
  }

  function launchFirework(tx, ty, pattern = null) {
    const sx = tx + rand(-viewW * 0.14, viewW * 0.14);
    const clampedSx = Math.max(40, Math.min(viewW - 40, sx));
    const sy = viewH + 8;
    const clampedTy = Math.max(70, Math.min(viewH * 0.68, ty));
    rockets.push(new Rocket(clampedSx, sy, tx, clampedTy, pattern));
  }

  function triggerFinale(durationMs = 5600) {
    const now = performance.now();
    finaleEndTime = Math.max(finaleEndTime, now + durationMs);
    // 立即对称齐射 3 发开场
    launchFirework(viewW * 0.28, viewH * 0.28, 'chrysanthemum');
    launchFirework(viewW * 0.5, viewH * 0.22, 'willow');
    launchFirework(viewW * 0.72, viewH * 0.28, 'ring');
  }

  // ----- 孔明灯 -----
  class Lantern {
    constructor({ text, author, color = 'amber', isUser = false, startAtBottom = false }) {
      this.text = text;
      this.author = author || '';
      this.color = LANTERN_THEMES[color] ? color : 'amber';
      this.isUser = isUser;
      this.scale = isUser ? rand(0.95, 1.12) : rand(0.56, 0.86);
      this.x = startAtBottom
        ? viewW * 0.5 + rand(-viewW * 0.18, viewW * 0.18)
        : rand(viewW * 0.06, viewW * 0.94);
      this.y = startAtBottom ? viewH - 40 : rand(viewH * 0.12, viewH * 0.86);
      this.vy = (isUser ? rand(0.46, 0.65) : rand(0.24, 0.44)) * this.scale;
      this.swayPhase = Math.random() * Math.PI * 2;
      this.swaySpeed = rand(0.012, 0.024);
      this.swayAmp = rand(0.25, 0.55);
      this.flickerPhase = Math.random() * Math.PI * 2;
      this.highlightTimer = startAtBottom ? 140 : 0;
    }

    update() {
      this.swayPhase += this.swaySpeed;
      this.flickerPhase += 0.09;
      this.x += Math.sin(this.swayPhase) * this.swayAmp;
      this.y -= this.vy;
      if (this.highlightTimer > 0) this.highlightTimer--;

      if (this.y < -90) {
        this.y = viewH + rand(40, 120);
        this.x = rand(viewW * 0.08, viewW * 0.92);
      }
    }

    draw() {
      const theme = LANTERN_THEMES[this.color];
      const w = 32 * this.scale;
      const h = 44 * this.scale;
      const tilt = Math.sin(this.swayPhase) * 0.065;
      const flicker = 0.92 + Math.sin(this.flickerPhase) * 0.08;

      ctx.save();
      ctx.translate(this.x, this.y);
      ctx.rotate(tilt);

      // 柔和外光晕
      const glowRadius = w * (this.highlightTimer > 0 ? 3.2 : 2.3) * flicker;
      const halo = ctx.createRadialGradient(0, 2, 2, 0, 2, glowRadius);
      halo.addColorStop(0, theme.glow);
      halo.addColorStop(1, 'rgba(0, 0, 0, 0)');
      ctx.fillStyle = halo;
      ctx.beginPath();
      ctx.arc(0, 2, glowRadius, 0, Math.PI * 2);
      ctx.fill();

      // 灯身轮廓（上宽下收的古典孔明灯造型）
      const grad = ctx.createLinearGradient(0, -h * 0.55, 0, h * 0.5);
      grad.addColorStop(0, theme.bodyBot);
      grad.addColorStop(0.42, theme.bodyMid);
      grad.addColorStop(0.88, theme.bodyTop);
      grad.addColorStop(1, theme.core);

      ctx.beginPath();
      ctx.moveTo(-w * 0.36, h * 0.48);
      ctx.quadraticCurveTo(-w * 0.58, 0, -w * 0.46, -h * 0.4);
      ctx.quadraticCurveTo(0, -h * 0.62, w * 0.46, -h * 0.4);
      ctx.quadraticCurveTo(w * 0.58, 0, w * 0.36, h * 0.48);
      ctx.closePath();
      ctx.fillStyle = grad;
      ctx.fill();

      // 内部暖光筋骨线
      ctx.strokeStyle = 'rgba(255, 245, 214, 0.28)';
      ctx.lineWidth = 0.8;
      ctx.beginPath();
      ctx.moveTo(0, -h * 0.52);
      ctx.lineTo(0, h * 0.46);
      ctx.stroke();

      // 底部灯圈与烛火
      ctx.beginPath();
      ctx.ellipse(0, h * 0.48, w * 0.35, h * 0.08, 0, 0, Math.PI * 2);
      ctx.fillStyle = theme.core;
      ctx.globalAlpha = 0.85 * flicker;
      ctx.fill();

      ctx.restore();

      // 用户许愿灯在灯旁展示精致微标签
      if (this.isUser) {
        ctx.save();
        const label = this.text.length > 12 ? this.text.slice(0, 12) + '…' : this.text;
        ctx.font = `12px "Noto Serif SC", "PingFang SC", sans-serif`;
        ctx.textAlign = 'center';
        const textW = ctx.measureText(label).width;
        const px = this.x;
        const py = this.y + h * 0.52 + 18;
        ctx.fillStyle = 'rgba(10, 14, 28, 0.52)';
        roundRect(ctx, px - textW / 2 - 8, py - 12, textW + 16, 18, 9);
        ctx.fill();
        ctx.fillStyle = 'rgba(255, 240, 200, 0.92)';
        ctx.fillText(label, px, py + 1);
        ctx.restore();
      }
    }

    hitTest(px, py) {
      const r = 28 * this.scale;
      return Math.hypot(px - this.x, py - this.y) <= r;
    }
  }

  function roundRect(c, x, y, w, h, r) {
    c.beginPath();
    c.moveTo(x + r, y);
    c.arcTo(x + w, y, x + w, y + h, r);
    c.arcTo(x + w, y + h, x, y + h, r);
    c.arcTo(x, y + h, x, y, r);
    c.arcTo(x, y, x + w, y, r);
    c.closePath();
  }

  // ----- 绘制夜空背景、流星与远山剪影 -----
  function drawSkyBackdrop(now) {
    const skyGrad = ctx.createLinearGradient(0, 0, 0, viewH);
    if (isCelebrating) {
      skyGrad.addColorStop(0, '#090b1d');
      skyGrad.addColorStop(0.55, '#191632');
      skyGrad.addColorStop(0.86, '#301b2e');
      skyGrad.addColorStop(1, '#1a111f');
    } else {
      skyGrad.addColorStop(0, '#040712');
      skyGrad.addColorStop(0.55, '#0b1227');
      skyGrad.addColorStop(0.85, '#171c36');
      skyGrad.addColorStop(1, '#121324');
    }
    ctx.fillStyle = skyGrad;
    ctx.fillRect(0, 0, viewW, viewH);

    // 烟花照亮夜空的瞬时微光
    if (skyFlash > 0.004) {
      ctx.fillStyle = `rgba(255, 206, 128, ${skyFlash * 0.35})`;
      ctx.fillRect(0, 0, viewW, viewH);
      skyFlash *= 0.9;
    }

    // 繁星闪烁
    for (let i = 0; i < stars.length; i++) {
      const s = stars[i];
      s.phase += s.speed;
      const alpha = 0.25 + (Math.sin(s.phase) * 0.5 + 0.5) * 0.72;
      ctx.globalAlpha = alpha;
      ctx.fillStyle = s.hue;
      ctx.beginPath();
      ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.globalAlpha = 1;

    // 偶发流星
    if (Math.random() < 0.0045 && shootingStars.length < 2) {
      shootingStars.push({
        x: rand(viewW * 0.15, viewW * 0.85),
        y: rand(20, viewH * 0.3),
        vx: rand(6, 11) * (Math.random() < 0.5 ? 1 : -1),
        vy: rand(2.5, 5),
        life: 1,
      });
    }
    for (let i = shootingStars.length - 1; i >= 0; i--) {
      const st = shootingStars[i];
      ctx.save();
      const grad = ctx.createLinearGradient(st.x, st.y, st.x - st.vx * 8, st.y - st.vy * 8);
      grad.addColorStop(0, `rgba(255, 248, 224, ${st.life})`);
      grad.addColorStop(1, 'rgba(255, 248, 224, 0)');
      ctx.strokeStyle = grad;
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.moveTo(st.x, st.y);
      ctx.lineTo(st.x - st.vx * 8, st.y - st.vy * 8);
      ctx.stroke();
      ctx.restore();
      st.x += st.vx;
      st.y += st.vy;
      st.life -= 0.028;
      if (st.life <= 0) shootingStars.splice(i, 1);
    }

    // 地平线暖雾微光
    const horizonGlow = ctx.createRadialGradient(
      viewW * 0.5,
      viewH * 1.02,
      20,
      viewW * 0.5,
      viewH * 1.02,
      viewW * 0.65
    );
    horizonGlow.addColorStop(0, isCelebrating ? 'rgba(235, 118, 66, 0.22)' : 'rgba(214, 134, 62, 0.12)');
    horizonGlow.addColorStop(1, 'rgba(0, 0, 0, 0)');
    ctx.fillStyle = horizonGlow;
    ctx.fillRect(0, viewH * 0.55, viewW, viewH * 0.45);

    // 远山剪影（双层层峦）
    drawMountainLayer(viewH * 0.87, 36, 0.0028, 0.8, '#0c1123');
    drawMountainLayer(viewH * 0.92, 24, 0.0046, 2.4, '#080b18');

    // 底部万家灯火微光
    for (let i = 0; i < cityLights.length; i++) {
      const l = cityLights[i];
      const twinkle = 0.65 + 0.35 * Math.sin(now * 0.0018 + l.phase);
      ctx.fillStyle = l.color;
      ctx.globalAlpha = l.alpha * twinkle;
      ctx.fillRect(l.x, l.y, l.w, l.h);
    }
    ctx.globalAlpha = 1;
  }

  function drawMountainLayer(baseY, amp, freq, offset, fill) {
    ctx.beginPath();
    ctx.moveTo(0, viewH);
    const step = 24;
    for (let x = 0; x <= viewW + step; x += step) {
      const y =
        baseY -
        Math.sin(x * freq + offset) * amp -
        Math.cos(x * freq * 2.1 + offset) * (amp * 0.42);
      ctx.lineTo(x, y);
    }
    ctx.lineTo(viewW, viewH);
    ctx.closePath();
    ctx.fillStyle = fill;
    ctx.fill();
  }

  // ----- 主动画循环 -----
  function animate(now) {
    requestAnimationFrame(animate);
    drawSkyBackdrop(now);

    // 孔明灯层
    for (let i = 0; i < lanterns.length; i++) {
      lanterns[i].update();
      lanterns[i].draw();
    }

    // 盛典连发逻辑
    if (now < finaleEndTime && now - lastFinaleShot > 240) {
      lastFinaleShot = now;
      launchFirework(rand(viewW * 0.14, viewW * 0.86), rand(viewH * 0.14, viewH * 0.52));
    } else if (autoFireworks && now - lastAutoLaunch > (isCelebrating ? 780 : 1550)) {
      lastAutoLaunch = now;
      launchFirework(rand(viewW * 0.15, viewW * 0.85), rand(viewH * 0.15, viewH * 0.52));
    }

    // 长按连发烟花
    if (pointerDown && now - lastHoldLaunch > 220) {
      lastHoldLaunch = now;
      launchFirework(pointerX + rand(-28, 28), pointerY + rand(-20, 20));
    }

    // 更新并绘制火箭
    for (let i = rockets.length - 1; i >= 0; i--) {
      if (!rockets[i].update()) {
        rockets.splice(i, 1);
      } else {
        rockets[i].draw();
      }
    }

    // 更新并绘制烟花粒子
    ctx.save();
    ctx.globalCompositeOperation = 'lighter';
    for (let i = particles.length - 1; i >= 0; i--) {
      const p = particles[i];

      if (p.isFlash) {
        const g = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.size * 2.4);
        g.addColorStop(0, `rgba(255, 250, 232, ${p.alpha})`);
        g.addColorStop(1, 'rgba(255, 200, 120, 0)');
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size * 2.4, 0, Math.PI * 2);
        ctx.fill();
        p.alpha -= p.decay;
        p.size += 2.2;
        if (p.alpha <= 0) particles.splice(i, 1);
        continue;
      }

      p.trail.push({ x: p.x, y: p.y });
      const maxT = p.maxTrail || 6;
      if (p.trail.length > maxT) p.trail.shift();

      p.vx *= p.drag;
      p.vy *= p.drag;
      p.vy += p.gravity;
      p.x += p.vx;
      p.y += p.vy;
      p.alpha -= p.decay;

      // Crossette 二次裂变
      if (p.split && p.alpha < 0.56) {
        p.split = false;
        for (let k = 0; k < 6; k++) {
          const a = (Math.PI * 2 * k) / 6 + rand(-0.2, 0.2);
          const sp = rand(1.6, 2.8);
          particles.push({
            x: p.x,
            y: p.y,
            vx: Math.cos(a) * sp,
            vy: Math.sin(a) * sp,
            alpha: 0.95,
            decay: 0.024,
            size: 1.8,
            color: pick(p.splitPalette),
            drag: 0.95,
            gravity: 0.05,
            trail: [],
            twinkle: true,
          });
        }
      }

      if (p.alpha <= 0.02) {
        particles.splice(i, 1);
        continue;
      }

      const drawAlpha = p.twinkle ? p.alpha * (0.55 + Math.random() * 0.45) : p.alpha;
      if (p.trail.length > 1) {
        ctx.beginPath();
        ctx.moveTo(p.trail[0].x, p.trail[0].y);
        for (let j = 1; j < p.trail.length; j++) {
          ctx.lineTo(p.trail[j].x, p.trail[j].y);
        }
        ctx.strokeStyle = p.color;
        ctx.globalAlpha = drawAlpha * 0.55;
        ctx.lineWidth = p.size * 0.85;
        ctx.lineCap = 'round';
        ctx.stroke();
      }

      ctx.globalAlpha = drawAlpha;
      ctx.fillStyle = p.color;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
  }

  /* =========================================================
     4. 画布交互（点击放烟花 / 点灯笼看愿望 / 长按连发）
     ========================================================= */
  let toastTimer = null;
  const lanternToast = document.getElementById('lantern-toast');
  const toastText = document.getElementById('toast-text');
  const toastAuthor = document.getElementById('toast-author');

  function showLanternToast(lantern) {
    toastText.textContent = `“${lantern.text}”`;
    toastAuthor.textContent = lantern.author ? `—— ${lantern.author} 的 2027 心愿` : '—— 2027 祈福天灯';
    lanternToast.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      lanternToast.hidden = true;
    }, 4800);
  }

  canvas.addEventListener('pointerdown', (e) => {
    const rect = canvas.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    // 检查是否点击到孔明灯
    for (let i = lanterns.length - 1; i >= 0; i--) {
      if (lanterns[i].hitTest(x, y)) {
        lanterns[i].highlightTimer = 110;
        showLanternToast(lanterns[i]);
        sound.playChime();
        return;
      }
    }

    pointerDown = true;
    pointerX = x;
    pointerY = y;
    lastHoldLaunch = performance.now();
    launchFirework(x, y);
  });

  canvas.addEventListener('pointermove', (e) => {
    if (!pointerDown) return;
    const rect = canvas.getBoundingClientRect();
    pointerX = e.clientX - rect.left;
    pointerY = e.clientY - rect.top;
  });

  window.addEventListener('pointerup', () => {
    pointerDown = false;
  });

  /* =========================================================
     5. 实时 2027 倒计时 & 零点预演
     ========================================================= */
  const liveClockEl = document.getElementById('live-clock');
  const cellDays = document.getElementById('cell-days');
  const sepDays = document.getElementById('sep-days');
  const cdDays = document.getElementById('cd-days');
  const cdHours = document.getElementById('cd-hours');
  const cdMinutes = document.getElementById('cd-minutes');
  const cdSeconds = document.getElementById('cd-seconds');
  const countdownCaption = document.getElementById('countdown-caption');
  const countdownGrid = document.getElementById('countdown-grid');
  const celebrationBanner = document.getElementById('celebration-banner');
  const celebrationSub = document.getElementById('celebration-sub');
  const finalOverlay = document.getElementById('final-countdown');
  const finalNumEl = document.getElementById('final-countdown-num');
  const previewBtn = document.getElementById('btn-preview');
  const previewLabel = document.getElementById('preview-label');

  let previewMode = false;
  let previewEndTarget = 0;
  let lastFinalSecond = -1;
  let hasTriggeredRealMidnight = Date.now() >= TARGET_TIME;

  function pad2(n) {
    return String(n).padStart(2, '0');
  }

  function enterCelebration(isPreview) {
    isCelebrating = true;
    document.body.classList.add('celebrating');
    finalOverlay.hidden = true;
    countdownGrid.hidden = true;
    countdownCaption.textContent = isPreview ? '零点跨年预演 · 2027 已至' : '2027 年已正式开启';
    celebrationBanner.hidden = false;
    celebrationSub.textContent = isPreview
      ? '愿这一刻的烟火，照亮你崭新的 2027'
      : '星河奔赴，万象更新，祝你新年大吉';
    sound.playMidnightBell();
    triggerFinale(9000);
  }

  function exitPreview() {
    previewMode = false;
    isCelebrating = Date.now() >= TARGET_TIME;
    document.body.classList.toggle('celebrating', isCelebrating);
    finalOverlay.hidden = true;
    previewLabel.textContent = '零点预演';
    previewBtn.classList.remove('active');
    lastFinalSecond = -1;
    updateClockAndCountdown();
  }

  function startPreview() {
    previewMode = true;
    isCelebrating = false;
    document.body.classList.remove('celebrating');
    celebrationBanner.hidden = true;
    countdownGrid.hidden = false;
    countdownCaption.textContent = '零点跨年倒数预演';
    previewEndTarget = Date.now() + 5400;
    lastFinalSecond = -1;
    previewLabel.textContent = '返回实时';
    previewBtn.classList.add('active');
    updateClockAndCountdown();
  }

  function updateClockAndCountdown() {
    const nowDate = new Date();
    liveClockEl.textContent = `${pad2(nowDate.getHours())}:${pad2(nowDate.getMinutes())}:${pad2(nowDate.getSeconds())}`;

    const nowMs = nowDate.getTime();
    const target = previewMode ? previewEndTarget : TARGET_TIME;
    const diff = target - nowMs;

    if (diff <= 0) {
      if (previewMode && !isCelebrating) {
        enterCelebration(true);
      } else if (!previewMode) {
        if (!hasTriggeredRealMidnight) {
          hasTriggeredRealMidnight = true;
          enterCelebration(false);
        } else if (!isCelebrating) {
          isCelebrating = true;
          document.body.classList.add('celebrating');
          countdownGrid.hidden = true;
          celebrationBanner.hidden = false;
          countdownCaption.textContent = '2027 年已正式开启';
        }
      }
      return;
    }

    // 仍在倒计时中
    countdownGrid.hidden = false;
    celebrationBanner.hidden = true;
    if (!previewMode) {
      countdownCaption.textContent = '距离 2027 年零点还有';
    }

    const totalSec = Math.ceil(diff / 1000);
    const days = Math.floor(totalSec / 86400);
    const hours = Math.floor((totalSec % 86400) / 3600);
    const mins = Math.floor((totalSec % 3600) / 60);
    const secs = totalSec % 60;

    if (days > 0) {
      cellDays.hidden = false;
      sepDays.hidden = false;
      cdDays.textContent = pad2(days);
    } else {
      cellDays.hidden = true;
      sepDays.hidden = true;
    }

    cdHours.textContent = pad2(hours);
    cdMinutes.textContent = pad2(mins);
    cdSeconds.textContent = pad2(secs);

    // 最后 5 秒巨型倒数提示
    if (totalSec <= 5 && totalSec >= 1) {
      if (lastFinalSecond !== totalSec) {
        lastFinalSecond = totalSec;
        finalOverlay.hidden = false;
        finalNumEl.textContent = String(totalSec);
        // 重新触发缩放动画
        finalNumEl.style.animation = 'none';
        void finalNumEl.offsetWidth;
        finalNumEl.style.animation = '';
        sound.playChime();
      }
    } else {
      finalOverlay.hidden = true;
    }
  }

  /* =========================================================
     6. 祈福灯管理（本地持久保存）
     ========================================================= */
  const lanternCountEl = document.getElementById('lantern-count');
  const wishForm = document.getElementById('wish-form');
  const wishInput = document.getElementById('wish-input');
  const wishAuthor = document.getElementById('wish-author');
  const savedWishesWrap = document.getElementById('saved-wishes-wrap');
  const savedWishesList = document.getElementById('saved-wishes-list');
  let selectedLanternColor = 'amber';
  let userWishes = [];

  function loadWishes() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) userWishes = parsed;
      }
    } catch (_) {
      userWishes = [];
    }
  }

  function saveWishes() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(userWishes.slice(0, 20)));
    } catch (_) {
      // 忽略隐私模式存储限制
    }
  }

  function initLanterns() {
    lanterns.length = 0;
    AMBIENT_WISHES.forEach((w) => {
      lanterns.push(new Lantern({ ...w, isUser: false, startAtBottom: false }));
    });
    userWishes.forEach((w) => {
      lanterns.push(new Lantern({ ...w, isUser: true, startAtBottom: false }));
    });
    updateLanternUI();
  }

  function updateLanternUI() {
    lanternCountEl.textContent = String(lanterns.length);
    if (userWishes.length === 0) {
      savedWishesWrap.hidden = true;
      return;
    }
    savedWishesWrap.hidden = false;
    savedWishesList.innerHTML = '';
    userWishes.forEach((w) => {
      const li = document.createElement('li');
      const spanText = document.createElement('span');
      spanText.className = 'wish-item-text';
      spanText.textContent = w.text;
      const spanAuthor = document.createElement('span');
      spanAuthor.className = 'wish-item-author';
      spanAuthor.textContent = w.author || '匿名';
      li.appendChild(spanText);
      li.appendChild(spanAuthor);
      savedWishesList.appendChild(li);
    });
  }

  document.querySelectorAll('#wish-presets .chip-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      wishInput.value = btn.textContent.trim();
      wishInput.focus();
    });
  });

  document.querySelectorAll('#lantern-colors .swatch').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('#lantern-colors .swatch').forEach((s) => s.classList.remove('active'));
      btn.classList.add('active');
      selectedLanternColor = btn.dataset.color || 'amber';
    });
  });

  wishForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const text = wishInput.value.trim();
    if (!text) return;
    const author = wishAuthor.value.trim();
    const item = { text, author, color: selectedLanternColor };
    userWishes.unshift(item);
    saveWishes();

    const newLantern = new Lantern({ ...item, isUser: true, startAtBottom: true });
    lanterns.push(newLantern);
    updateLanternUI();
    closeModal('wish-modal');
    wishInput.value = '';

    sound.playChime();
    showLanternToast(newLantern);
    // 附赠一发金色礼花护送祈福灯升空
    launchFirework(newLantern.x, viewH * 0.34, 'willow');
  });

  document.getElementById('btn-clear-wishes').addEventListener('click', () => {
    userWishes = [];
    saveWishes();
    initLanterns();
  });

  /* =========================================================
     7. 2027 新年灵签互动
     ========================================================= */
  const cylinderWrap = document.getElementById('fortune-cylinder');
  const cylinderHint = document.getElementById('cylinder-hint');
  const fortuneResult = document.getElementById('fortune-result');
  const btnDrawFortune = document.getElementById('btn-draw-fortune');
  const btnFortuneToCard = document.getElementById('btn-fortune-to-card');

  const fRank = document.getElementById('fortune-rank');
  const fNo = document.getElementById('fortune-no');
  const fTitle = document.getElementById('fortune-title');
  const fPoem = document.getElementById('fortune-poem');
  const fNote = document.getElementById('fortune-note');
  const fColor = document.getElementById('fortune-color');
  const fDo = document.getElementById('fortune-do');

  let currentFortune = null;
  let drawingFortune = false;

  function drawFortune() {
    if (drawingFortune) return;
    drawingFortune = true;
    fortuneResult.hidden = true;
    cylinderWrap.hidden = false;
    cylinderWrap.classList.add('shaking');
    cylinderHint.textContent = '摇签祈福中…';
    btnDrawFortune.disabled = true;

    setTimeout(() => {
      let chosen = pick(FORTUNES);
      if (currentFortune && FORTUNES.length > 1) {
        while (chosen.title === currentFortune.title) {
          chosen = pick(FORTUNES);
        }
      }
      currentFortune = chosen;

      cylinderWrap.classList.remove('shaking');
      cylinderWrap.hidden = true;
      cylinderHint.textContent = '点击签筒或下方按钮开始抽签';
      fRank.textContent = chosen.rank;
      fNo.textContent = chosen.no;
      fTitle.textContent = chosen.title;
      fPoem.textContent = chosen.poem;
      fNote.textContent = chosen.note;
      fColor.textContent = chosen.color;
      fDo.textContent = chosen.action;

      fortuneResult.hidden = false;
      btnFortuneToCard.hidden = false;
      btnDrawFortune.textContent = '再抽一签';
      btnDrawFortune.disabled = false;
      drawingFortune = false;

      sound.playChime();
      launchFirework(viewW * rand(0.3, 0.7), viewH * 0.28, 'brocade');
    }, 950);
  }

  cylinderWrap.addEventListener('click', drawFortune);
  cylinderWrap.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      drawFortune();
    }
  });
  btnDrawFortune.addEventListener('click', drawFortune);

  btnFortuneToCard.addEventListener('click', () => {
    if (!currentFortune) return;
    closeModal('fortune-modal');
    cardMsgInput.value = `【2027 ${currentFortune.rank} · ${currentFortune.title}】${currentFortune.poem.replace('\n', '')} 愿你新年${currentFortune.action}，万事顺遂！`;
    openModal('card-modal');
    renderGreetingCard();
  });

  /* =========================================================
     8. 高清 2027 新年贺卡生成器（Canvas 900x1350 PNG 导出）
     ========================================================= */
  const cardCanvas = document.getElementById('card-canvas');
  const cardCtx = cardCanvas.getContext('2d');
  const cardToInput = document.getElementById('card-to');
  const cardMsgInput = document.getElementById('card-msg');
  const cardFromInput = document.getElementById('card-from');
  let cardTheme = 'midnight';

  const CARD_THEMES = {
    midnight: {
      bgTop: '#080d20',
      bgMid: '#131d3d',
      bgBot: '#1f1833',
      accent: '#f4ca6f',
      accentSoft: 'rgba(244, 202, 111, 0.32)',
      text: '#fff6e0',
      sub: 'rgba(255, 240, 208, 0.78)',
      seal: '#d83b32',
    },
    crimson: {
      bgTop: '#4c0c13',
      bgMid: '#7d151c',
      bgBot: '#3d090f',
      accent: '#ffd884',
      accentSoft: 'rgba(255, 216, 132, 0.35)',
      text: '#fff5dc',
      sub: 'rgba(255, 236, 202, 0.84)',
      seal: '#e09a38',
    },
    celadon: {
      bgTop: '#0a1f24',
      bgMid: '#13353a',
      bgBot: '#09181d',
      accent: '#ebd197',
      accentSoft: 'rgba(235, 209, 151, 0.32)',
      text: '#f5f2e6',
      sub: 'rgba(232, 240, 234, 0.78)',
      seal: '#c9493b',
    },
  };

  function wrapLines(c, text, maxW) {
    const lines = [];
    const paragraphs = text.split('\n');
    paragraphs.forEach((p) => {
      let line = '';
      for (const ch of p) {
        if (c.measureText(line + ch).width > maxW && line) {
          lines.push(line);
          line = ch;
        } else {
          line += ch;
        }
      }
      if (line) lines.push(line);
    });
    return lines;
  }

  function renderGreetingCard() {
    const W = cardCanvas.width;
    const H = cardCanvas.height;
    const t = CARD_THEMES[cardTheme] || CARD_THEMES.midnight;

    // 背景渐变
    const bg = cardCtx.createLinearGradient(0, 0, 0, H);
    bg.addColorStop(0, t.bgTop);
    bg.addColorStop(0.55, t.bgMid);
    bg.addColorStop(1, t.bgBot);
    cardCtx.fillStyle = bg;
    cardCtx.fillRect(0, 0, W, H);

    // 柔和中心华光
    const glow = cardCtx.createRadialGradient(W * 0.5, H * 0.33, 20, W * 0.5, H * 0.33, 440);
    glow.addColorStop(0, 'rgba(255, 212, 126, 0.22)');
    glow.addColorStop(1, 'rgba(0, 0, 0, 0)');
    cardCtx.fillStyle = glow;
    cardCtx.fillRect(0, 0, W, H);

    // 固定随机星尘
    for (let i = 0; i < 65; i++) {
      const sx = ((i * 197 + 43) % (W - 80)) + 40;
      const sy = ((i * 313 + 71) % (H * 0.55)) + 50;
      const sr = (i % 3) + 1;
      cardCtx.fillStyle = `rgba(255, 242, 204, ${0.22 + (i % 5) * 0.14})`;
      cardCtx.beginPath();
      cardCtx.arc(sx, sy, sr, 0, Math.PI * 2);
      cardCtx.fill();
    }

    // 装饰金线烟花纹样
    drawCardFirework(W * 0.22, H * 0.22, 95, t.accent);
    drawCardFirework(W * 0.78, H * 0.19, 118, t.accent);
    drawCardFirework(W * 0.82, H * 0.42, 62, t.accent);

    // 精致双层金框
    cardCtx.strokeStyle = t.accent;
    cardCtx.lineWidth = 3;
    cardCtx.strokeRect(42, 42, W - 84, H - 84);
    cardCtx.strokeStyle = t.accentSoft;
    cardCtx.lineWidth = 1.5;
    cardCtx.strokeRect(56, 56, W - 112, H - 112);

    // 四角云纹小角标
    const corners = [
      [56, 56, 1, 1],
      [W - 56, 56, -1, 1],
      [56, H - 56, 1, -1],
      [W - 56, H - 56, -1, -1],
    ];
    cardCtx.strokeStyle = t.accent;
    cardCtx.lineWidth = 3;
    corners.forEach(([cx, cy, dx, dy]) => {
      cardCtx.beginPath();
      cardCtx.moveTo(cx, cy + dy * 34);
      cardCtx.lineTo(cx, cy);
      cardCtx.lineTo(cx + dx * 34, cy);
      cardCtx.stroke();
    });

    // 顶部礼序题词
    cardCtx.textAlign = 'center';
    cardCtx.fillStyle = t.accent;
    cardCtx.font = '600 28px "Noto Serif SC", Georgia, serif';
    cardCtx.fillText('岁 序 更 替  ·  华 章 日 新', W / 2, 162);

    // 2027 鎏金大字
    const numGrad = cardCtx.createLinearGradient(W * 0.25, 220, W * 0.75, 420);
    numGrad.addColorStop(0, '#fff7dc');
    numGrad.addColorStop(0.45, '#f5cc70');
    numGrad.addColorStop(1, '#d89b3c');
    cardCtx.fillStyle = numGrad;
    cardCtx.font = '700 186px "Cinzel", Georgia, serif';
    cardCtx.fillText('2027', W / 2, 392);

    // 新年快乐主标题
    cardCtx.fillStyle = t.text;
    cardCtx.font = '700 58px "Noto Serif SC", Georgia, serif';
    cardCtx.fillText('新 年 快 乐', W / 2, 488);

    // 分隔金线与菱形
    cardCtx.strokeStyle = t.accentSoft;
    cardCtx.lineWidth = 2;
    cardCtx.beginPath();
    cardCtx.moveTo(180, 548);
    cardCtx.lineTo(W - 180, 548);
    cardCtx.stroke();
    cardCtx.fillStyle = t.accent;
    cardCtx.save();
    cardCtx.translate(W / 2, 548);
    cardCtx.rotate(Math.PI / 4);
    cardCtx.fillRect(-7, -7, 14, 14);
    cardCtx.restore();

    // 祝福正文卡片区
    const toVal = cardToInput.value.trim();
    const msgVal = cardMsgInput.value.trim() || '愿 2027 平安喜乐，万事胜意。';
    const fromVal = cardFromInput.value.trim();

    let cursorY = 648;
    if (toVal) {
      cardCtx.textAlign = 'left';
      cardCtx.fillStyle = t.accent;
      cardCtx.font = '600 34px "Noto Serif SC", Georgia, serif';
      cardCtx.fillText(`致 ${toVal}：`, 128, cursorY);
      cursorY += 72;
    }

    cardCtx.textAlign = 'left';
    cardCtx.fillStyle = t.text;
    cardCtx.font = '400 38px "Noto Serif SC", Georgia, serif';
    const lines = wrapLines(cardCtx, msgVal, W - 256);
    lines.slice(0, 6).forEach((line) => {
      cardCtx.fillText(line, 128, cursorY);
      cursorY += 64;
    });

    // 落款与红印章
    const footerY = H - 205;
    if (fromVal) {
      cardCtx.textAlign = 'right';
      cardCtx.fillStyle = t.sub;
      cardCtx.font = '500 30px "Noto Serif SC", Georgia, serif';
      cardCtx.fillText(`—— ${fromVal}`, W - 130, footerY);
    }

    // 古典方形朱印
    cardCtx.save();
    cardCtx.fillStyle = t.seal;
    roundRect(cardCtx, 126, footerY - 58, 76, 76, 10);
    cardCtx.fill();
    cardCtx.strokeStyle = 'rgba(255, 240, 204, 0.7)';
    cardCtx.lineWidth = 2;
    roundRect(cardCtx, 132, footerY - 52, 64, 64, 6);
    cardCtx.stroke();
    cardCtx.fillStyle = '#fff5db';
    cardCtx.textAlign = 'center';
    cardCtx.font = '700 28px "Noto Serif SC", serif';
    cardCtx.fillText('新禧', 164, footerY - 22);
    cardCtx.font = '700 24px "Noto Serif SC", serif';
    cardCtx.fillText('大吉', 164, footerY + 4);
    cardCtx.restore();

    // 底部小字
    cardCtx.textAlign = 'center';
    cardCtx.fillStyle = t.accentSoft;
    cardCtx.font = '400 22px "Cinzel", Georgia, serif';
    cardCtx.fillText('HAPPY NEW YEAR  ·  2027', W / 2, H - 96);
  }

  function drawCardFirework(cx, cy, radius, color) {
    cardCtx.save();
    cardCtx.strokeStyle = color;
    const rays = 20;
    for (let i = 0; i < rays; i++) {
      const angle = (Math.PI * 2 * i) / rays;
      const inner = radius * 0.24;
      const outer = i % 2 === 0 ? radius : radius * 0.72;
      cardCtx.globalAlpha = i % 2 === 0 ? 0.42 : 0.24;
      cardCtx.lineWidth = i % 2 === 0 ? 2.2 : 1.3;
      cardCtx.beginPath();
      cardCtx.moveTo(cx + Math.cos(angle) * inner, cy + Math.sin(angle) * inner);
      cardCtx.lineTo(cx + Math.cos(angle) * outer, cy + Math.sin(angle) * outer);
      cardCtx.stroke();

      cardCtx.fillStyle = color;
      cardCtx.beginPath();
      cardCtx.arc(cx + Math.cos(angle) * outer, cy + Math.sin(angle) * outer, 2.5, 0, Math.PI * 2);
      cardCtx.fill();
    }
    cardCtx.restore();
  }

  [cardToInput, cardMsgInput, cardFromInput].forEach((el) => {
    el.addEventListener('input', renderGreetingCard);
  });

  document.querySelectorAll('#card-themes .theme-chip').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('#card-themes .theme-chip').forEach((c) => c.classList.remove('active'));
      btn.classList.add('active');
      cardTheme = btn.dataset.theme || 'midnight';
      renderGreetingCard();
    });
  });

  document.getElementById('btn-download-card').addEventListener('click', () => {
    renderGreetingCard();
    const link = document.createElement('a');
    link.download = '2027-新年贺卡.png';
    link.href = cardCanvas.toDataURL('image/png');
    link.click();
    sound.playChime();
  });

  /* =========================================================
     9. 弹窗与顶部/底部按钮绑定
     ========================================================= */
  function openModal(id) {
    const el = document.getElementById(id);
    if (!el) return;
    el.hidden = false;
  }

  function closeModal(id) {
    const el = document.getElementById(id);
    if (!el) return;
    el.hidden = true;
  }

  document.querySelectorAll('[data-close]').forEach((btn) => {
    const closeTarget = () => {
      const id = btn.getAttribute('data-close');
      if (id) closeModal(id);
    };
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      closeTarget();
    });
  });

  document.querySelectorAll('.modal-backdrop').forEach((backdrop) => {
    backdrop.addEventListener('click', (e) => {
      if (e.target === backdrop) backdrop.hidden = true;
    });
  });

  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      document.querySelectorAll('.modal-backdrop').forEach((m) => (m.hidden = true));
      if (document.body.classList.contains('zen-mode')) {
        toggleZenMode(false);
      }
    }
  });

  // 顶部 HUD 控制
  const btnAutoFw = document.getElementById('btn-auto-fw');
  btnAutoFw.addEventListener('click', () => {
    autoFireworks = !autoFireworks;
    btnAutoFw.classList.toggle('active', autoFireworks);
  });

  const btnSound = document.getElementById('btn-sound');
  const soundIcon = document.getElementById('sound-icon');
  const soundLabel = document.getElementById('sound-label');
  btnSound.addEventListener('click', () => {
    const next = !sound.enabled;
    sound.setEnabled(next);
    btnSound.classList.toggle('active', next);
    soundIcon.textContent = next ? '🔊' : '🔇';
    soundLabel.textContent = next ? '音效开' : '音效关';
    if (next) sound.playChime();
  });

  previewBtn.addEventListener('click', () => {
    if (previewMode) {
      exitPreview();
    } else {
      startPreview();
    }
  });

  const btnZenExit = document.getElementById('btn-zen-exit');
  function toggleZenMode(enable) {
    document.body.classList.toggle('zen-mode', enable);
    btnZenExit.hidden = !enable;
  }

  document.getElementById('btn-zen').addEventListener('click', () => toggleZenMode(true));
  btnZenExit.addEventListener('click', () => toggleZenMode(false));

  // 底部功能坞按钮
  document.getElementById('btn-finale').addEventListener('click', () => {
    triggerFinale(6000);
  });

  document.getElementById('btn-open-wish').addEventListener('click', () => {
    openModal('wish-modal');
    wishInput.focus();
  });

  document.getElementById('btn-open-fortune').addEventListener('click', () => {
    openModal('fortune-modal');
  });

  document.getElementById('btn-open-card').addEventListener('click', () => {
    openModal('card-modal');
    renderGreetingCard();
  });

  /* =========================================================
     10. 启动初始化
     ========================================================= */
  resizeCanvas();
  window.addEventListener('resize', resizeCanvas);

  loadWishes();
  initLanterns();
  renderGreetingCard();
  updateClockAndCountdown();
  setInterval(updateClockAndCountdown, 250);

  // 开场欢迎礼花
  setTimeout(() => {
    launchFirework(viewW * 0.3, viewH * 0.3, 'chrysanthemum');
    setTimeout(() => launchFirework(viewW * 0.7, viewH * 0.26, 'willow'), 320);
  }, 420);

  requestAnimationFrame(animate);
})();
