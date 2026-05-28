// ==========================================================================
// SINERGY ENGENHARIA ELÉTRICA - LÓGICA E INTERATIVIDADE JS
// ==========================================================================

document.addEventListener('DOMContentLoaded', () => {

    // 1. Cabeçalho Dinâmico no Scroll
    const navbar = document.querySelector('.navbar');
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > 40) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });


    // 2. Navegação Inteligente Ativa (ScrollSpy)
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-link');

    window.addEventListener('scroll', () => {
        let currentSectionId = '';
        const scrollPosition = window.scrollY + 120; // Offset de compensação da navbar
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.offsetHeight;
            
            if (scrollPosition >= sectionTop && scrollPosition < (sectionTop + sectionHeight)) {
                currentSectionId = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href').slice(1) === currentSectionId) {
                link.classList.add('active');
            }
        });
    });


    // 3. Controle das Abas Interativas (Services Tab System)
    const tabButtons = document.querySelectorAll('.tab-btn');
    const tabPanes = document.querySelectorAll('.tab-pane');

    tabButtons.forEach(button => {
        button.addEventListener('click', () => {
            const targetTabId = button.getAttribute('data-tab');

            // Remove classes ativas de todos os botões e painéis
            tabButtons.forEach(btn => btn.classList.remove('active'));
            tabPanes.forEach(pane => pane.classList.remove('active'));

            // Adiciona classe ativa no botão clicado e no painel correspondente
            button.classList.add('active');
            const targetPane = document.getElementById(`tab-${targetTabId}`);
            if (targetPane) {
                targetPane.classList.add('active');
            }
        });
    });


    // 4. Animação de Contagem Crescente (Counter Up) ao scrollar
    const counterElements = document.querySelectorAll('.metric-num');
    let countersAnimated = false;

    const animateCounters = () => {
        counterElements.forEach(counter => {
            const target = +counter.getAttribute('data-target');
            const speed = 100; // Quanto maior, mais lento
            const increment = Math.ceil(target / speed);
            
            const updateCount = () => {
                const current = +counter.innerText;
                
                if (current < target) {
                    counter.innerText = Math.min(current + increment, target);
                    setTimeout(updateCount, 15);
                } else {
                    counter.innerText = target;
                }
            };
            
            updateCount();
        });
    };

    // Sensor de rolagem usando Intersection Observer para iniciar a animação
    const metricsSection = document.getElementById('diferenciais');
    if (metricsSection) {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting && !countersAnimated) {
                    animateCounters();
                    countersAnimated = true; // Impede repetição indesejada
                }
            });
        }, { threshold: 0.25 }); // Ativa quando 25% da seção estiver na tela

        observer.observe(metricsSection);
    }


    // 5. Integração Direta com WhatsApp da Sinergy
    const contactForm = document.getElementById('sinergyForm');
    const feedbackMsg = document.getElementById('formSuccessMessage');

    if (contactForm && feedbackMsg) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();

            const name = document.getElementById('name').value.trim();
            const email = document.getElementById('email').value.trim();
            const service = document.getElementById('service-type').value;
            const message = document.getElementById('message').value.trim() || 'Não especificado';

            // Mapeamento técnico dos serviços para o WhatsApp
            const serviceNames = {
                'instalacoes': 'Projeto/Laudo de Instalações Elétricas',
                'spda': 'Projeto/Laudo de SPDA',
                'luminotecnico': 'Projeto Luminotécnico',
                'cabeamento': 'Cabeamento Estruturado',
                'solar-projeto': 'Projeto ou Assessoria Solar',
                'solar-comissionamento': 'Comissionamento Solar',
                'tarifaria': 'Análise Tarifária / Gestão Energética',
                'eficiencia': 'Consultoria de Eficiência'
            };
            const serviceName = serviceNames[service] || 'Engenharia Elétrica Geral';

            // Inicia feedback animado profissional
            feedbackMsg.classList.remove('hidden', 'success');
            feedbackMsg.innerHTML = `<i class="fas fa-circle-notch fa-spin"></i> Formatando sua mensagem e abrindo o WhatsApp...`;
            feedbackMsg.classList.add('success');
            feedbackMsg.style.display = 'block';

            // Formatação estilizada do texto para o WhatsApp (com suporte a quebras de linha e negrito)
            const textMessage = `⚡ *NOVA SOLICITAÇÃO - SINERGY* ⚡\n\n` +
                                `Olá, equipe Sinergy! Gostaria de solicitar um orçamento e suporte técnico para o seguinte projeto:\n\n` +
                                `👤 *Nome:* ${name}\n` +
                                `📧 *E-mail:* ${email}\n` +
                                `🛠️ *Serviço:* ${serviceName}\n\n` +
                                `💬 *Detalhes/Necessidades:* \n"${message}"\n\n` +
                                `_Enviado através da Landing Page._`;

            // Número oficial da Sinergy: 55 (Brasil) + 84 (DDD) + 997069312
            const targetPhone = '5584997069312';
            const whatsappUrl = `https://api.whatsapp.com/send?phone=${targetPhone}&text=${encodeURIComponent(textMessage)}`;

            setTimeout(() => {
                // Redireciona o usuário para o WhatsApp oficial em uma nova aba
                window.open(whatsappUrl, '_blank');

                // Atualiza o card de feedback informando o sucesso
                feedbackMsg.innerHTML = `<i class="fas fa-check-circle"></i> Redirecionado com sucesso! Se a conversa não abriu automaticamente, clique <a href="${whatsappUrl}" target="_blank" style="color: #F29727; font-weight: bold; text-decoration: underline;">aqui</a>.`;
                
                // Limpa o formulário
                contactForm.reset();
            }, 1200);
        });
    }


    // 6. Formulário de Conversão Expresso (Hero Lead Form)
    const heroForm = document.getElementById('heroLeadForm');
    const heroFeedback = document.getElementById('heroFormFeedback');

    if (heroForm && heroFeedback) {
        heroForm.addEventListener('submit', (e) => {
            e.preventDefault();

            const name = document.getElementById('hero-name').value.trim();
            const email = document.getElementById('hero-email').value.trim();
            const phone = document.getElementById('hero-phone').value.trim();

            // Inicia feedback animado
            heroFeedback.classList.remove('hidden', 'success');
            heroFeedback.innerHTML = `<i class="fas fa-circle-notch fa-spin"></i> Preparando seu contato expresso...`;
            heroFeedback.classList.add('success');
            heroFeedback.style.display = 'block';

            // Mensagem formatada
            const textMessage = `⚡ *ORÇAMENTO EXPRESSO - SINERGY* ⚡\n\n` +
                                `Olá, equipe Sinergy! Desejo iniciar uma análise energética gratuita para a minha empresa:\n\n` +
                                `👤 *Nome:* ${name}\n` +
                                `📧 *E-mail:* ${email}\n` +
                                `📞 *WhatsApp:* ${phone}\n\n` +
                                `_Enviado através do formulário de conversão rápida (Hero acima da dobra)._`;

            const targetPhone = '5584997069312';
            const whatsappUrl = `https://api.whatsapp.com/send?phone=${targetPhone}&text=${encodeURIComponent(textMessage)}`;

            setTimeout(() => {
                window.open(whatsappUrl, '_blank');
                heroFeedback.innerHTML = `<i class="fas fa-check-circle"></i> Aberto no WhatsApp! <a href="${whatsappUrl}" target="_blank" style="color: #F29727; font-weight: bold; text-decoration: underline;">Clique aqui</a> caso não tenha aberto.`;
                heroForm.reset();
            }, 1000);
        });
    }

    // 7. Funil de Conversão nos Serviços (CRO)
    // Clicar em qualquer card de serviço rola automaticamente até o formulário final,
    // pré-seleciona a categoria de interesse correta e foca no campo de mensagem!
    const serviceItems = document.querySelectorAll('.service-item');
    const selectDropdown = document.getElementById('service-type');
    const contactTextarea = document.getElementById('message');

    serviceItems.forEach(item => {
        item.style.cursor = 'pointer';
        item.addEventListener('click', () => {
            const serviceTitle = item.querySelector('h3').innerText.trim();
            
            // Rola suavemente até a seção de contato
            const contactSection = document.getElementById('contato');
            if (contactSection) {
                contactSection.scrollIntoView({ behavior: 'smooth' });
            }

            // Mapeia por similaridade de texto para achar a opção correta no select
            if (selectDropdown) {
                let matchedValue = '';
                const options = selectDropdown.options;
                
                for (let i = 0; i < options.length; i++) {
                    const optionText = options[i].text.toLowerCase();
                    const titleText = serviceTitle.toLowerCase();
                    
                    if (titleText.includes(optionText) || optionText.includes(titleText) || 
                        (titleText.includes('spda') && optionText.includes('spda')) ||
                        (titleText.includes('solar') && optionText.includes('solar')) ||
                        (titleText.includes('cabeamento') && optionText.includes('cabeamento'))) {
                        matchedValue = options[i].value;
                        break;
                    }
                }

                if (matchedValue) {
                    selectDropdown.value = matchedValue;
                }
            }

            // Preenche a mensagem com texto persuasivo focado e dá foco no campo
            if (contactTextarea) {
                contactTextarea.value = `Olá! Cliquei no serviço "${serviceTitle}" em seu portfólio e gostaria de solicitar um diagnóstico técnico / orçamento sem compromisso.`;
                
                // Espera terminar a animação de scroll antes de focar
                setTimeout(() => {
                    contactTextarea.focus();
                }, 800);
            }
        });
    });

    // 8. Menu Hambúrguer Móvel (Responsividade do Header)
    const menuToggle = document.querySelector('.menu-toggle');
    const navMenu = document.querySelector('.nav-menu');

    if (menuToggle && navMenu) {
        menuToggle.addEventListener('click', () => {
            navMenu.classList.toggle('mobile-active');
            
            if (navMenu.classList.contains('mobile-active')) {
                navMenu.style.display = 'flex';
                navMenu.style.flexDirection = 'column';
                navMenu.style.position = 'absolute';
                navMenu.style.top = 'var(--navbar-height)';
                navMenu.style.left = '0';
                navMenu.style.width = '100%';
                navMenu.style.backgroundColor = 'rgba(30, 33, 37, 0.98)';
                navMenu.style.padding = '2rem';
                navMenu.style.borderBottom = '1px solid var(--border-color)';
                navMenu.style.gap = '1.5rem';
                navMenu.style.alignItems = 'center';
                menuToggle.innerHTML = `<i class="fas fa-times"></i>`;
            } else {
                navMenu.removeAttribute('style');
                menuToggle.innerHTML = `<i class="fas fa-bars"></i>`;
            }
        });

        const links = document.querySelectorAll('.nav-link');
        links.forEach(link => {
            link.addEventListener('click', () => {
                if (navMenu.classList.contains('mobile-active')) {
                    navMenu.classList.remove('mobile-active');
                    navMenu.removeAttribute('style');
                    menuToggle.innerHTML = `<i class="fas fa-bars"></i>`;
                }
            });
        });
    }
});
