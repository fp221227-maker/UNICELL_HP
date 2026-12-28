# -*- coding: utf-8 -*-
"""공통 헤더/푸터/INFORMATION 을 각 페이지에 넣어 정적 HTML 3개를 만듭니다.
   python3 _build/build.py  →  index.html, prp-uni.html, cell-mover.html"""
import os
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
KAKAO = "https://pf.kakao.com/_Vyxfkn"
TEL = "tel:1660-4741"

def ic(name):
    p = {
     "chev": '<path d="M9 6l6 6-6 6"/>',
     "arrow": '<path d="M5 12h14M13 6l6 6-6 6"/>',
     "chat": '<path d="M12 4C7 4 3 7.1 3 11c0 2.4 1.5 4.5 3.9 5.8L6 20l3.8-2.3c.7.1 1.4.2 2.2.2 5 0 9-3.1 9-7s-4-6.9-9-6.9z"/>',
     "phone": '<path d="M5 4h3l2 5-2.5 1.5a11 11 0 005 5L14 13l5 2v3a2 2 0 01-2 2A16 16 0 013 6a2 2 0 012-2z"/>',
     "target": '<circle cx="12" cy="12" r="7"/><circle cx="12" cy="12" r="2.5"/><path d="M12 2v4M12 18v4M2 12h4M18 12h4"/>',
     "shield": '<path d="M12 3l7 3v5c0 4.5-3 8.3-7 10-4-1.7-7-5.5-7-10V6z"/><path d="M8.5 12l2.5 2.5 4.5-5"/>',
     "bolt": '<path d="M13 2L5 13h6l-1 9 8-11h-6z"/>',
     "clip": '<rect x="5" y="4" width="14" height="17" rx="2"/><path d="M9 4V3h6v1M8.5 9.5l1 1 2-2M13 10h3M8.5 14.5l1 1 2-2M13 15h3"/>',
     "tube": '<path d="M9 3h6M10 3v13a2 2 0 004 0V3"/><path d="M10 10h4"/><path d="M18.5 12.5c0 1-.7 1.8-1.5 1.8s-1.5-.8-1.5-1.8S17 9.5 17 9.5s1.5 2 1.5 3z"/>',
     "spin": '<ellipse cx="12" cy="15" rx="8" ry="3.5"/><path d="M4 15v2c0 1.9 3.6 3.5 8 3.5s8-1.6 8-3.5v-2"/><path d="M8 13V5M12 12.5V4M16 13V5"/>',
     "syringe": '<path d="M18 3l3 3M19.5 4.5l-4 4M15.5 6.5l2 2M14 5l5 5-9 9H5v-5z"/><path d="M8 13l1.5 1.5M10.5 10.5L12 12"/><path d="M5 19l-2 2"/>',
     "lock": '<rect x="4" y="10" width="16" height="11" rx="2"/><path d="M8 10V7a4 4 0 018 0v3M12 14v3"/>',
     "rotate": '<path d="M20 12a8 8 0 11-2.3-5.7"/><path d="M20 4v4h-4"/>',
     "level": '<path d="M3 20h18M6 20v-4h12v4"/><rect x="8" y="5" width="8" height="11" rx="1.5"/><circle cx="12" cy="9" r="1.2"/>',
     "drop": '<path d="M12 3s6 6.4 6 10.5A6 6 0 016 13.5C6 9.4 12 3 12 3z"/><path d="M9.5 14a2.5 2.5 0 002.5 2.5"/>',
     "table": '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 12h18M10 5v14"/>',
     "tool": '<path d="M14.5 6.5a4 4 0 00-5.4 5L4 16.6V20h3.4l5.1-5.1a4 4 0 005-5.4l-2.6 2.6-2.4-.6-.6-2.4z"/>',
     "alert": '<path d="M12 3l9.5 17h-19z"/><path d="M12 10v4M12 17.5v.5"/>',
     "chat2": '<path d="M4 5h16v11H9l-5 4z"/><path d="M8 10h8M8 13h5"/>',
    }[name]
    return f'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">{p}</svg>'

LANG = '''<div class="lang-menu-wrap notranslate" translate="no">
        <button type="button" class="lang-btn" aria-expanded="false" aria-haspopup="listbox" aria-label="언어 선택 / Language">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c2.6 2.6 3.9 5.6 3.9 9s-1.3 6.4-3.9 9c-2.6-2.6-3.9-5.6-3.9-9S9.4 5.6 12 3z"/></svg>
          <span class="lang-cur">KO</span>
          <svg class="lang-chev" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 9l6 6 6-6"/></svg>
        </button>
        <ul class="lang-list" role="listbox">
          <li><a href="#" class="lang-option" data-lang="ko" data-label="KO">한국어</a></li>
          <li><a href="#" class="lang-option" data-lang="en" data-label="EN">English</a></li>
          <li><a href="#" class="lang-option" data-lang="ja" data-label="JA">日本語</a></li>
          <li><a href="#" class="lang-option" data-lang="zh-CN" data-label="ZH">中文</a></li>
          <li><a href="#" class="lang-option" data-lang="id" data-label="ID">Indonesia</a></li>
          <li><a href="#" class="lang-option" data-lang="th" data-label="TH">ไทย</a></li>
        </ul>
      </div>'''

