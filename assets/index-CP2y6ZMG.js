(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const n of document.querySelectorAll('link[rel="modulepreload"]'))s(n);new MutationObserver(n=>{for(const a of n)if(a.type==="childList")for(const r of a.addedNodes)r.tagName==="LINK"&&r.rel==="modulepreload"&&s(r)}).observe(document,{childList:!0,subtree:!0});function t(n){const a={};return n.integrity&&(a.integrity=n.integrity),n.referrerPolicy&&(a.referrerPolicy=n.referrerPolicy),n.crossOrigin==="use-credentials"?a.credentials="include":n.crossOrigin==="anonymous"?a.credentials="omit":a.credentials="same-origin",a}function s(n){if(n.ep)return;n.ep=!0;const a=t(n);fetch(n.href,a)}})();const f=[{id:"cave20",index:"01 / 10",year:460,phase:"早期 · 昙曜五窟",cave:"第 20 窟",era:"北魏和平初年 · 460年",title:"露天大佛",desc:"通高十三点七米，前壁虽已坍塌，大佛端坐武周山麓，呼吸光影间笑意照见千年。",image:"./assets/yungang_01_cave20.jpg",mode:4,hotspots:[{id:"c20_face",x:.51,y:.35,name:"大佛慈目与高鼻",note:"双目微垂、鼻梁高挺，融合犍陀罗雄浑与北魏皇家气度。"},{id:"c20_side",x:.77,y:.56,name:"西侧胁侍立佛",note:"大佛身畔现存胁侍立佛，通肩袈裟衣纹如阶梯般规整有力。"}],beamRadius:.25,maxReveal:.48},{id:"caisson_shanxi",index:"02 / 10",year:464,phase:"早期 · 云冈平棊藻井",cave:"第 7 / 9 窟穹顶",era:"北魏 · 山西云冈莲花藻井",title:"莲花飞天藻井",desc:"仰望山西石窟与古建独有的平棊藻井，八角重檐间莲华缓转，飞天绕顶而舞。",image:"./assets/mural_03_caisson.png",mode:2,hotspots:[{id:"cs_lotus",x:.5,y:.5,name:"金箔宝相莲心",note:"穹顶正中十六瓣重瓣莲花随光缓缓流转，象征佛国天宫穹宇。"},{id:"cs_apsara",x:.34,y:.38,name:"绕井飞天伎乐",note:"八角井框外飞天飘带灵动舒展，串联起北魏与盛唐的审美脉络。"}],beamRadius:.27,maxReveal:.56},{id:"cave6",index:"03 / 10",year:465,phase:"早期 · 昙曜五窟",cave:"幽窟石龛",era:"北魏早期 · 465年",title:"石龛微光禅佛",desc:"幽深岩壁之内，一缕微光掠过佛面与浮雕小佛，粗粝砂岩在明暗之间悄然苏醒。",image:"./assets/yungang_02_cave6.jpg",mode:3,hotspots:[{id:"c6_niche",x:.5,y:.48,name:"龛楣千佛浮雕",note:"一束斜光掠过龛内坐佛，岩壁凿痕与千佛浅浮雕历历在目。"}],beamRadius:.26,maxReveal:.5},{id:"cave18",index:"04 / 10",year:468,phase:"早期 · 昙曜五窟",cave:"第 18 窟",era:"北魏 · 468年",title:"千佛袈裟立佛",desc:"主尊立佛身披千佛袈裟，百尊小佛雕琢于衣褶之间，微光拂过衣袂如生波澜。",image:"./assets/yungang_04_cave18.jpg",mode:3,hotspots:[{id:"c18_robe",x:.42,y:.52,name:"千佛袈裟衣纹",note:"以细腻阴刻在厚重袈裟上雕出百余尊坐佛，堪称北魏石刻奇迹。"},{id:"c18_disciple",x:.87,y:.6,name:"迦叶尊者雕像",note:"右侧胁侍弟子面容深邃传神，体现北魏早期写实造像巅峰。"}],beamRadius:.24,maxReveal:.48},{id:"three_hares",index:"05 / 10",year:474,phase:"中期 · 晋北瑞兽藻井",cave:"山西藻井遗珍",era:"北魏 · 丝路东传纹样",title:"三兔共耳瑞兽井",desc:"三兔首尾相逐、共借三耳，内环随微光缓缓轮转，演绎生生不息的东方宇宙观。",image:"./assets/mural_02_three_hares.png",mode:1,hotspots:[{id:"th_center",x:.5,y:.5,name:"三兔轮转金盘",note:"每只兔子各有两耳，合之却仅三耳，随视线与光束不断循环追逐。"}],beamRadius:.26,maxReveal:.54},{id:"collapsed",index:"06 / 10",year:476,phase:"中期 · 皇家营建",cave:"西崖崩窟",era:"北魏太和初年 · 476年",title:"残壁群佛造像",desc:"虽历经千余年风雨剥蚀，残存石壁上依然佛龛林立，沉静诉说平城往事。",image:"./assets/yungang_06_collapsed.jpg",mode:0,hotspots:[{id:"col_group",x:.52,y:.46,name:"崖壁莲座群像",note:"砂岩层理与雕刻线条交错，开启「古光」可见昔日贴金彩绘余韵。"}],beamRadius:.25,maxReveal:.46},{id:"cave12",index:"07 / 10",year:484,phase:"中期 · 五华洞盛期",cave:"五华洞窟檐",era:"北魏开凿 · 山西木构彩画",title:"雕梁彩绘龙首",desc:"依崖而建的山西千年木构窟檐，梁枋之上彩绘斑驳，威严龙首衔环凝目。",image:"./assets/yungang_03_cave12.jpg",mode:0,hotspots:[{id:"c12_dragon",x:.49,y:.46,name:"衔环彩绘龙首",note:"木雕龙首衔铜环悬于梁下，守护五华洞数百年风雨。"}],beamRadius:.24,maxReveal:.46},{id:"paintings",index:"08 / 10",year:489,phase:"中期 · 五华洞盛期",cave:"五华洞深处",era:"北魏太和盛期 · 489年",title:"洞窟彩绘本生图",desc:"石青、朱砂、赭石历经千年仍艳丽如初，飞云飘带在微光下轻轻流淌。",image:"./assets/yungang_07_paintings.jpg",mode:2,hotspots:[{id:"p_pigment",x:.5,y:.5,name:"矿物彩绘纹饰",note:"北魏至辽金多次重妆，青绿与朱红在暖光下泛起温润光泽。"}],beamRadius:.26,maxReveal:.48},{id:"statue",index:"09 / 10",year:494,phase:"晚期 · 秀骨清像",cave:"皇家主窟",era:"北魏孝文帝改制 · 494年",title:"北魏庄严大佛",desc:"褒衣博带，神情安详。佛光轻拂金容，孝文帝改制后的中原雅韵凝为永恒。",image:"./assets/yungang_08_statue.jpg",mode:4,hotspots:[{id:"st_face",x:.5,y:.38,name:"秀骨清像佛颜",note:"眉宇清朗、唇角微扬，标志云冈造像由雄浑走向典雅。"},{id:"st_robe",x:.5,y:.66,name:"褒衣博带袈裟",note:"宽袖垂裳的汉式服制取代袒右肩式，开启中原佛教艺术新纪元。"}],beamRadius:.25,maxReveal:.48},{id:"relief",index:"10 / 10",year:524,phase:"晚期 · 秀骨清像",cave:"五华洞内壁",era:"北魏晚期 · 524年",title:"彩绘佛像与千佛壁",desc:"石青、朱砂与贴金历经千年犹存，火焰背光随光流转，万千佛影豁然开朗。",image:"./assets/yungang_05_relief.jpg",mode:4,hotspots:[{id:"r_buddha",x:.74,y:.34,name:"贴金佛颜与火焰背光",note:"贴金佛面与彩绘火焰纹背光交相辉映，照见千年，一眼北魏。"},{id:"r_wall",x:.22,y:.46,name:"满壁彩绘千佛龛",note:"层叠小佛与护法列立四壁，还原北魏“真容巨壮、穷诸巧丽”之貌。"}],beamRadius:.26,maxReveal:.52}],W=f.reduce((o,e)=>o+e.hotspots.length,0),we=`#version 300 es
in vec2 aPos;
out vec2 vUv;
void main() {
  vUv = aPos * 0.5 + 0.5;
  gl_Position = vec4(aPos, 0.0, 1.0);
}
`,Ee=`#version 300 es
precision highp float;

in vec2 vUv;
out vec4 fragColor;

uniform sampler2D uTexCurr;
uniform sampler2D uTexPrev;
uniform vec2 uResolution;
uniform vec2 uTexSize;
uniform vec2 uLightPos;       // normalized [0..1]
uniform float uBeamRadius;    // normalized to height
uniform float uTime;
uniform float uReveal;        // 0 = flashlight only, ~0.5 = moody cave bloom
uniform float uAwaken;        // 0 -> 1 golden sacred radiance intensity
uniform float uFade;          // 0 = pitch black passage, 1 = full scene visible
uniform float uBlend;         // 0 -> 1 silky cross-dissolve between prev & curr cave
uniform float uZoom;          // continuous scroll zoom
uniform vec2 uPan;            // subtle parallax drift
uniform int uMode;            // 0=stone shimmer, 1=three hares rotate, 2=caisson lotus rotate, 3=flowing robes/clouds, 4=living Buddha radiance
uniform vec2 uHotspot;        // normalized aura center
uniform float uAncient;       // 0 = 今光, 1 = 古光

uniform vec2 uCrop;
uniform vec2 uPrevCrop;
uniform float uPrevZoom;
uniform int uPrevMode;
uniform vec2 uPrevTexSize;
uniform float uDoorOpen;
uniform float uPassage;
uniform float uExitGlow;

vec2 rotate2d(vec2 p, float a) {
  float c = cos(a), s = sin(a);
  return vec2(p.x * c - p.y * s, p.x * s + p.y * c);
}

// Crisp wide/distant ancient temple double doors with stationary carved stone pillars
vec3 gate(vec2 screen, float aspect) {
  float theta = uDoorOpen * 1.54;
  float side = screen.x < 0.0 ? -1.0 : 1.0;
  float hinge = 0.295; // outer wooden door hinge; stone pillars beyond 0.295 stay fixed!
  float inFrame = step(abs(screen.x), hinge);
  float fromHinge = hinge - abs(screen.x);
  float local = fromHinge / max(cos(theta) - fromHinge * sin(theta) * 1.65, 0.001);
  float depth = max(local, 0.0) * sin(theta);
  vec2 photoDoor = vec2(side * (hinge - local), screen.y * (1.0 + depth * 1.35));
  vec2 photo = mix(screen, photoDoor, inFrame);
  vec2 uv = photo * uCrop + 0.5;
  float leaf = mix(1.0, step(local, hinge) * step(abs(uv.y - 0.5), 0.5), inFrame);
  vec2 aim = vec2(uLightPos.x - 0.5, 0.5 - uLightPos.y);
  vec2 offset = (screen - aim) * vec2(aspect, 1.0);
  float torch = exp(-3.4 * dot(offset, offset));
  float centerGlow = exp(-6.5 * dot(screen * vec2(aspect, 1.0), screen * vec2(aspect, 1.0)));
  float seam = exp(-abs(screen.x) * 8.5 - screen.y * screen.y * 6.5);
  vec3 gold = vec3(1.0, 0.62, 0.25) * seam * smoothstep(0.0, 0.16, uDoorOpen);
  vec3 wood = texture(uTexCurr, uv).rgb * (0.36 + 0.64 * torch + 0.20 * centerGlow) * vec3(1.02, 0.94, 0.84);
  return mix(gold, wood, leaf) * uFade;
}

float dust(vec2 pos, vec2 light) {
  float motes = 0.0;
  for (int layer = 0; layer < 3; layer++) {
    float z = float(layer);
    vec2 grid = pos * (10.0 + z * 5.0) + vec2(uTime * (0.11 + z * 0.07), -uTime * 0.16);
    vec2 cell = floor(grid);
    vec2 seed = fract(sin(vec2(dot(cell, vec2(127.1, 311.7)), dot(cell, vec2(269.5, 183.3)))) * 43758.5453);
    vec2 center = 0.14 + 0.72 * seed + 0.05 * sin(uTime * 0.72 + seed * 35.0);
    float d = length(fract(grid) - center);
    motes += (1.0 - smoothstep(0.012, 0.057 + z * 0.008, d)) * seed.x;
  }
  return motes * (0.08 + 0.92 * exp(-9.0 * dot(pos - light, pos - light)));
}

float luma(vec3 c) {
  return dot(c, vec3(0.299, 0.587, 0.114));
}

// Living motion for Shanxi Caissons, Flying Apsaras & Yungang Buddhas!
vec2 animateUv(vec2 uv, int mode, float awaken, float time, float aspect) {
  vec2 p = uv;
  if (mode == 1) {
    // Mode 1: Three Hares Caisson — smooth counter-rotating concentric rings
    vec2 d = uv - 0.5;
    vec2 dAsp = vec2(d.x * aspect, d.y);
    float r = length(dAsp);
    float innerMask = 1.0 - smoothstep(0.16, 0.21, r);
    float midMask = smoothstep(0.21, 0.25, r) * (1.0 - smoothstep(0.38, 0.43, r));
    float speed = 0.14 + 0.22 * awaken;
    vec2 rot = rotate2d(dAsp, time * speed * innerMask - time * 0.055 * midMask);
    p = vec2(rot.x / aspect, rot.y) + 0.5;
  } else if (mode == 2) {
    // Mode 2: Shanxi Lotus & Flying Apsaras Caisson — rotating lotus center + gentle silk breeze
    vec2 d = uv - 0.5;
    vec2 dAsp = vec2(d.x * aspect, d.y);
    float r = length(dAsp);
    float lotusMask = 1.0 - smoothstep(0.15, 0.23, r);
    vec2 rot = rotate2d(dAsp, time * (0.09 + 0.14 * awaken) * lotusMask);
    p = vec2(rot.x / aspect, rot.y) + 0.5;
    float outerWave = smoothstep(0.24, 0.42, r) * (0.002 + 0.0025 * awaken);
    p.x += sin(uv.y * 14.0 + time * 1.4) * outerWave;
    p.y += cos(uv.x * 12.0 + time * 1.1) * outerWave;
  } else if (mode == 3 || mode == 4) {
    // Mode 3 & 4: Living Buddha — keep face calm & solemn while robes, clouds & mandorla gently breathe/ripple!
    float dCenter = length(uv - vec2(0.5, 0.40));
    float outerMask = smoothstep(0.15, 0.36, dCenter);
    float breath = sin(time * 1.25) * 0.004 * (0.5 + 0.5 * awaken);
    p += (uv - 0.5) * breath;
    p.x += sin(uv.y * 16.0 - time * 1.5) * 0.0022 * outerMask * (0.4 + 0.6 * awaken);
    p.y += cos(uv.x * 12.0 + time * 1.1) * 0.0018 * outerMask * (0.4 + 0.6 * awaken);
  }
  return clamp(p, 0.001, 0.999);
}

vec3 restoreAncientPigment(vec3 col, float relief) {
  float y = luma(col);
  vec3 sat = mix(vec3(y), col, 1.95);
  vec3 lapisShadow = vec3(0.16, 0.24, 0.34);
  vec3 cinnabarMid = vec3(0.76, 0.36, 0.22);
  vec3 goldLeafHi  = vec3(0.98, 0.80, 0.42);
  vec3 mineralTint = mix(lapisShadow, cinnabarMid, smoothstep(0.14, 0.52, y));
  mineralTint = mix(mineralTint, goldLeafHi, smoothstep(0.50, 0.86, y));
  vec3 restored = mix(sat, sat * 0.45 + mineralTint * 0.72, 0.58);
  restored += vec3(0.96, 0.76, 0.34) * smoothstep(0.55, 0.95, relief) * 0.16;
  return restored;
}

void main() {
  float screenAspect = uResolution.x / uResolution.y;
  vec2 screen = vec2(vUv.x, 1.0 - vUv.y) - 0.5;
  if (uDoorOpen >= 0.0) {
    fragColor = vec4(gate(screen + uPan, screenAspect), 1.0);
    return;
  }

  vec2 uvBase = screen * uCrop / uZoom + 0.5 + uPan;
  float maskCurr = 1.0 - smoothstep(0.475, 0.50, max(abs(uvBase.x - 0.5), abs(uvBase.y - 0.5)));
  float texAspect = uTexSize.x / max(uTexSize.y, 1.0);
  vec2 uv = animateUv(uvBase, uMode, uAwaken, uTime, texAspect);
  vec3 colCurr = texture(uTexCurr, uv).rgb * maskCurr;

  vec2 uvPrevBase = screen * uPrevCrop / uPrevZoom + 0.5 + uPan;
  float maskPrev = 1.0 - smoothstep(0.475, 0.50, max(abs(uvPrevBase.x - 0.5), abs(uvPrevBase.y - 0.5)));
  float prevTexAspect = uPrevTexSize.x / max(uPrevTexSize.y, 1.0);
  vec2 uvPrev = animateUv(uvPrevBase, uPrevMode, uAwaken, uTime, prevTexAspect);
  vec3 colPrev = texture(uTexPrev, uvPrev).rgb * maskPrev;

  float tBlend = smoothstep(0.0, 1.0, uBlend);
  float imageMask = mix(maskPrev, maskCurr, tBlend);
  vec3 baseCol = mix(colPrev, colCurr, tBlend);

  // Real-time Sobel surface normal from sandstone relief luminance
  vec2 texel = 1.6 / max(uTexSize, vec2(512.0));
  float tl = luma(texture(uTexCurr, uv + vec2(-texel.x, -texel.y)).rgb);
  float t  = luma(texture(uTexCurr, uv + vec2( 0.0,     -texel.y)).rgb);
  float tr = luma(texture(uTexCurr, uv + vec2( texel.x, -texel.y)).rgb);
  float l  = luma(texture(uTexCurr, uv + vec2(-texel.x,  0.0    )).rgb);
  float r  = luma(texture(uTexCurr, uv + vec2( texel.x,  0.0    )).rgb);
  float bl = luma(texture(uTexCurr, uv + vec2(-texel.x,  texel.y)).rgb);
  float b  = luma(texture(uTexCurr, uv + vec2( 0.0,      texel.y)).rgb);
  float br = luma(texture(uTexCurr, uv + vec2( texel.x,  texel.y)).rgb);

  float dx = (tr + 2.0 * r + br) - (tl + 2.0 * l + bl);
  float dy = (bl + 2.0 * b + br) - (tl + 2.0 * t + tr);
  vec3 normal = normalize(vec3(-dx * 3.1, dy * 3.1, 1.0));

  vec2 fragPos = vec2(vUv.x * screenAspect, vUv.y);
  vec2 lightPos = vec2(uLightPos.x * screenAspect, uLightPos.y);
  vec2 toLight = lightPos - fragPos;
  float dist = length(toLight);

  float flicker = 1.0 + 0.016 * sin(uTime * 5.3) + 0.01 * sin(uTime * 10.9 + 1.2);
  float radius = uBeamRadius * flicker;

  float core  = exp(-pow(dist / max(radius * 0.42, 0.01), 2.0));
  float halo  = exp(-pow(dist / max(radius * 0.90, 0.01), 2.2));
  float outer = exp(-pow(dist / max(radius * 1.42, 0.01), 2.5));
  float beam  = clamp(core * 0.58 + halo * 0.72 + outer * 0.20, 0.0, 1.38);

  vec3 lightDir = normalize(vec3(toLight, 0.25));
  float diffuse = clamp(dot(normal, lightDir), 0.30, 1.32);

  float ancientMask = clamp(uAncient * smoothstep(0.18, 0.92, halo), 0.0, 1.0);
  vec3 workingCol = mix(baseCol, restoreAncientPigment(baseCol, diffuse), ancientMask);
  float restoreEdge = exp(-pow((dist - radius * 0.88) / max(radius * 0.08, 0.01), 2.0)) * uAncient;

  vec3 viewDir = vec3(0.0, 0.0, 1.0);
  vec3 halfVec = normalize(lightDir + viewDir);
  float spec = pow(max(dot(normal, halfVec), 0.0), 26.0);
  float warmMask = smoothstep(0.14, 0.56, workingCol.r - workingCol.b * 0.4) * smoothstep(0.20, 0.68, luma(workingCol));
  vec3 stoneGlint = vec3(1.0, 0.84, 0.48) * spec * (0.015 + 0.09 * warmMask + 0.08 * ancientMask);

  vec3 lampTint = mix(vec3(0.84, 0.58, 0.34), vec3(1.08, 0.96, 0.80), clamp(core * 1.2, 0.0, 1.0));
  lampTint = mix(lampTint, vec3(1.12, 0.92, 0.64), ancientMask * 0.45);

  float ambientCave = 0.0005;
  vec3 litByBeam = workingCol * (ambientCave + beam * diffuse * lampTint) + stoneGlint * beam;
  litByBeam += vec3(1.0, 0.78, 0.36) * restoreEdge * 0.22;

  float radialVig = 1.0 - smoothstep(0.24, 0.88, length((vUv - 0.5) * vec2(screenAspect, 1.0)));
  vec3 fullLit = workingCol * (0.48 + 0.22 * diffuse) * mix(0.05, 0.86, radialVig) * vec3(1.02, 0.88, 0.70) + stoneGlint * 0.28;

  vec3 color = mix(litByBeam, max(litByBeam, fullLit), uReveal);

  if (uAwaken > 0.001) {
    vec2 hsPos = vec2(uHotspot.x * screenAspect, 1.0 - uHotspot.y);
    float dHs = length(fragPos - hsPos);
    float ringRadius = 0.08 + 0.19 * (1.0 - uAwaken);
    float edge = exp(-pow((dHs - ringRadius) / 0.013, 2.0));
    color += vec3(1.0, 0.69, 0.28) * edge * uAwaken * 0.09;
    float pulse = 0.86 + 0.14 * sin(uTime * 2.1);

    if (uMode == 4 || uMode == 3) {
      float angle = atan(fragPos.y - hsPos.y, fragPos.x - hsPos.x);
      float rays = 0.5 + 0.5 * sin(angle * 10.0 + uTime * 0.65);
      float aura = exp(-pow(dHs / 0.34, 2.0));
      color += vec3(1.0, 0.82, 0.44) * aura * (0.11 + 0.07 * rays) * uAwaken * pulse;
    } else if (uMode == 1 || uMode == 2) {
      float ring = exp(-pow((dHs - 0.22) / 0.055, 2.0));
      float inner = exp(-pow(dHs / 0.26, 2.0));
      color += vec3(1.0, 0.83, 0.46) * (ring * 0.16 + inner * 0.11) * uAwaken * pulse;
    } else {
      float aura = exp(-pow(dHs / 0.38, 2.0));
      color += vec3(1.0, 0.84, 0.48) * aura * 0.09 * uAwaken * pulse;
    }
  }

  color *= imageMask * uFade;
  color += vec3(0.12, 0.084, 0.05) * uPassage * core * (0.06 + 0.14 * diffuse);
  color = color / (color + vec3(0.37));
  color += vec3(1.0, 0.72, 0.34) * dust(fragPos, lightPos) * (0.19 + 0.18 * uAwaken) * max(uFade, uPassage);

  if (uExitGlow > 0.0) {
    float radiusExit = 0.0025 + pow(uExitGlow, 3.5) * length(vec2(screenAspect, 1.0));
    float d = length(screen * vec2(screenAspect, 1.25));
    float daylight = 1.0 - smoothstep(radiusExit * 0.55, radiusExit * 1.24, d);
    float scatter = exp(-d / (0.011 + radiusExit * 0.42));
    vec3 warm = mix(vec3(0.92, 0.53, 0.21), vec3(1.0, 0.92, 0.73), daylight);
    color = mix(color, warm, clamp(daylight + scatter * 0.42, 0.0, 1.0) * smoothstep(0.0, 0.09, uExitGlow));
  }

  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;class be{constructor(e){if(this.canvas=e,this.gl=e.getContext("webgl2",{antialias:!0,alpha:!1,powerPreference:"high-performance"}),!this.gl)throw new Error("WebGL2 not supported");this.textures=new Map,this.texSizes=new Map,this._initProgram(),this._initQuad(),this._createFallbackTexture(),this.resize()}_compile(e,t){const s=this.gl,n=s.createShader(e);if(s.shaderSource(n,t),s.compileShader(n),!s.getShaderParameter(n,s.COMPILE_STATUS))throw new Error(s.getShaderInfoLog(n));return n}_initProgram(){const e=this.gl,t=e.createProgram();if(e.attachShader(t,this._compile(e.VERTEX_SHADER,we)),e.attachShader(t,this._compile(e.FRAGMENT_SHADER,Ee)),e.linkProgram(t),!e.getProgramParameter(t,e.LINK_STATUS))throw new Error(e.getProgramInfoLog(t));e.useProgram(t),this.prog=t;const s=["uTexCurr","uTexPrev","uResolution","uTexSize","uLightPos","uBeamRadius","uTime","uReveal","uAwaken","uFade","uBlend","uZoom","uPan","uMode","uHotspot","uAncient","uCrop","uPrevCrop","uPrevZoom","uPrevMode","uPrevTexSize","uDoorOpen","uExitGlow","uPassage"];this.u={},s.forEach(n=>{this.u[n]=e.getUniformLocation(t,n)})}_initQuad(){const e=this.gl,t=e.createVertexArray();e.bindVertexArray(t);const s=e.createBuffer();e.bindBuffer(e.ARRAY_BUFFER,s),e.bufferData(e.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),e.STATIC_DRAW);const n=e.getAttribLocation(this.prog,"aPos");e.enableVertexAttribArray(n),e.vertexAttribPointer(n,2,e.FLOAT,!1,0,0),this.vao=t}_createFallbackTexture(){const e=this.gl,t=e.createTexture();e.bindTexture(e.TEXTURE_2D,t),e.texImage2D(e.TEXTURE_2D,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,new Uint8Array([10,8,6,255])),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),this.fallbackTex=t}loadTexture(e,t){return new Promise(s=>{const n=new Image;n.crossOrigin="anonymous",n.onload=()=>{const a=this.gl,r=a.createTexture();a.bindTexture(a.TEXTURE_2D,r),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_WRAP_S,a.CLAMP_TO_EDGE),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_WRAP_T,a.CLAMP_TO_EDGE),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_MIN_FILTER,a.LINEAR_MIPMAP_LINEAR),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_MAG_FILTER,a.LINEAR),a.texImage2D(a.TEXTURE_2D,0,a.RGBA,a.RGBA,a.UNSIGNED_BYTE,n),a.generateMipmap(a.TEXTURE_2D),this.textures.set(e,r),this.texSizes.set(e,[n.naturalWidth||1600,n.naturalHeight||900]),s(!0)},n.onerror=()=>s(!1),n.src=t})}resize(){const e=Math.min(window.devicePixelRatio||1,2),t=Math.floor(window.innerWidth*e),s=Math.floor(window.innerHeight*e);(this.canvas.width!==t||this.canvas.height!==s)&&(this.canvas.width=t,this.canvas.height=s,this.gl.viewport(0,0,t,s))}render(e){const t=this.gl,s=this.textures.get(e.sceneId)||this.fallbackTex,n=e.prevSceneId||e.sceneId,a=this.textures.get(n)||s,r=this.texSizes.get(e.sceneId)||[1600,900],c=this.texSizes.get(n)||r;t.useProgram(this.prog),t.bindVertexArray(this.vao),t.activeTexture(t.TEXTURE0),t.bindTexture(t.TEXTURE_2D,s),t.uniform1i(this.u.uTexCurr,0),t.activeTexture(t.TEXTURE1),t.bindTexture(t.TEXTURE_2D,a),t.uniform1i(this.u.uTexPrev,1),t.uniform2f(this.u.uResolution,this.canvas.width,this.canvas.height),t.uniform2f(this.u.uTexSize,r[0],r[1]),t.uniform2f(this.u.uPrevTexSize,c[0],c[1]),t.uniform2f(this.u.uLightPos,e.lightX,1-e.lightY),t.uniform1f(this.u.uBeamRadius,e.beamRadius),t.uniform1f(this.u.uTime,e.time),t.uniform1f(this.u.uReveal,e.reveal),t.uniform1f(this.u.uAwaken,e.awaken),t.uniform1f(this.u.uFade,e.fade),t.uniform1f(this.u.uBlend,e.blend??1),t.uniform1f(this.u.uZoom,e.zoom),t.uniform2f(this.u.uPan,e.panX,e.panY),t.uniform1i(this.u.uMode,e.mode),t.uniform2f(this.u.uHotspot,e.hotspotX,e.hotspotY),t.uniform1f(this.u.uAncient,e.ancient),t.uniform2fv(this.u.uCrop,e.crop),t.uniform2fv(this.u.uPrevCrop,e.prevCrop||e.crop),t.uniform1f(this.u.uPrevZoom,e.prevZoom??e.zoom),t.uniform1i(this.u.uPrevMode,e.prevMode??e.mode),t.uniform1f(this.u.uDoorOpen,e.doorOpen??-1),t.uniform1f(this.u.uExitGlow,e.exitGlow??0),t.uniform1f(this.u.uPassage,e.passage??0),t.drawArrays(t.TRIANGLE_STRIP,0,4)}}class Ae{constructor(){this.ctx=null,this.muted=!1,this.ambientGain=null,this.started=!1}ensureContext(){if(!this.ctx){const e=window.AudioContext||window.webkitAudioContext;this.ctx=new e}this.ctx.state==="suspended"&&this.ctx.resume()}startAmbient(){if(this.started)return;this.ensureContext(),this.started=!0;const e=this.ctx;this.ambientGain=e.createGain(),this.ambientGain.gain.value=this.muted?0:.16,this.ambientGain.connect(e.destination);const t=e.sampleRate*3,s=e.createBuffer(1,t,e.sampleRate),n=s.getChannelData(0);let a=0;for(let u=0;u<t;u++){const d=Math.random()*2-1;n[u]=(a+.02*d)/1.02,a=n[u],n[u]*=2.2}const r=e.createBufferSource();r.buffer=s,r.loop=!0;const c=e.createBiquadFilter();c.type="bandpass",c.frequency.value=175,c.Q.value=1.4;const l=e.createGain();l.gain.value=.25,r.connect(c),c.connect(l),l.connect(this.ambientGain),r.start(),[73.42,110].forEach((u,d)=>{const m=e.createOscillator();m.type="sine",m.frequency.value=u;const x=e.createGain();x.gain.value=d===0?.08:.04,m.connect(x),x.connect(this.ambientGain),m.start()})}playDoorOpen(){if(this.muted)return;this.ensureContext();const e=this.ctx,t=e.currentTime,s=e.createOscillator();s.type="sawtooth",s.frequency.setValueAtTime(88,t),s.frequency.exponentialRampToValueAtTime(50,t+1.35);const n=e.createBiquadFilter();n.type="lowpass",n.frequency.setValueAtTime(320,t),n.frequency.exponentialRampToValueAtTime(105,t+1.4);const a=e.createGain();a.gain.setValueAtTime(.001,t),a.gain.linearRampToValueAtTime(.18,t+.16),a.gain.exponentialRampToValueAtTime(.001,t+1.5),s.connect(n),n.connect(a),a.connect(e.destination),s.start(t),s.stop(t+1.55),this.playBell(293.66,.14,3)}playFootstep(){if(this.muted)return;this.ensureContext();const e=this.ctx,t=e.currentTime,s=e.createBuffer(1,Math.floor(e.sampleRate*.09),e.sampleRate),n=s.getChannelData(0);for(let l=0;l<n.length;l++)n[l]=(Math.random()*2-1)*Math.exp(-l/(n.length*.35));const a=e.createBufferSource();a.buffer=s;const r=e.createBiquadFilter();r.type="lowpass",r.frequency.value=340+Math.random()*110;const c=e.createGain();c.gain.setValueAtTime(.09,t),c.gain.exponentialRampToValueAtTime(.001,t+.09),a.connect(r),r.connect(c),c.connect(e.destination),a.start(t)}playAwakenChime(){this.muted||(this.ensureContext(),[293.66,329.63,440,587.33].forEach((e,t)=>{setTimeout(()=>this.playBell(e,.07,2.3),t*105)}))}playSwitch(){this.muted||(this.ensureContext(),this.playBell(220,.05,1.4))}playBell(e,t=.08,s=2.2){if(this.muted)return;const n=this.ctx,a=n.currentTime,r=n.createOscillator(),c=n.createOscillator();r.type="sine",c.type="triangle",r.frequency.value=e,c.frequency.value=e*2.005;const l=n.createGain();l.gain.setValueAtTime(1e-4,a),l.gain.linearRampToValueAtTime(t,a+.025),l.gain.exponentialRampToValueAtTime(1e-4,a+s);const u=n.createGain();u.gain.value=.25,r.connect(l),c.connect(u),u.connect(l),l.connect(n.destination),r.start(a),c.start(a),r.stop(a+s+.05),c.stop(a+s+.05)}toggleMute(){return this.muted=!this.muted,this.ambientGain&&this.ctx&&this.ambientGain.gain.setTargetAtTime(this.muted?0:.16,this.ctx.currentTime,.15),this.muted}}const z=document.getElementById("world-canvas"),me=document.getElementById("gate-title-stage"),re=document.getElementById("gate-overlay"),Y=document.getElementById("hud"),Pe=document.getElementById("caption-block"),Re=document.getElementById("scene-index"),Se=document.getElementById("scene-cave"),Ce=document.getElementById("scene-era"),Me=document.getElementById("scene-title"),_e=document.getElementById("scene-desc"),ke=document.getElementById("disc-count"),Be=document.getElementById("disc-total"),Le=document.getElementById("rail-fill"),q=document.getElementById("rail-ticks"),b=document.getElementById("btn-ancient"),E=document.getElementById("btn-sound"),X=document.getElementById("cursor-ring"),Ie=document.getElementById("hotspots-layer"),De=document.getElementById("hotspot-card"),Ge=document.getElementById("hotspot-name"),ze=document.getElementById("hotspot-note"),G=document.getElementById("finale"),Xe=document.getElementById("finale-summary"),Fe=document.getElementById("finale-grid"),Ue=document.getElementById("btn-poster"),Ve=document.getElementById("btn-restart");Be.textContent=String(W);const M=new be(z),v=new Ae;M.loadTexture("door","./assets/door.png");f.forEach(o=>M.loadTexture(o.id,o.image));const A=8,C=12,P=21,$=C+f.length*P,F=$+13,Z=o=>C+o*P,i={targetTravel:0,travel:0,walkDist:0,lastStepDist:0,targetX:.5,targetY:.5,lightX:.5,lightY:.5,ancientMode:!1,holdingPointer:!1,ancientVal:0,lastSceneIdx:-1,doorSoundPlayed:!1,discovered:new Set,finaleVisible:!1,time:0};window.addEventListener("resize",()=>M.resize());f.forEach((o,e)=>{const t=document.createElement("button");t.className="rail-tick",t.title=`${o.cave} · ${o.title}`,t.addEventListener("click",()=>{v.startAmbient(),i.targetTravel=Z(e)+3}),q.appendChild(t)});const U=document.createElement("button");U.className="rail-tick";U.title="终章 · 走出洞窟";U.addEventListener("click",()=>{v.startAmbient(),i.targetTravel=F});q.appendChild(U);const ce=f.map((o,e)=>{const t=document.createElement("button");return t.className="finale-card",t.type="button",t.innerHTML=`
    <img src="${o.image}" alt="${o.title}" />
    <div class="finale-card-info">
      <span class="finale-card-title">${o.cave} · ${o.title}</span>
      <span class="finale-card-status">待照见</span>
    </div>
  `,t.addEventListener("click",()=>{i.targetTravel=Z(e)+3}),Fe.appendChild(t),t});function Ne(){Xe.textContent=`你以微光照见了 ${i.discovered.size} / ${W} 处北魏石刻细部（点击洞窟可重返探索）`,f.forEach((o,e)=>{const t=o.hotspots.filter(a=>i.discovered.has(a.id)).length,s=t===o.hotspots.length;ce[e].classList.toggle("lit",t>0);const n=ce[e].querySelector(".finale-card-status");n.textContent=s?"✦ 已照见":t>0?`${t}/${o.hotspots.length}`:"待照见"})}const Oe=Array.from({length:Math.max(...f.map(o=>o.hotspots.length))},()=>{const o=document.createElement("div");return o.className="hotspot-ring",o.innerHTML='<span class="hotspot-core"></span>',Ie.appendChild(o),o});function j(){const o=i.ancientMode||i.holdingPointer;b.classList.toggle("restoring",o),b.setAttribute("aria-pressed",String(o)),b.innerHTML=o?'<span class="btn-dot"></span>古光 · 彩绘复原':'<span class="btn-dot"></span>今光 · 原石',X.classList.toggle("ancient",o)}b.addEventListener("click",()=>{i.ancientMode=!i.ancientMode,v.playSwitch(),j()});z.addEventListener("pointerdown",()=>{i.travel>=A&&!i.finaleVisible&&(i.holdingPointer=!0,j())});function K(){i.holdingPointer&&(i.holdingPointer=!1,j())}window.addEventListener("pointerup",K);window.addEventListener("pointercancel",K);window.addEventListener("blur",K);function R(o){v.startAmbient(),i.targetTravel=Math.max(0,Math.min(F,i.targetTravel+o))}window.addEventListener("wheel",o=>{if(i.finaleVisible||o.ctrlKey)return;o.preventDefault();const e=o.deltaY*(o.deltaMode===1?16:o.deltaMode===2?innerHeight:1),t=Math.sign(e)*Math.min(Math.abs(e),160);R(t*.022)},{passive:!1});let S=null;window.addEventListener("touchstart",o=>{!o.target.closest("#finale, button")&&o.touches[0]&&(S=o.touches[0].clientY,Q(o.touches[0].clientX,o.touches[0].clientY))},{passive:!0});window.addEventListener("touchmove",o=>{if(!o.touches[0])return;const e=o.touches[0].clientY;if(Q(o.touches[0].clientX,e),S!==null){const t=S-e;S=e,R(t*.055)}},{passive:!0});function fe(){S=null}window.addEventListener("touchend",fe);window.addEventListener("touchcancel",fe);me.addEventListener("click",()=>{i.targetTravel<A&&(v.startAmbient(),i.targetTravel=C+2)});Ve.addEventListener("click",()=>{i.targetTravel=0});Ue.addEventListener("click",()=>{const o=document.createElement("canvas");o.width=1080,o.height=1440;const e=o.getContext("2d"),t=e.createRadialGradient(540,420,60,540,720,920);t.addColorStop(0,"#221810"),t.addColorStop(1,"#070504"),e.fillStyle=t,e.fillRect(0,0,1080,1440),e.strokeStyle="rgba(217, 188, 130, 0.55)",e.lineWidth=2,e.strokeRect(48,48,984,1344),e.textAlign="center",e.fillStyle="#d9bc82",e.font='26px "Noto Serif SC", serif',e.fillText("北 魏 · 大 同 武 周 山 · 公 元 4 6 0 — 5 2 4",540,170),e.fillStyle="#f8f3e8",e.font='112px "Ma Shan Zheng", "STXingkai", serif',e.fillText("照 見 千 年",540,320),e.fillStyle="rgba(244, 239, 230, 0.8)",e.font='32px "Noto Serif SC", serif',e.fillText("云冈石窟第一人称寻光纪念",540,395),e.fillStyle="#d9bc82",e.font='34px "Noto Serif SC", serif',e.fillText(`已照见北魏石刻细部：${i.discovered.size} / ${W} 处`,540,520),e.font='26px "Noto Serif SC", serif',f.forEach((a,r)=>{const c=r%2,l=Math.floor(r/2),u=c===0?310:770,d=635+l*92,m=a.hotspots.some(x=>i.discovered.has(x.id));e.fillStyle=m?"#f4efe6":"rgba(244, 239, 230, 0.35)",e.fillText(`${m?"✦":"○"}  ${a.cave} · ${a.title}`,u,d)}),e.save(),e.translate(540,1140),e.rotate(-.07),e.strokeStyle="#c43e2c",e.lineWidth=5,e.fillStyle="rgba(196, 62, 44, 0.14)",e.fillRect(-62,-62,124,124),e.strokeRect(-62,-62,124,124),e.fillStyle="#e24e3a",e.font='44px "Ma Shan Zheng", "STXingkai", serif',e.fillText("云冈",0,-10),e.fillText("寻光",0,42),e.restore();const s=new Date().toISOString().slice(0,10);e.fillStyle="rgba(217, 188, 130, 0.65)",e.font='22px "Noto Serif SC", serif',e.fillText(`寻光日期 · ${s}`,540,1315);const n=document.createElement("a");n.download=`照见千年_云冈石窟纪念海报_${s}.png`,n.href=o.toDataURL("image/png"),n.click()});function Q(o,e){i.targetX=o/Math.max(window.innerWidth,1),i.targetY=e/Math.max(window.innerHeight,1),X.style.left=`${o}px`,X.style.top=`${e}px`}window.addEventListener("pointermove",o=>Q(o.clientX,o.clientY));window.addEventListener("keydown",o=>{o.target.closest("button")||i.finaleVisible||(o.code.startsWith("Arrow")&&o.preventDefault(),o.code==="ArrowDown"||o.code==="KeyW"||o.code==="ArrowRight"?R(4.2):o.code==="ArrowUp"||o.code==="KeyS"||o.code==="ArrowLeft"?R(-4.2):o.code==="Space"?(o.preventDefault(),R(5.5)):o.code==="KeyR"?b.click():o.code==="KeyM"&&E.click())});E.addEventListener("click",()=>{const o=v.toggleMute();E.textContent=o?"音效 关":"音效 开",E.classList.toggle("active",!o),E.setAttribute("aria-pressed",String(!o))});function He(o){return Math.max(0,Math.min(1,o))}function h(o,e,t){const s=He((t-o)/(e-o));return s*s*(3-2*s)}const le=window.matchMedia("(prefers-reduced-motion: reduce)"),ue=[...q.children],Ye=f.map(o=>[Math.max(...o.hotspots.map(e=>Math.abs(e.x-.5))),Math.max(...o.hotspots.map(e=>Math.abs(e.y-.5)))]);let de=performance.now();function H(o,e){const[t,s]=M.texSizes.get(o)??[16,9],n=z.width/z.height/(t/s),a=Math.min(n,1),r=Math.min(1/n,1),c=Ye[e],l=c?Math.max(1,c[0]*2.65/a,c[1]*2.65/r):1;return[a*l,r*l]}function he(o){const e=Math.min((o-de)/1e3,.05);de=o,i.time+=e;const t=i.travel;i.travel+=(i.targetTravel-i.travel)*(1-Math.exp(-e*5.2)),i.walkDist+=Math.abs(i.travel-t),i.travel>=A&&!i.finaleVisible&&i.walkDist-i.lastStepDist>2.8&&(i.lastStepDist=i.walkDist,v.playFootstep());const s=1-Math.exp(-e*11);i.lightX+=(i.targetX-i.lightX)*s,i.lightY+=(i.targetY-i.lightY)*s,i.ancientVal+=(Number(i.ancientMode||i.holdingPointer)-i.ancientVal)*s;const n=i.travel,a=n<A,r=h(.15,6.1,n);r>.06&&!i.doorSoundPlayed?(i.doorSoundPlayed=!0,v.playDoorOpen()):r<.02&&(i.doorSoundPlayed=!1);const c=h(.3,4.9,n),l=le.matches?0:1;me.hidden=c>=.999,re.style.opacity=String(1-h(.3,1,c)),re.style.transform="rotateX("+(.5-i.lightY)*8*l+"deg) rotateY("+(i.lightX-.5)*11*l+"deg) translateZ("+c**2*680*l+"px)";const u=Math.max(0,Math.min(f.length-1,Math.floor((n-C)/P))),d=f[u],m=n-Z(u),x=u<f.length-1,y=!a&&x&&m>17.5,_=y?h(17.5,P,m):1,k=y?f[u+1]:d,pe=y?u+1:u,V=d,ge=u===0?h(0,2.5,m):1,ve=u===f.length-1?1-h(15.5,19.5,m):1,B=ge*ve,xe=y?(1-_)*d.maxReveal:d.maxReveal*h(4.5,11.5,m),ye=y?(1-_)*.35:h(4.8,8.8,m)*(1-h(13.5,18,m)),J=h($,F-.8,n),L=1+h(0,P,m)*.16*l,Te=y?.96+.04*_:L,ee=a?H("door"):H(k.id,pe),N=a?ee:H(V.id,u),te=(i.lightX-.5)*.028*l,oe=(i.lightY-.5)*.022*l,ae=g=>({x:.5+(g.x-.5-te)*L/N[0],y:.5+(g.y-.5-oe)*L/N[1]}),ne=ae(d.hotspots[0]);M.render({sceneId:a?"door":k.id,prevSceneId:a?"door":V.id,crop:ee,prevCrop:N,zoom:Te,prevZoom:L,panX:te,panY:oe,doorOpen:a?r:-1,fade:a?1-h(4.4,7.95,n):B,blend:_,passage:(1-B)*h(A,C,n),exitGlow:J,reveal:xe,awaken:ye,beamRadius:k.beamRadius,mode:k.mode,prevMode:V.mode,ancient:i.ancientVal,time:le.matches?0:i.time,lightX:i.lightX,lightY:i.lightY,hotspotX:ne.x,hotspotY:ne.y});const p=J>.93;p!==i.finaleVisible&&(i.finaleVisible=p,G.classList.toggle("visible",p),G.inert=!p,p&&(G.scrollTop=0,Ne(),v.playAwakenChime())),Y.inert=a||p,Y.classList.toggle("visible",!a&&!p),X.classList.toggle("hidden",p||a),u!==i.lastSceneIdx&&(i.lastSceneIdx=u,Re.textContent=d.index,Se.textContent=d.cave,Ce.textContent=d.era,Me.textContent=d.title,_e.textContent=d.desc),Pe.style.opacity=a||p?"0":String(B),Le.style.height=n/F*100+"%",ue.forEach((g,O)=>g.classList.toggle("active",O===(n>=$?f.length:u)));let w=null,ie=.15;Oe.forEach((g,O)=>{const T=B>.5&&!a&&!p?d.hotspots[O]:null;if(!T){g.classList.remove("visible","found");return}const I=ae(T),D=Math.hypot((I.x-i.lightX)*innerWidth/innerHeight,I.y-i.lightY);g.style.left=I.x*100+"%",g.style.top=I.y*100+"%",D<.075&&!i.discovered.has(T.id)&&(i.discovered.add(T.id),ke.textContent=String(i.discovered.size),ue[u].classList.add("discovered"),v.playAwakenChime());const se=i.discovered.has(T.id);g.classList.toggle("visible",D<.16),g.classList.toggle("found",se),se&&D<ie&&(w=T,ie=D)}),w&&(Ge.textContent=w.name,ze.textContent=w.note),De.classList.toggle("show",!!w),requestAnimationFrame(he)}G.inert=!0;Y.inert=!0;requestAnimationFrame(he);
