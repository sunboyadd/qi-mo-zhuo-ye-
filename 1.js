
        // 粒子效果实现
        class ParticleEffect {
            constructor() {
                this.canvas = document.getElementById('particleCanvas');
                this.ctx = this.canvas.getContext('2d');
                this.particles = [];
                this.resizeCanvas();
                this.createParticles();
                this.animate();
                
                // 监听窗口大小变化
                window.addEventListener('resize', () => this.resizeCanvas());
            }
            
            // 调整画布大小
            resizeCanvas() {
                this.canvas.width = window.innerWidth;
                this.canvas.height = window.innerHeight;
            }
            
            // 创建粒子
            createParticles() {
                const particleCount = Math.floor((this.canvas.width * this.canvas.height) / 15000);
                this.particles = [];
                
                for (let i = 0; i < particleCount; i++) {
                    this.particles.push({
                        x: Math.random() * this.canvas.width,
                        y: Math.random() * this.canvas.height,
                        size: Math.random() * 3 + 1,
                        speedX: Math.random() * 0.5 - 0.25,
                        speedY: Math.random() * 0.5 - 0.25,
                        color: `rgba(52, 152, 219, ${Math.random() * 0.5 + 0.2})`
                    });
                }
            }
            
            // 绘制粒子
            drawParticles() {
                this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
                
                this.particles.forEach(particle => {
                    this.ctx.fillStyle = particle.color;
                    this.ctx.beginPath();
                    this.ctx.arc(particle.x, particle.y, particle.size, 0, Math.PI * 2);
                    this.ctx.fill();
                    
                    // 更新粒子位置
                    particle.x += particle.speedX;
                    particle.y += particle.speedY;
                    
                    // 粒子边界检测
                    if (particle.x < 0 || particle.x > this.canvas.width) {
                        particle.speedX *= -1;
                    }
                    if (particle.y < 0 || particle.y > this.canvas.height) {
                        particle.speedY *= -1;
                    }
                });
                
                // 绘制粒子连线
                this.drawLines();
            }
            
            // 绘制粒子之间的连线
            drawLines() {
                this.particles.forEach((particle, index) => {
                    for (let i = index; i < this.particles.length; i++) {
                        const dx = particle.x - this.particles[i].x;
                        const dy = particle.y - this.particles[i].y;
                        const distance = Math.sqrt(dx * dx + dy * dy);
                        
                        if (distance < 100) {
                            this.ctx.beginPath();
                            this.ctx.strokeStyle = `rgba(52, 152, 219, ${0.2 - distance/500})`;
                            this.ctx.lineWidth = 0.5;
                            this.ctx.moveTo(particle.x, particle.y);
                            this.ctx.lineTo(this.particles[i].x, this.particles[i].y);
                            this.ctx.stroke();
                        }
                    }
                });
            }
            
            // 动画循环
            animate() {
                this.drawParticles();
                requestAnimationFrame(() => this.animate());
            }
        }
        
        // 初始化粒子效果
        window.addEventListener('load', () => {
            new ParticleEffect();
        });
        
        // 表单提交处理
        document.getElementById('contactForm').addEventListener('submit', function(e) {
            e.preventDefault();
            
            // 获取表单数据
            const name = document.getElementById('name').value;
            const email = document.getElementById('email').value;
            const messageText = document.getElementById('messageText').value;
            
            // 简单验证
            if (name && email && messageText) {
                // 显示成功消息
                const messageDiv = document.getElementById('message');
                messageDiv.textContent = `感谢您的留言，${name}！我会尽快回复您。`;
                messageDiv.className = 'success';
                
                // 重置表单
                this.reset();
                
                // 3秒后隐藏消息
                setTimeout(() => {
                    messageDiv.className = '';
                }, 3000);
            }
        });
        
        // 平滑滚动
        document.querySelectorAll('nav a').forEach(anchor => {
            anchor.addEventListener('click', function(e) {
                e.preventDefault();
                const targetId = this.getAttribute('href');
                document.querySelector(targetId).scrollIntoView({
                    behavior: 'smooth'
                });
            });
        });