def head(title, active):
    nav = [("index.html", "HOME", "home"), ("prp-uni.html", "PRP UNI", "prp"), ("cell-mover.html", "CELL MOVER", "cm")]
    on = ' class="on"'
    links = "".join(f'<a href="{h}"{on if k == active else ""}>{t}</a>' for h, t, k in nav)
    return f'''<!DOCTYPE html>
<html lang="ko">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>{title}</title>
<link rel="stylesheet" href="css/style.css">
<link rel="stylesheet" href="css/pages.css">
</head>
<body>
<header class="header">
  <div class="container">
    <a class="h-brand" href="index.html" aria-label="PRP UNI 홈">
      <img class="logo" src="assets/img/logo-uni.png" alt="PRP UNI">
    </a>
    <nav class="gnb">{links}</nav>
    <div class="h-right">
      <a class="talk-btn" href="{KAKAO}" target="_blank" rel="noopener"><span class="talk">TALK</span><span class="tk-txt">카카오톡 채널</span>{ic("chev").replace('<svg','<svg style="width:14px;height:14px"')}</a>
      {LANG}
    </div>
  </div>
  <nav class="gnb-m">{links}</nav>
  <div id="google_translate_element" aria-hidden="true"></div>
</header>
<main>
'''

INFO = f'''
<section class="section tone" id="information">
  <div class="container">
    <div class="sec-head">
      <span class="eyebrow">INFORMATION</span>
      <h2>도입 전 확인 안내</h2>
      <p class="lead">사용 환경과 제품 구성에 관한 자세한 내용은 담당자에게 문의해 주세요.</p>
      <p class="info-sub">안정된 수평면에 설치 · 사용 전후 장비 표면 소독 · 조작 전 키트 결합 확인</p>
    </div>
    <div class="info-grid">
      <a class="card info-card" href="{KAKAO}" target="_blank" rel="noopener">
        <span class="icon-box">{ic("chat")}</span>
        <div class="txt"><h3>카카오톡 빠른 상담 {ic("arrow")}</h3>
          <p class="body">클릭 시 레보메드 카카오톡으로 연결됩니다<br>문의사항을 편하게 남겨주세요</p></div>
      </a>
      <a class="card info-card" href="{TEL}">
        <span class="icon-box">{ic("phone")}</span>
        <div class="txt"><h3>전화 상담하기 {ic("arrow")}</h3>
          <p class="body">클릭 시 레보메드 영업지원부로 연결됩니다<br>문의사항을 편하게 말씀주세요</p></div>
      </a>
    </div>
  </div>
</section>
'''

FOOT = '''
</main>
<footer class="footer">
  <div class="container">
    <div class="f-top">
      <img class="f-logo" src="assets/img/logo-uni-white.png" alt="PRP UNI">
      <div class="f-info">
        <p><b>법인명</b>(주)레보메드<span class="sep"></span><b>대표자</b>신봉근<span class="sep"></span><b>사업자등록번호</b>120-87-36012</p>
        <p><b>문의</b><a href="tel:1660-4741">1660-4741</a><span class="sep"></span><b>메일</b><a href="mailto:info@rev-med.co.kr">info@rev-med.co.kr</a></p>
        <p><b>주소</b>경기도 용인시 수지구 고기로 437 RM SQUARE 4층</p>
      </div>
    </div>
    <div class="f-notice">
      <h4>의료광고 관련 고지</h4>
      <ul>
        <li>본 웹사이트의 내용은 의학적 정보 제공을 목적으로 하며, 특정 치료 효과를 보장하지 않습니다.</li>
        <li>치료 결과는 개인의 상태에 따라 다를 수 있으며, 시술 여부는 반드시 의료기관에서 전문의와 상담 후 결정하시기 바랍니다.</li>
        <li>모든 의료 시술에는 부작용이 발생할 수 있으므로 시술 전 전문의에게 충분한 설명을 들은 후 결정하시기 바랍니다.</li>
      </ul>
      <p class="f-copy">© 2026 REV-MED Inc. All rights reserved.</p>
    </div>
  </div>
</footer>
<script src="js/main.js"></script>
<script src="js/lang.js"></script>
</body>
</html>
'''

# ---- 공통 섹션 (홈/PRP UNI 페이지 사이에서 위치를 옮겨 쓰는 영역) ----
IND = [
 ("족저근막염", "최소 3개월 이상 보존치료에 반응하지 않는<br>족저근막염 대상 자가 PRP 주사술"),
 ("회전근개 건병증·부분파열", "3개월 이상 보존치료(진통제 등)에 반응하지 않는<br>회전근개 건병증 또는 영상검사로 확인된<br>30% 미만의 부분파열 대상 자가 PRP 주사술"),
 ("상과염 (테니스·골프 엘보)", "상과염 대상 자가 혈소판 풍부 혈장 시술<br>(고시 2023-54)"),
 ("무릎 골관절염", "1년 이상의 기존 치료에 반응하지 않는<br>무릎 골관절염 대상 자가 PRP 관절강내 주사"),
 ("후각 기능 저하", "상기도 바이러스 감염 후 6개월 이상 지속된<br>후각 기능 저하(후각 감퇴·무후각) 대상<br>자가 PRP 비강내 주사"),
 ("자가 PRP 안약", "자가 혈소판 풍부 혈장 안약 시술<br>(안구표면 대상)"),
 ("수술 중 회전근개 파열", "회전근개봉합술이 필요한 회전근개 파열<br>(수술 중) 대상 자가 PRP 적용"),
]
ICONS=["plantar-fasciitis","shoulder","elbow","knee","nose","eye","uterus"]
import re as _re
def svg(n):
    t=open(os.path.join(ROOT,"assets/icons",n+".svg"),encoding="utf-8").read()
    return _re.sub(r'width="\d+" height="\d+" ',"",t).replace("<svg ",'<svg aria-hidden="true" ',1)
