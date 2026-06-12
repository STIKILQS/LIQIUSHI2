/* =========================================================
   script.js — index.html 전용
   ---------------------------------------------------------
   변경점 (모달 → 상세 페이지 방식):
   - setupModal() 제거
   - 카드 클릭 시 project.html?id=... 으로 이동
   - 버튼 제거, 카드 전체(<a>)가 클릭 영역
   - 호버 시 제목 오버레이 표시는 CSS가 담당
   ========================================================= */


/* ---------------------------------------------------------
   projects.json 불러오기
--------------------------------------------------------- */
fetch('data/projects.json')
  .then(function (response) {
    return response.json();
  })
  .then(function (projects) {
    renderProjects(projects);
  })
  .catch(function (error) {
    console.error('projects.json 을 불러오지 못했습니다:', error);
  });


/* ---------------------------------------------------------
   카드 렌더링
   ---------------------------------------------------------
   변경 전: <img> + <h3> + <button>
   변경 후: <a href="project.html?id=..."> 로 전체를 감싸고
            <img> + <div class="card-overlay"><h3></div>
            버튼은 없음. 카드 전체가 링크.
--------------------------------------------------------- */
function renderProjects(projects) {
  const list = document.querySelector('#project-list');

  projects.forEach(function (project) {
    const li = document.createElement('li');
    if (project.featured) {
      li.classList.add('featured');
    }

    li.innerHTML = `
      <a href="project.html?id=${project.id}">
        <img src="${project.thumbnail}" class="thumb default" alt="${project.title}">
        <img src="${project.hoverImage}" class="thumb hover" alt="${project.title}">
        <div class="card-overlay">
          <h3>${project.title}</h3>
        </div>
      </a>
    `;

    list.appendChild(li);
  });
}



/* ---------------------------------------------------------
   스크롤 — 네비게이션 / TOP 버튼
--------------------------------------------------------- */
const navbar = document.querySelector('#navbar');
const topBtn = document.querySelector('.back-to-top-btn');

window.addEventListener('scroll', function () {
  if (window.scrollY > 50) {
    navbar.classList.add('scrolled');
    topBtn.classList.add('visible');
  } else {
    navbar.classList.remove('scrolled');
    topBtn.classList.remove('visible');
  }
});


/* ---------------------------------------------------------
   커스텀 마우스 커서
--------------------------------------------------------- */
const cursor = document.querySelector('.custom-cursor');

window.addEventListener('mousemove', function (e) {
  cursor.style.left = e.clientX + 'px';
  cursor.style.top  = e.clientY + 'px';
});

const projectsSection = document.querySelector('#projects');

projectsSection.addEventListener('mouseover', function (e) {
  if (e.target.closest('#project-list li')) {
    cursor.style.transform = 'translate(-50%, -50%) scale(3)';
    cursor.style.backgroundColor = 'rgba(0, 123, 255, 0.2)';
  }
});

projectsSection.addEventListener('mouseout', function (e) {
  if (e.target.closest('#project-list li')) {
    cursor.style.transform = 'translate(-50%, -50%) scale(1)';
    cursor.style.backgroundColor = '#007bff';
  }
});
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.animationPlayState = 'running';
    }
  });
}, { threshold: 0.2 });

document.querySelectorAll('.fade-up, .fade-scale').forEach(el => {
  el.style.animationPlayState = 'paused'; // 初始暂停
  observer.observe(el);
});



document.querySelectorAll('.about-text p').forEach((p, lineIndex, allParagraphs) => {
  const chars = p.textContent.split('');
  p.innerHTML = chars.map(c => {
    if (c === ' ') {
      return `<span class="space">&nbsp;</span>`;
    }
    return `<span>${c}</span>`;
  }).join('');

  const spans = p.querySelectorAll('span');

  p.addEventListener('mousemove', e => {
    const rect = p.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const index = Math.floor(x / (rect.width / spans.length));

    // 鼠标所在行 ±1 行也放大
    allParagraphs.forEach((para, i) => {
      const paraSpans = para.querySelectorAll('span');
      if (Math.abs(i - lineIndex) <= 1) { // 当前行和上下各一行
        paraSpans.forEach((span, j) => {
          if (Math.abs(j - index) <= 2) { // 横向 ±3 个字符
            span.classList.add('active');
          } else {
            span.classList.remove('active');
          }
        });
      } else {
        paraSpans.forEach(span => span.classList.remove('active'));
      }
    });
  });

  p.addEventListener('mouseleave', () => {
    allParagraphs.forEach(para => {
      para.querySelectorAll('span').forEach(span => span.classList.remove('active'));
    });
  });
});



const imgContainer = document.querySelector('#detail-images');
const pageLayout = document.querySelector('.project-layout');

imgContainer.addEventListener('scroll', () => {
  const bottom = imgContainer.scrollTop + imgContainer.clientHeight >= imgContainer.scrollHeight;
  if (bottom) {
    pageLayout.style.overflow = 'auto'; // 解锁页面滚动
  }
});

project.detailImages.forEach(src => {
  const img = document.createElement('img');
  img.src = src;
  img.classList.add('detail-img');
  document.getElementById('detail-images').appendChild(img);
});

const title = document.getElementById('big-title');

window.addEventListener('scroll', () => {
  const scrollY = window.scrollY;
  const maxScroll = 400; // 控制缩放范围
  const scale = Math.max(1, 1.5 - scrollY / maxScroll); // 从1.5倍缩小到1倍
  const fontSize = Math.max(3, 12 - scrollY / 30);      // 字体从12rem缩小到3rem

  title.style.transform = `scale(${scale})`;
  title.style.fontSize = `${fontSize}rem`;
});


