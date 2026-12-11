# 기획서

## 1. 주제 · 브랜드명 · 타깃

- **주제:** 가상 니치 향수 브랜드 소개 웹사이트
- **브랜드명:** ESCALE (에스칼)
- **슬로건:** Wear the World.

ESCALE은 세계 각 도시와 장소의 고유한 분위기를 향으로 표현하는 가상 향수 브랜드입니다. 계절과 여행지의 특색을 향수에 담아 새로운 장소를 상상하고 여행의 기억을 간직하는 경험을 제안합니다.

**타깃**

- 여행과 향수에 관심이 있는 사람
- 향수에 담긴 이야기와 감성을 중요하게 생각하는 사람
- 개성 있는 향으로 자신의 취향을 표현하고 싶은 사람

## 2. 페이지 구성 (섹션 4개 이상)

### 메인 페이지 (index.html)

| 섹션 | 디자인 | 주요 내용 |
| --- | --- | --- |
| Hero | 전체 배경형 | 브랜드명, 슬로건 및 브랜드 소개 |
| Our Story | 텍스트 중심형 | 브랜드 콘셉트와 철학 소개 |
| Collection | 슬라이더형 | 계절과 여행지를 테마로 한 향수 4종 소개 |
| Scent Journey | 좌우 분할형 | 향기를 통한 상상과 여행의 기억 |
| Contact CTA | 컬러 블록형 | 문의하기 페이지로 이동 |

**컬렉션 구성**

| 계절 | 도시 | 콘셉트 |
| --- | --- | --- |
| 봄 | Kyoto, Japan | 벚꽃이 피는 교토의 봄 |
| 여름 | Jeju, Korea | 푸른 바다와 청량한 바람 |
| 가을 | Prague, Czech Republic | 황금빛 단풍과 오래된 거리 |
| 겨울 | New York, USA | 차가운 공기와 겨울 도시의 분위기 |

### 문의하기 페이지 (contact.html)

- 입력 항목: Name, Email, Inquiry Type, Message
- 필수 입력값 및 이메일 형식 검사
- 입력 오류 발생 시 해당 입력 항목 아래에 오류 메시지 표시
- 검증 성공 시 성공 모달 표시
- 실제 문의 전송은 하지 않음

### 공통 구성

- 헤더: 브랜드 로고, 내비게이션, 다크모드 버튼
- 푸터: 브랜드명, 슬로건, 주요 페이지 이동 링크
- PC·태블릿·모바일 반응형 레이아웃과 두 페이지 간 이동 링크 적용

## 3. 사용할 라이브러리와 이유

| 라이브러리 | 적용 위치 | 사용 이유 |
| --- | --- | --- |
| Swiper.js | Collection | 계절별 향수 4종을 슬라이더로 구성하여 편리하게 탐색할 수 있도록 구현 |
| AOS | Our Story, Scent Journey, Contact CTA | 스크롤에 따라 콘텐츠가 자연스럽게 등장하도록 하여 시각적 완성도를 높임 |

## 4. 필수 요건 배치 계획

| 필수 요건 | 적용 위치 | 구현 계획 |
| --- | --- | --- |
| 반응형 | 두 페이지 전체 | 화면 크기에 따른 레이아웃 조정 및 모바일 햄버거 메뉴 적용 |
| 다크모드 | 두 페이지 전체 | 토글 버튼과 CSS 변수를 활용하여 전체 색상 전환 |
| 모달 | 문의하기 페이지 | 폼 검증 성공 시 모달 표시 및 닫기 기능 구현 |
| 폼 에러 확인 | 문의하기 페이지 | 필수 입력 항목 4개와 이메일 형식 검사, 오류 메시지 표시 |
| 라이브러리 | 메인 페이지 | Swiper 슬라이더와 AOS 스크롤 등장 효과 적용 |

---

# 코드 설명

## 문항 1. JavaScript: 다크모드 토글 흐름

다크모드는 `index.html`과 `contact.html`의 헤더 버튼에서 사용할 수 있습니다. 두 페이지는 공통으로 `js/script.js`와 `css/style.css`를 연결합니다. 버튼을 클릭하면 함수가 실행되어 `body`의 클래스를 바꾸고, CSS가 바뀐 클래스에 맞는 색상을 적용합니다.

### 1. 버튼에 클릭 이벤트 연결