ind_html = "".join(f'''
      <li class="card ind-card"><picture class="ind-pic"><source media="(max-width:900px)" srcset="assets/img/ind-{i+1}.jpg"><img src="assets/img/ind-{i+1}-fade.jpg" alt="{t}" loading="lazy" width="800" height="600"></picture>
        <div class="ind-txt"><span class="ind-no">{i+1:02d}</span><h3>{t}</h3><p class="body">{d}</p></div></li>''' for i, (t, d) in enumerate(IND))

SOLUTION = f'''<section class="section solution">
  <div class="container">
    <div class="sec-head">
      <div class="brand-mark"><img src="assets/img/logo-uni.png" alt="PRP UNI"></div>
      <h2>PRP UNI × Cell Mover<br>통합 혈액 처리 솔루션</h2>
      <p class="lead">PRP UNI와 Cell Mover를 함께 사용해<br>혈액 성분을 분리·농축하는 과정을<br>더 정밀하고 효율적으로 지원합니다.</p>
    </div>
  </div>
  <div class="vessel">
    <div class="v-stage">
      <video class="v-bg" autoplay muted loop playsinline preload="auto" poster="assets/vid/vessel-poster.jpg" aria-hidden="true">
        <source src="assets/vid/vessel.webm" type="video/webm"><source src="assets/vid/vessel.mp4" type="video/mp4">
      </video>
    </div>
    <img class="v-prod v-kit" src="assets/img/vessel-kit.png" alt="PRP UNI 키트">
    <img class="v-prod v-cm" src="assets/img/vessel-cm.png" alt="CELL MOVER">
    <div class="container vessel-labels">
      <div class="v-label v-left"><span class="pill">PRP UNI</span><p class="body">자가혈에서 고농도의<br>혈소판을 분리·농축하는<br>PRP 시스템</p></div>
      <div class="v-label v-right"><span class="pill">CELL MOVER</span><p class="body">분리된 성분의 위치를 조절해<br>처리 효율을 높이는<br>혈액 처리 보조 장비</p></div>
    </div>
  </div>
</section>
'''

INDICATIONS = f'''<section class="section indications">
  <div class="container">
    <div class="sec-head">
      <span class="eyebrow">PRP UNI INDICATIONS</span>
      <h2>PRP 신의료기술 <span class="em">7가지</span> 적응증</h2>
      <p class="lead">자가 혈소판 풍부 혈장(PRP)이 적용되는 신의료기술 고시 대상을 안내합니다.<br>적용 여부는 반드시 의료기관의 전문의와 상담 후 결정하시기 바랍니다.</p>
    </div>
    <div class="ind-wrap">
      <aside class="ind-visual">
        <div class="kit-card"><img src="assets/img/prp-kit.jpg" alt="PRP UNI 키트"><span class="kit-shadow"></span></div>
      </aside>
      <ul class="ind-list">{ind_html}
      </ul>
    </div>
  </div>
</section>
'''

STATS = '''<section class="stats" aria-label="신의료기술 현황">
  <div class="container">
    <ul class="stat-list">
      <li><b class="stat-num" data-to="6">6</b><span class="stat-unit">품목</span><p>비급여 치료재료<br>등재 완료</p></li>
      <li><b class="stat-num" data-to="7">7</b><span class="stat-unit">건</span><p>신의료기술<br>위원회 평가 완료</p></li>
      <li><b class="stat-num" data-to="4">4</b><span class="stat-unit">건</span><p>신의료기술<br>접수·검토 진행 중</p></li>
    </ul>
    <p class="stat-note">※ 2026.11.04 기준 · (주)레보메드 비급여 치료재료 등재 및 신의료기술평가 현황</p>
  </div>
</section>
'''

