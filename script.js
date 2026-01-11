// 모바일 네비게이션 토글
const mobileNavToggle = document.getElementById('mobile-nav-toggle');
const sidebar = document.querySelector('.sidebar');
const navLinks = document.querySelectorAll('.side-nav a');

mobileNavToggle.addEventListener('click', () => {
    sidebar.classList.toggle('open');
    mobileNavToggle.classList.toggle('active');
});

// 네비게이션 링크 클릭 시 모바일 메뉴 닫기
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        sidebar.classList.remove('open');
        mobileNavToggle.classList.remove('active');
    });
});

// 부드러운 스크롤
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const targetId = this.getAttribute('href');
        if (targetId === '#') return;
        
        const target = document.querySelector(targetId);
        if (target) {
            const offset = 80;
            const targetPosition = target.offsetTop - offset;
            
            window.scrollTo({
                top: targetPosition,
                behavior: 'smooth'
            });
        }
    });
});

// 활성 네비게이션 링크 하이라이트
const sections = document.querySelectorAll('section[id]');

window.addEventListener('scroll', () => {
    let current = '';
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        const scrollY = window.scrollY;
        
        if (scrollY >= sectionTop - 200) {
            current = section.getAttribute('id');
        }
    });

    navLinks.forEach(link => {
        link.classList.remove('active');
        const href = link.getAttribute('href');
        if (href === `#${current}`) {
            link.classList.add('active');
        }
    });
});

// Experience 탭 기능
const tabButtons = document.querySelectorAll('.tab-button');
const tabPanels = document.querySelectorAll('.tab-panel');

tabButtons.forEach(button => {
    button.addEventListener('click', () => {
        const targetTab = button.getAttribute('data-tab');
        
        // 모든 버튼과 패널에서 active 클래스 제거
        tabButtons.forEach(btn => btn.classList.remove('active'));
        tabPanels.forEach(panel => panel.classList.remove('active'));
        
        // 클릭한 버튼과 해당 패널에 active 클래스 추가
        button.classList.add('active');
        const targetPanel = document.getElementById(targetTab);
        if (targetPanel) {
            targetPanel.classList.add('active');
        }
    });
});

// 섹션 진입 시 애니메이션
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('fade-in');
        }
    });
}, observerOptions);

// 애니메이션 대상 요소들
const animateElements = document.querySelectorAll('.project-card, .tab-panel, .philosophy-quote');

animateElements.forEach(el => {
    observer.observe(el);
});

// 프로젝트 카드 호버 효과
const projectCards = document.querySelectorAll('.project-card');

projectCards.forEach(card => {
    card.addEventListener('mouseenter', function() {
        this.style.transform = 'translateY(-5px)';
    });
    
    card.addEventListener('mouseleave', function() {
        this.style.transform = 'translateY(0)';
    });
});

// 스크롤 시 사이드바 스타일 조정
let lastScrollTop = 0;
window.addEventListener('scroll', () => {
    const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
    
    if (scrollTop > lastScrollTop && scrollTop > 100) {
        // 아래로 스크롤
    } else {
        // 위로 스크롤
    }
    
    lastScrollTop = scrollTop <= 0 ? 0 : scrollTop;
});

// 페이지 로드 시 초기 설정
window.addEventListener('load', () => {
    // 첫 번째 탭 패널 활성화
    const firstPanel = document.querySelector('.tab-panel');
    if (firstPanel) {
        firstPanel.classList.add('active');
    }
    
    // 히어로 섹션으로 스크롤 (필요시)
    // window.scrollTo(0, 0);
});

// 외부 링크에 대한 처리
document.querySelectorAll('a[href^="http"]').forEach(link => {
    link.setAttribute('target', '_blank');
    link.setAttribute('rel', 'noopener noreferrer');
});

// 콘솔 메시지
console.log('%c안녕하세요! 👋', 'color: #64ffda; font-size: 20px; font-weight: bold; font-family: monospace;');
console.log('%c이 페이지는 HTML, CSS, JavaScript만으로 만들어졌습니다.', 'color: #8892b0; font-size: 14px; font-family: monospace;');
console.log('%cBrittany Chiang 스타일을 참고하여 제작했습니다.', 'color: #64ffda; font-size: 12px; font-family: monospace;');

// 키보드 접근성 개선
document.addEventListener('keydown', (e) => {
    // ESC 키로 모바일 메뉴 닫기
    if (e.key === 'Escape' && sidebar.classList.contains('open')) {
        sidebar.classList.remove('open');
        mobileNavToggle.classList.remove('active');
    }
});

// 탭 네비게이션 (키보드 접근성)
tabButtons.forEach((button, index) => {
    button.addEventListener('keydown', (e) => {
        let newIndex;
        
        if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
            e.preventDefault();
            newIndex = (index + 1) % tabButtons.length;
        } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
            e.preventDefault();
            newIndex = (index - 1 + tabButtons.length) % tabButtons.length;
        }
        
        if (newIndex !== undefined) {
            tabButtons[newIndex].focus();
            tabButtons[newIndex].click();
        }
    });
});