두 HTML 파일의 다크모드 버튼에는 `theme-toggle` 클래스가 있습니다.

```html
<button class="theme-toggle" type="button" aria-pressed="false">다크모드</button>
```

`js/script.js`에서 `querySelector('.theme-toggle')`로 버튼을 선택하여 `themeButton`에 저장합니다. `addEventListener()`로 이 버튼의 `click` 이벤트에 `toggleTheme` 함수를 연결합니다. 따라서 사용자가 버튼을 클릭할 때마다 `toggleTheme()`가 실행됩니다.

```javascript
const themeButton = document.querySelector('.theme-toggle');

themeButton.addEventListener('click', toggleTheme);
```

### 2. 함수 실행과 클래스 추가·제거

`js/script.js`의 `toggleTheme()`는 다음과 같습니다.

```javascript
function toggleTheme() {
  document.body.classList.toggle('dark-mode');

  if (document.body.classList.contains('dark-mode')) {
    themeButton.setAttribute('aria-pressed', 'true');
  } else {
    themeButton.setAttribute('aria-pressed', 'false');
  }
}
```

`classList.toggle('dark-mode')`는 `body`에 `dark-mode` 클래스가 없으면 추가하고, 있으면 제거합니다. 처음 클릭하면 클래스가 추가되어 다크모드가 되고, 다시 클릭하면 클래스가 제거되어 라이트모드로 돌아갑니다.

함수 안의 조건문은 `classList.contains()`로 다크모드 여부를 확인하여 버튼의 `aria-pressed` 값을 바꿉니다. 이 속성은 보조 기술에 버튼의 켜짐 상태를 전달하며, 화면 색상은 CSS에서 처리합니다.

### 3. 클래스에 따라 CSS 색상 변경

`css/style.css`는 `:root`에 기본 색상 변수를 정의하고, `body.dark-mode`에서 다크모드 색상으로 다시 정의합니다. 아래는 실제 코드에서 배경색과 글자색에 해당하는 부분을 발췌한 것입니다.

```css
:root {
  --bg: #f6f3ee;
  --ink: #262b2b;
}

body.dark-mode {
  --bg: #1c1c1e;
  --ink: #f4f1eb;
}

body {
  background: var(--bg);
  color: var(--ink);
}
```

`body.dark-mode`는 `body`에 `dark-mode` 클래스가 있을 때 적용됩니다. 클래스가 추가되면 `--bg`가 아이보리색에서 차콜색으로, `--ink`가 어두운 글자색에서 밝은 글자색으로 바뀝니다. `body`의 `background`와 `color`가 `var()`로 이 변수들을 사용하므로 화면에 변경된 색상이 표시됩니다. 헤더, 카드, 입력창 등도 각 색상 변수를 사용하여 함께 바뀝니다.

클래스가 제거되면 다크모드 변수 정의가 적용되지 않아 `:root`의 기본 색상으로 돌아갑니다. 즉, 전체 흐름은 **버튼 클릭 → `toggleTheme()` 실행 → `body`의 `dark-mode` 클래스 추가·제거 → CSS 변수 변경 → 화면 색상 변경**입니다.

## 문항 2. HTML + CSS: 반응형 영역 설명

메인 페이지의 **Scent Journey** 영역은 화면 너비에 따라 두 카드를 가로 또는 세로로 배치합니다. 넓은 화면에서는 Imagine과 Remember가 좌우로 나란히 보이고, 너비가 767px 이하인 화면에서는 Imagine 아래에 Remember가 배치됩니다.

### 1. HTML 구조

`index.html`의 해당 영역은 다음과 같습니다.

```html
<section id="journey" class="journey" aria-labelledby="journey-title">
  <h2 id="journey-title">Scent Journey</h2>
  <div class="journey-list">
    <article class="journey-card" data-aos="fade-right">
      <img class="journey-image" src="assets/images/journey-imagine-paris.png" alt="따뜻한 햇살 아래 카페와 에펠탑이 보이는 파리 거리 풍경" loading="lazy" width="1448" height="1086">
      <h3>Imagine — 향기로 떠나는 여행</h3>
      <p>아직 가보지 못한 곳도, 향기를 통해 상상할 수 있습니다. ESCALE이 담아낸 장소의 분위기를 느끼며 일상 속에서 새로운 여행을 시작해 보세요.</p>
    </article>
    <article class="journey-card" data-aos="fade-left">
      <img class="journey-image" src="assets/images/journey-remember.png" alt="프라하가 내려다보이는 창가에 놓인 여행 사진과 ESCALE 향수" loading="lazy" width="1448" height="1086">
      <h3>Remember — 향기로 간직하는 여행</h3>
      <p>여행지의 분위기를 담은 향수와 함께 그곳의 순간을 보내보세요. 일상으로 돌아온 어느 날, 익숙한 향기가 여행의 풍경과 감정을 다시 떠올리게 할지도 모릅니다.</p>
    </article>
  </div>
</section>
```