# ======================= HOME =======================
ART = os.environ.get("ARTIFACT") == "1"
VIDEO_IFRAME = "" if ART else '<iframe src="https://www.youtube.com/embed/De8Fbk84taU?autoplay=1&amp;mute=1&amp;loop=1&amp;playlist=De8Fbk84taU&amp;playsinline=1&amp;rel=0" title="PRP UNI 소개 영상" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen></iframe>'
HOME = f'''
<section class="hero hero-home">
  <img class="bg" src="assets/img/home-hero-banner.jpg" alt="PRP UNI 키트와 CELL MOVER">
  <svg class="ring-fx" viewBox="0 0 3840 1622" preserveAspectRatio="xMaxYMid slice" aria-hidden="true" focusable="false">
    <defs>
      <mask id="ringMask" maskUnits="userSpaceOnUse" x="0" y="0" width="3840" height="1622"><image href="assets/img/ring-mask.png" x="0" y="0" width="3840" height="1622"/></mask>
      <filter id="ringBlur" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="40"/></filter>
    </defs>
    <g mask="url(#ringMask)"><g transform="translate(2635.6 787.2) rotate(73)" fill="none" stroke-linecap="round" filter="url(#ringBlur)">
      <ellipse class="ring-glint g1" rx="386.7" ry="1006.5" pathLength="100" stroke="#fff" stroke-width="360"/>
      <ellipse class="ring-glint g2" rx="386.7" ry="1006.5" pathLength="100" stroke="#FF8F4A" stroke-width="420"/>
    </g></g>
  </svg>
  <div class="container">
    <p class="kicker">REVMED · PRODUCT COLLECTION</p>
    <img class="hero-logo" src="assets/img/logo-uni.png" alt="PRP UNI">
    <h1><span class="ln">정밀하게 분리하고,</span><span class="ln">안정적으로 농축합니다.</span></h1>
    <p class="lead">혈액 성분을 분리·농축하는 과정을<br>안정적이고 효율적으로 지원합니다.</p>
    <div class="btn-row"><a class="btn btn-primary" href="{KAKAO}" target="_blank" rel="noopener"><span class="kk">{ic("chat")}</span>도입 문의하기 {ic("chev")}</a></div>
  </div>
</section>

{STATS}

{INDICATIONS}

<section class="section glance">
  <div class="container">
    <div class="sec-head">
      <h2 class="glance-title"><span class="ko">유니<i></i></span> 한눈에 보기</h2>
      <p class="glance-en">UNI at a Glance on YouTube</p>
    </div>
    <div class="video" data-yt="De8Fbk84taU">
      <a class="video-poster" href="https://www.youtube.com/watch?v=De8Fbk84taU" target="_blank" rel="noopener" aria-label="유튜브에서 영상 보기"><img src="assets/img/video-poster.jpg" alt="PRP UNI 소개 영상"></a>
    </div>
    <ul class="features">
      <li><span class="icon-box line">{ic("target")}</span><h3>정밀한 분리</h3><p class="body">혈소판을 효율적으로 농축하여<br>고농도 PRP 확보</p></li>
      <li><span class="icon-box line">{ic("shield")}</span><h3>안정적인 처리</h3><p class="body">검증된 시스템으로<br>일관된 품질 유지</p></li>
      <li><span class="icon-box line">{ic("bolt")}</span><h3>효율적인 활용</h3><p class="body">간단한 구성과 표준화된 프로세스로<br>사용 효율 향상</p></li>
    </ul>
  </div>
</section>

<section class="section tone-grad products">
  <div class="container">
    <div class="sec-head">
      <span class="eyebrow">OUR PRODUCTS</span>
      <h2>두 가지 제품, 각자의 역할</h2>
      <p class="lead">핵심 제품을 통해 더 정밀하고 효율적인 혈액 처리 솔루션을 제공합니다.</p>
    </div>
    <div class="prod-grid">
      <article class="card prod-card">
        <div class="prod-img"><img src="assets/img/prp-kit.jpg" alt="PRP UNI 키트"></div>
        <div class="prod-txt">
          <h3>PRP UNI</h3>
          <p class="body">자가 혈소판 풍부 혈장(PRP)을 정밀하고 효율적으로 분리·농축해 의료기관에서 혈액 처리 목적으로 사용하는 솔루션입니다.</p>
          <a class="btn btn-primary" href="prp-uni.html">유니 자세히 보기 {ic("chev")}</a>
        </div>
      </article>
      <article class="card prod-card">
        <div class="prod-img"><img src="assets/img/cm-home.jpg" alt="Cell Mover"></div>
        <div class="prod-txt">
          <h3>Cell Mover</h3>
          <p class="body">키트를 고정하고 회전 손잡이로 버피코트층을 추출부에 맞춰 PRP 분리를 돕는 보조 장비입니다.</p>
          <a class="btn btn-line" href="cell-mover.html">셀무버 자세히 보기 {ic("chev")}</a>
        </div>
      </article>
    </div>
  </div>
</section>

<section class="section contact">
  <div class="container">
    <div class="sec-head" style="margin-bottom:40px">
      <span class="eyebrow">CONTACT US</span>
      <h2>제품 도입을 검토하고 계신가요?</h2>
      <p class="lead">궁금한 제품과 문의 내용을 남겨주시면 담당자가 안내해 드립니다.</p>
    </div>
    <div class="btn-row" style="justify-content:center"><a class="btn btn-primary" href="{KAKAO}" target="_blank" rel="noopener"><span class="kk">{ic("chat")}</span>도입 문의하기 {ic("arrow")}</a></div>
  </div>
</section>
'''

