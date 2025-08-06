// 中国风网站交互效果

document.addEventListener('DOMContentLoaded', function() {
    // 添加淡入动画效果
    const fadeElements = document.querySelectorAll('.jumbotron, .card, .chinese-heading');
    fadeElements.forEach((element, index) => {
        element.classList.add('fade-in-element');
        element.style.animationDelay = `${index * 0.2}s`;
    });

    // 添加边框发光效果
    const glowElements = document.querySelectorAll('.chinese-border');
    glowElements.forEach(element => {
        element.classList.add('glow-element');
    });

    // 导航栏滚动效果
    const navbar = document.querySelector('.navbar');
    window.addEventListener('scroll', function() {
        if (window.scrollY > 50) {
            navbar.style.padding = '0.5rem 0';
            navbar.style.boxShadow = '0 5px 15px rgba(0, 0, 0, 0.1)';
        } else {
            navbar.style.padding = '0.8rem 0';
            navbar.style.boxShadow = '0 2px 10px rgba(0, 0, 0, 0.2)';
        }
    });

    // 按钮点击波纹效果
    const buttons = document.querySelectorAll('.btn');
    buttons.forEach(button => {
        button.addEventListener('click', function(e) {
            const x = e.clientX - e.target.getBoundingClientRect().left;
            const y = e.clientY - e.target.getBoundingClientRect().top;
            
            const ripple = document.createElement('span');
            ripple.style.position = 'absolute';
            ripple.style.width = '1px';
            ripple.style.height = '1px';
            ripple.style.borderRadius = '50%';
            ripple.style.backgroundColor = 'rgba(255, 255, 255, 0.7)';
            ripple.style.transform = 'scale(0)';
            ripple.style.animation = 'ripple 0.6s linear';
            ripple.style.left = `${x}px`;
            ripple.style.top = `${y}px`;
            
            this.appendChild(ripple);
            
            setTimeout(() => {
                ripple.remove();
            }, 600);
        });
    });

    // 添加中国风水墨效果
    const addInkEffect = () => {
        const inkContainer = document.createElement('div');
        inkContainer.className = 'ink-container';
        inkContainer.style.position = 'fixed';
        inkContainer.style.top = '0';
        inkContainer.style.left = '0';
        inkContainer.style.width = '100%';
        inkContainer.style.height = '100%';
        inkContainer.style.pointerEvents = 'none';
        inkContainer.style.zIndex = '9999';
        document.body.appendChild(inkContainer);

        document.addEventListener('mousemove', function(e) {
            if (Math.random() > 0.98) {
                const ink = document.createElement('div');
                ink.className = 'ink-drop';
                ink.style.position = 'absolute';
                ink.style.width = '2px';
                ink.style.height = '2px';
                ink.style.backgroundColor = 'rgba(198, 47, 47, 0.1)';
                ink.style.borderRadius = '50%';
                ink.style.left = `${e.clientX}px`;
                ink.style.top = `${e.clientY}px`;
                ink.style.transform = 'scale(0)';
                ink.style.transition = 'all 2s ease-out';
                
                inkContainer.appendChild(ink);
                
                setTimeout(() => {
                    ink.style.transform = 'scale(50)';
                    ink.style.opacity = '0';
                }, 10);
                
                setTimeout(() => {
                    ink.remove();
                }, 2000);
            }
        });
    };

    // 添加水墨效果
    addInkEffect();
});

// 添加波纹动画样式
const style = document.createElement('style');
style.textContent = `
    @keyframes ripple {
        to {
            transform: scale(30);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);