`section.journey`는 Scent Journey 전체 영역이며, `h2`는 영역의 제목입니다. `div.journey-list`는 두 개의 `article.journey-card`를 감싸는 배치용 부모 요소입니다. 각 카드에는 `img.journey-image`, 제목인 `h3`, 설명인 `p`가 들어 있습니다. 두 카드의 배치 방향은 부모인 `.journey-list`의 CSS에서 결정합니다.

### 2. 넓은 화면의 기본 CSS

`css/style.css`에서 `.journey-list`에 다음 스타일을 적용합니다.

```css
.journey-list {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 3rem;
  margin-top: 3rem;
}
```

- `display: grid`는 두 카드를 Grid로 배치합니다.
- `grid-template-columns: repeat(2, minmax(0, 1fr))`는 최소 너비를 0으로 하는 같은 비율의 열 두 개를 만듭니다. 열 사이 간격을 제외한 공간을 두 열이 나누어 사용하므로 Imagine과 Remember가 같은 너비로 나란히 표시됩니다.
- `gap: 3rem`은 두 카드 사이의 간격을 만듭니다.
- `margin-top: 3rem`은 제목과 카드 목록 사이의 위쪽 여백을 만듭니다.

### 3. 미디어쿼리에서 바뀌는 속성

`css/style.css`의 `@media (max-width: 767px)`는 화면의 뷰포트 너비가 **767px 이하일 때** 적용됩니다. 그 안에서 `.journey-list`가 포함된 다음 규칙이 실행됩니다. 아래는 관련 부분만 발췌한 코드입니다.

```css
@media (max-width: 767px) {
  .swiper:not(.swiper-initialized) .swiper-wrapper, .journey-list {
    grid-template-columns: 1fr;
  }
}
```

바뀌는 속성은 `grid-template-columns`입니다. 기본값인 `repeat(2, minmax(0, 1fr))`가 `1fr`로 덮어써지면서 두 열이 한 열로 바뀝니다. 따라서 두 카드는 HTML에 작성된 순서대로 Imagine이 위, Remember가 아래에 표시됩니다. `display: grid`는 그대로 유지되며, 기존 `gap: 3rem`은 세로로 놓인 카드 사이의 간격으로 사용됩니다.

너비가 다시 767px보다 커지면 이 미디어쿼리가 적용되지 않아 기본 2열 배치로 돌아갑니다. 화면이 좁을 때도 카드 두 개를 좌우로 유지하면 이미지와 설명의 너비가 작아지므로, 한 열로 바꾸어 각 카드를 넓게 읽을 수 있도록 했습니다.

### 4. 이미지 크기와 실제 화면 변화

이미지에는 다음 공통 스타일을 적용합니다.

```css
.journey-image {
  display: block;
  width: 100%;
  height: auto;
  margin-bottom: 2rem;
}
```

`width: 100%`는 이미지가 각 카드의 너비를 채우게 하고, `height: auto`는 원래 이미지 비율에 맞춰 높이가 조절되게 합니다. 따라서 카드가 2열에서 1열로 바뀌어 너비가 달라져도 이미지가 찌그러지지 않습니다. `display: block`으로 이미지를 블록 요소로 표시하고, `margin-bottom: 2rem`으로 이미지와 아래 제목 사이의 간격을 유지합니다.

| 뷰포트 너비 | 열 구성 | 화면 변화 |
| --- | --- | --- |
| 767px 초과 | 같은 비율의 2열 | Imagine과 Remember가 좌우로 표시됨 |
| 767px 이하 | `1fr`의 1열 | Imagine 위, Remember 아래로 표시됨 |

이 배치 변화는 HTML 구조를 바꾸거나 JavaScript를 실행하지 않고, **같은 HTML에 CSS 미디어쿼리를 적용하여 구현**합니다.