# ======================= PRP UNI =======================
STEPS = [("clip", "전문의 진료·평가", "시술 전, PRP의 적용 가능성과<br>환자 상태를 면밀히 검토합니다."),
         ("tube", "자가 혈액 채취", "환자의 혈액을<br>소량 채취합니다."),
         ("spin", "PRP 분리·조제", "원심분리를 통해<br>혈소판풍부혈장을 분리합니다."),
         ("syringe", "병변 부위 주입", "분리·조제된 PRP를<br>병변 부위에 주입합니다.")]
RING = '''<svg class="ring" viewBox="0 0 136 136" aria-hidden="true"><circle class="dash" cx="68" cy="68" r="63"/><path class="arc" d="M68 5 A63 63 0 0 1 131 68"/></svg>'''
steps_html = ""
for i, (icn, t, d) in enumerate(STEPS):
    if i:
        steps_html += f'<li class="p-arrow" aria-hidden="true">{ic("chev")}</li>'
    steps_html += f'''<li class="p-step"><div class="p-icon">{RING}<span class="icon-box pic"><img src="assets/icons/proc-{i+1}.png" alt=""></span></div>
        <span class="p-no">{i+1:02d}</span><h3>{t}</h3><span class="p-bar"></span><p class="sm">{d}</p></li>'''

WHY = [("why-1.jpg", "글로벌 수출 기업", "PRP UNI는 국내를 넘어 해외 여러 국가에 수출되는 제품입니다. 글로벌 기준에 맞는 품질 관리 시스템 아래 제조·공급됩니다."),
       ("why-2.jpg", "신의료기술 평가를 거친 기술", "PRP UNI는 회전근개 건병증·부분파열, 무릎 골관절염 적응증에서 신의료기술평가 위원회 평가를 완료했습니다(2026.11 기준). 자가 혈소판풍부혈장(PRP) 등 생물학적 체제를 기반으로 하는 의료기기입니다."),
       ("why-3.jpg", "특허기술 제품", "PRP UNI는 특허받은 기술을 바탕으로 개발된 제품입니다. 독자적인 특허 기술이 적용되어 안정적인 제품 성능을 제공합니다.")]
why_html = "".join(f'''
      <article class="card why-card"><div class="why-img"><img src="assets/img/{im}" alt=""></div>
        <span class="why-no">0{i+1}</span><h3>{t}</h3><p class="body">{d}</p></article>''' for i, (im, t, d) in enumerate(WHY))

PRP = f'''
<section class="hero hero-prp">
  <img class="bg" src="assets/img/prp-hero.jpg" alt="PRP UNI 키트와 세포 그래픽">
</section>

{SOLUTION}

<section class="section tone process">
  <div class="container">
    <div class="sec-head">
      <span class="eyebrow">PRP PROCESS</span>
      <h2>PRP 시술과정, 이렇게 진행됩니다</h2>
      <p class="lead">자가혈에서 유래한 혈소판을 분리·농축하는<br>PRP 시술은 아래의 단계로 안전하고 체계적으로 진행됩니다.</p>
    </div>
    <ul class="p-steps">{steps_html}</ul>
  </div>
</section>

<section class="section why">
  <div class="container">
    <div class="sec-head">
      <span class="eyebrow">WHY PRP UNI</span>
      <h2>PRP UNI를 선택하는 이유</h2>
    </div>
    <div class="why-grid">{why_html}
    </div>
  </div>
</section>

<section class="section tone device">
  <div class="container">
    <div class="sec-head">
      <span class="eyebrow">PRODUCT INFORMATION</span>
      <h2>제품 정보</h2>
      <p class="lead">PRP UNI는 식품의약품안전처 품목허가를 받은 <strong>의료기기</strong>입니다.</p>
      <div class="badges"><span>일회용</span><span>멸균의료기기</span><span>재사용금지</span></div>
    </div>
    <div class="card dev-table"><table>
      <tr><th>품목명</th><td>혈액 처리용 기구</td><th>모델명(용량)</th><td>RM-144(10 mL), RM-145(20 mL), RM-146(30 mL)</td></tr>
      <tr><th>품목허가번호</th><td>제허 26-673호</td><th>제조업허가번호</th><td>제3837호</td></tr>
      <tr><th>사용 목적</th><td colspan="3">인체로부터 채취한 혈액을 재주입하기 위한 처리과정을 거치는 데 사용하는 기구</td></tr>
      <tr><th>보관방법</th><td>실온보관</td><th>제조사</th><td>(주)레보메드 · 1660-4741</td></tr>
    </table></div>
    <div class="dev-grid">
      <article class="card dev-card"><span class="icon-box">{ic("shield")}</span><h3>안전한 사용 안내</h3><p class="sm dev-lead">본 제품은 멸균 일회용입니다. 의사 또는 간호사가 사용 직전에 개봉하며, 재사용하거나 재멸균하지 않습니다. 맨손으로 취급하거나 내부 부품을 분해·재조립하지 않으며, 오염되지 않은 자가혈액만 사용합니다.</p><p class="sm dev-lead dev-sub">다음에 해당하는 경우 혈액 채취 및 주입을 하지 않습니다.</p><ul>
        <li>진행 중인 악성종양, 혈액·면역 질환, 혈소판 관련 장애, 심한 전신 쇠약 또는 정신적 불안정</li>
        <li>조절되지 않는 당뇨·고혈압, 심장질환, 간·신장 장애</li>
        <li>마취제 또는 금속 알레르기, 사용 전 3일 이내 아스피린 등 혈소판 기능에 영향을 주는 약물 복용</li></ul></article>
      <article class="card dev-card"><span class="icon-box">{ic("clip")}</span><h3>사용 전 준비 및 사용 후 관리</h3><ul>
        <li>제품의 외관, 포장 손상·개봉 여부, 사용기한 및 구성품 누락 여부를 확인합니다.</li>
        <li>멸균상태가 유지된 제품만 사용하며, 수술실 등 위생관리가 엄격한 환경에서 사용합니다.</li>
        <li>사용 중 제품을 항상 세운 상태로 유지하고, 원심분리 시 제품과 밸런스 키트의 무게를 동일하게 맞춥니다.</li>
        <li>떨어뜨리거나 충격이 가해진 제품은 사용하지 않습니다.</li>
        <li>사용 후 재사용하거나 재멸균하지 말고 폐기물관리법에 따라 적절히 폐기합니다.</li></ul></article>
    </div>
  </div>
</section>
''' + INFO

# ======================= CELL MOVER =======================
FEAT = [("lock", "견고한 키트 고정", "홀더가 PRP UNI 키트를 상·하부로 단단히 고정해 사용 중에도 키트가 움직이지 않습니다."),
        ("rotate", "정밀한 위치 조절", "회전 손잡이로 Bottom cover를 회전시켜 버피코트층을 추출부 높이까지 정밀하게 맞춥니다."),
        ("level", "안정적인 거치", "약 3.2kg의 본체와 넓은 하단 받침으로 평평한 작업대 위에서 흔들림 없이 사용할 수 있습니다.")]
feat_html = "".join(f'''
      <article class="card feat-row"><div class="feat-txt"><span class="icon-box pic"><img src="assets/img/cm-ico-{n+1}.jpg" alt=""></span><span class="feat-no">{["HOLD","TURN","LOCK"][n]}</span><h3>{t}</h3><p class="body">{d}</p></div>
        <div class="feat-vid"><video class="autovid" autoplay muted loop playsinline preload="metadata" poster="assets/vid/cm-feat-{n+1}.jpg" aria-label="{t} 영상">
          <source src="assets/vid/cm-feat-{n+1}.webm" type="video/webm"><source src="assets/vid/cm-feat-{n+1}.mp4" type="video/mp4"></video></div></article>''' for n, (i, t, d) in enumerate(FEAT))


MODES=[("LIGHT PRP","혈소판 조절 혈장","버피 코트(Buffy coat)층의 일부<br>혼합 : 버피코트층의 일부만 혈장에<br>혼합하여 혈장 내 백혈구와<br>적혈구의 함량을 현저히 낮춥니다.","버피 코트(buffy coat)의 일부를<br>플라즈마 챔버로 이동"),
       ("RICH PRP","혈소판 고농축물","버피 코트(Buffy Coat) 전체<br>혼합 : 버피코트층 전체를 혈장에<br>혼합하여 혈소판 회수량을<br>극대화한 고농축 혈장 산물을<br>얻을 수 있습니다.","버피코트(buffy coat)층 전체를<br>플라즈마 챔버로 이동")]
AFTER_VID = '''<video class="mode-vid autovid" autoplay muted loop playsinline preload="metadata" poster="assets/vid/cm-after.jpg" aria-label="Cell Mover 사용 후 버피코트 이동 영상"><source src="assets/vid/cm-after.webm" type="video/webm"><source src="assets/vid/cm-after.mp4" type="video/mp4"></video>'''
mode_html="".join(f'''
      <article class="mode-card"><img src="assets/img/mode-{k+1}.jpg" alt="{t} 분리 예시">{AFTER_VID if k==1 else ""}
        <div class="mode-txt"><span class="mode-tag">{"Cell Mover 사용 전" if k==0 else "Cell Mover 사용 후"}</span><h3 class="mode-title">{t}</h3><p class="mode-sub">{sub}</p><span class="mode-bar"></span><p class="mode-body">{b}</p></div>
        <p class="mode-cap">{c}</p></article>''' for k,(t,sub,b,c) in enumerate(MODES))

PARTS = [("홀더", "키트가 움직이지 않게 고정", 40.5, 23.5),
         ("받침대", "키트가 올려지며 Bottom cover를 회전시킴", 46.5, 45.5),
         ("플레이트 (PLATE)", "키트 장착 시 기준면", 58, 49.5),
         ("조임 손잡이", "홀더 조임 및 풀림", 73.5, 23.5),
         ("회전 손잡이", "Bottom cover를 회전시켜 버피코트 위치를 조정", 64.5, 69.5)]
markers = "".join(f'<span class="mk" data-i="{i}" style="left:{x}%;top:{y}%">{i+1}</span>' for i, (_, _, x, y) in enumerate(PARTS))
parts_list = "".join(f'<li data-i="{i}"><span class="num">{i+1}</span><b>{n}</b><span class="sm">{d}</span></li>' for i, (n, d, _, _) in enumerate(PARTS))

HOW = [("step/step1-2.jpg", "④ 조임 손잡이를 <b>OPEN</b> 방향으로 돌려 홀더를 충분히 벌려 줍니다.", "step/step1-1.jpg"),
       ("step/step2.jpg", "키트의 추출부(주사바늘 삽입부)가 오른쪽에 오도록 하고, 키트 Bottom cover 바닥 부분의 Rib가 ② 받침대의 홈에 끼워지도록 위에서 아래로 올려놓습니다.", None),
       ("step/step3.jpg", "Plate 면까지 내려가도록 끝까지 밀어 내리고, 그 상태를 유지합니다.<span class=\"warn\">손을 놓으면 ② 받침대가 튀어 올라 버피코트 층이 깨질 수 있습니다.</span>", None),
       ("step/step4-2.jpg", "추출부 방향이 오른쪽인지 확인한 뒤, ④ 조임 손잡이를 <b>CLOSE</b> 방향으로 돌려 ① 홀더를 조여 키트를 고정합니다.", "step/step4-1.jpg"),
       ("step/step5-2.jpg", "⑤ 회전 손잡이를 <b>UP</b> 방향으로 돌려 버피코트가 추출부까지 올라오도록 위치를 조정합니다.", "step/step5-1.jpg"),
       ("step/step6.jpg", "장비가 밀리지 않게 잡고, 주사기 바늘을 키트의 추출부에 삽입하여 PRP를 채취합니다.", None),
       ("step/step7-2.jpg", "키트를 위에서 누르며 ④ 조임 손잡이를 <b>OPEN</b> 방향으로 돌려 홀더를 벌린 후 키트를 꺼냅니다.", "step/step7-1.jpg")]
how_html = ""
for i, (im, d, dial) in enumerate(HOW):
    vid_html = (f'<video class="autovid step-vid" autoplay muted loop playsinline preload="metadata" poster="assets/vid/cm-step-{i+1}.jpg" aria-label="STEP {i+1:02d} 영상"><source src="assets/vid/cm-step-{i+1}.webm" type="video/webm"><source src="assets/vid/cm-step-{i+1}.mp4" type="video/mp4"></video>' if i < 7 else "")
    dial_html = f'<img class="dial{" dial-r" if i == 0 else ""}" src="assets/img/{dial}" alt="">' if dial else ""
    how_html += f'''
      <article class="card how-card"><div class="how-img"><img{' class="photo"' if i < 7 else ''} src="assets/img/{im}" alt="STEP {i+1:02d}">{vid_html}{dial_html}</div>
        <div class="how-txt"><span class="step">STEP {i+1:02d}</span><p class="body">{d}</p></div></article>'''
how_html += f'''
      <article class="card how-card how-cta"><div class="how-txt"><span class="step">HELP</span>
        <h3>사용 중 궁금한 점이 있으신가요?</h3><p class="body">조작 방법이나 키트 결합에 관한 문의는<br>담당자가 빠르게 안내해 드립니다.</p>
        <a class="btn btn-primary" href="{KAKAO}" target="_blank" rel="noopener">카카오톡 문의 {ic("chev")}</a></div></article>'''

SPEC = [("제품명", "Cell Mover"), ("모델명", "RM-271"), ("제조업자", "(주)레보메드"),
        ("주소", "(16801) 경기도 용인시 수지구 고기로 437, 4층"), ("포장단위", "1 Set"),
        ("보관방법", "온도(-10℃ ~ 40℃), 습도(20% ~ 80%)"), ("크기 및 중량", "152mm × 162mm × 296mm / 3.2kg")]
spec_html = "".join(f"<tr><th>{k}</th><td>{v}</td></tr>" for k, v in SPEC)

CAU = [("drop", "오염 방지", [("교차 오염 방지", "사용 전후 장비 표면(특히 받침대 및 홀더 부위)을 적절한 소독제(예: 70% 이소프로필 알코올)로 소독하여 <span class=\"em\">샘플 간 교차 오염을 방지</span>하십시오.")]),
       ("level", "거치 및 거치대(탁자) 환경", [
           ("평평하고 안정된 수평면 설치", "장비(중량 약 3.2kg)의 전도를 막기 위해 진동이 없고 평평하며 견고한 탁자/테이블 위에 설치하여 사용하십시오."),
           ("미끄럼 및 낙하 방지", "장비 바닥면의 고무 발(Feet)이나 받침대에 이물질이나 오염이 없도록 유지하십시오. PRP 채취 및 손잡이 조작 시 한 손으로 장비 본체를 안정적으로 잡고 조작하십시오."),
           ("보관 및 작업 환경 조건 준수", "직사광선, 습기, 높은 열원 부근을 피하고, 규정된 온도(-10℃~40℃) 및 습도(20%~80%) 범위 내에서 사용 및 보관하십시오.")]),
       ("tool", "기계적 조작 및 유지보수", [
           ("무리한 힘 가하기 금지", "조임 손잡이 및 회전 손잡이는 정해진 방향(OPEN/CLOSE, UP/DOWN)을 확인하고, 무리한 힘을 가하여 회전시키지 마십시오. (부품 파손 및 키트 변형 원인)"),
           ("키트 결합 상태 확인", "작업 전 홀더가 키트를 충분히 고정하고 있는지, Rib 및 받침 홈이 정밀하게 결합되었는지 반드시 확인한 후 조작하십시오."),
           ("임의 분해 및 개조 금지", "장비를 임의로 분해, 수리, 개조하지 마십시오. 제품의 손상이나 오작동의 원인이 될 수 있습니다.")])]
cau_html = ""
for icn, t, items in CAU:
    lis = "".join(f'<li><b>{a}</b><p class="sm">{b}</p></li>' for a, b in items)
    cau_html += f'''
      <article class="card cau-card"><span class="icon-box">{ic(icn)}</span><h3>{t}</h3><ul>{lis}</ul></article>'''

CM = f'''
<section class="hero hero-cm">
  <img class="bg" src="assets/img/cm-hero-banner.jpg" alt="">
  <div class="container">
    <img class="cm-hero-prod" src="assets/img/cm-hero-product.png" alt="CELL MOVER 제품">
    <div class="cm-hero-txt">
      <h1 class="cm-title">CELL MOVER</h1>
      <span class="cm-line"></span>
      <p class="cm-sub">키트를 견고히 고정하고, 회전 조작으로<br>버피코트층 위치를 정밀하게 조절합니다</p>
      <div class="btn-row">
        <a class="btn btn-primary" href="{KAKAO}" target="_blank" rel="noopener"><span class="kk">{ic("chat")}</span>도입 문의하기 {ic("chev")}</a>
        <a class="btn btn-line" href="#howto">사용 방법 보기 {ic("chev").replace('d="M9 6l6 6-6 6"','d="M6 9l6 6 6-6"')}</a>
      </div>
    </div>
  </div>
</section>

<section class="section features-cm">
  <div class="container">
    <div class="sec-head">
      <span class="eyebrow">KEY FEATURES</span>
      <h2>PRP 분리를 더 안정적으로</h2>
      <p class="lead">CELL MOVER는 PRP UNI 키트를 고정하고 버피코트층의 위치를 조절해<br>분리 과정을 더 간편하고 정확하게 돕습니다.</p>
    </div>
    <div class="feat-grid">{feat_html}
    </div>
    <div class="card turn-card"><div class="turn-row" role="img" aria-label="CELL MOVER 턴어라운드"><img src="assets/img/turn-1.png" alt="" style="flex:516"><img src="assets/img/turn-2.png" alt="" style="flex:576"><img src="assets/img/turn-3.png" alt="" style="flex:522"><img src="assets/img/turn-4.png" alt="" style="flex:586"></div></div>
    <div class="mode-grid">{mode_html}
    </div>
  </div>
</section>

<section class="section tone parts">
  <div class="container">
    <div class="sec-head">
      <span class="eyebrow">PRODUCT GUIDE</span>
      <h2>제품 구성</h2>
      <p class="lead">Cell Mover · RM-271</p>
    </div>
    <div class="parts-wrap">
      <div class="card parts-img"><p class="parts-hint sm">마우스를 올리면 제품이 확대되어 보입니다.</p><div class="pi"><img src="assets/img/cm-parts.jpg" alt="CELL MOVER 구성품"><span class="lens"></span>{markers}</div></div>
      <div class="card parts-list"><h3>주요 구성품</h3><ol>{parts_list}</ol></div>
    </div>
    <p class="note cm-note">* 본 제품은 의료기기가 아닙니다.</p>
  </div>
</section>

<section class="section howto" id="howto">
  <div class="container">
    <div class="sec-head">
      <span class="eyebrow">HOW TO USE</span>
      <h2>사용 방법</h2>
      <p class="lead">7단계로 키트를 고정하고 PRP를 분리합니다.</p>
    </div>
    <div class="how-grid">{how_html}
    </div>
  </div>
</section>

<section class="section tone spec">
  <div class="container">
    <div class="sec-head">
      <span class="eyebrow">SPECIFICATIONS</span>
      <h2>제품 사양</h2>
    </div>
    <div class="spec-wrap">
      <div class="card spec-img"><img src="assets/img/cm-product.jpg" alt="CELL MOVER"></div>
      <div class="card spec-table"><table>{spec_html}</table></div>
    </div>
  </div>
</section>

<section class="section caution">
  <div class="container">
    <div class="sec-head">
      <span class="eyebrow">CAUTION</span>
      <h2>사용 시 주의사항</h2>
      <p class="lead">안전하고 정확한 사용을 위해 아래 내용을 반드시 확인해 주세요.</p>
    </div>
    <div class="cau-grid">{cau_html}
    </div>
  </div>
</section>
''' + INFO

for fn, title, active, body in [("index.html", "PRP UNI × Cell Mover | REV-MED", "home", HOME),
                                ("prp-uni.html", "PRP UNI | REV-MED", "prp", PRP),
                                ("cell-mover.html", "CELL MOVER | REV-MED", "cm", CM)]:
    with open(os.path.join(os.environ.get("OUT", ROOT), fn), "w", encoding="utf-8") as f:
        f.write(head(title, active) + body + FOOT)
print("built")
