document.addEventListener('DOMContentLoaded', function() {


    // Animação do Header ao rolar
    let header = document.querySelector('.header');
    window.addEventListener('scroll', function() {
        if (window.scrollY > 100) {
            header.classList.add('sticky');
        } else {
            header.classList.remove('sticky');
        }
    });

    // Toggle para o menu de navegação responsivo (mantido comentado)
    // let menuIcon = document.querySelector('.menu-icon');
    // let navbar = document.querySelector('.navbar');
    // menuIcon.onclick = () => {
    //     menuIcon.classList.toggle('ri-close-line');
    //     navbar.classList.toggle('active');
    // };

    // Animação de elementos ao rolar (Intersection Observer API)
    const sections = document.querySelectorAll('section');
    const navLinks = document.querySelectorAll('.navbar a');

    const observerOptions = {
        root: null, // viewport
        threshold: 0.3 // 30% da seção visível para ativar
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('show-animate');

                let currentId = entry.target.id;
                navLinks.forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href').includes(currentId)) {
                        link.classList.add('active');
                    }
                });
            } else {
                // entry.target.classList.remove('show-animate');
            }
        });
    }, observerOptions);

    sections.forEach(sec => {
        observer.observe(sec);
        if (sec.id === 'home' && window.scrollY < 100) {
            sec.classList.add('show-animate');
        }
    });

    // Rolagem suave para os links de navegação
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            document.querySelector(targetId).scrollIntoView({
                behavior: 'smooth'
            });
        });
    });

    // Animação de texto na seção Home (mantido comentado)
    // let words = ['Desenvolvedor Front-end', 'Designer UI/UX', 'Entusiasta de Web'];
    // let i = 0;
    // let wordIndex = 0;
    // // ... restante da função type()
    // type();

    // --- Fim do seu código JavaScript existente ---


    // --- Início: Código para o Formulário de Contato ---

    // Seleciona o formulário de contato (agora que ele não tem ID, selecionamos pela tag dentro da seção)
    const contactForm = document.querySelector('.contact form');

    if (contactForm) {
        contactForm.addEventListener('submit', function(event) {
            // Não usamos event.preventDefault() aqui porque queremos que o Formspree redirecione.
            // Apenas limpamos os campos imediatamente antes do redirecionamento.

            // Limpa todos os campos de input de texto, email e textarea no formulário
            contactForm.querySelectorAll('input[type="text"], input[type="email"], textarea').forEach(function(field) {
                field.value = ''; // Define o valor do campo como uma string vazia
            });
        });
    }

    // Código para Feedback de Status do Formulário (após redirecionamento do Formspree)
    const urlParams = new URLSearchParams(window.location.search);
    const status = urlParams.get('status');
    const contactSection = document.querySelector('.contact'); // A seção onde o formulário está

    if (status && contactSection) {
        let messageDiv = document.createElement('div');
        messageDiv.classList.add('form-message'); // Adiciona uma classe para estilização
        messageDiv.style.padding = '15px';
        messageDiv.style.marginTop = '20px';
        messageDiv.style.marginBottom = '20px'; // Adicionado para espaçamento
        messageDiv.style.borderRadius = '8px';
        messageDiv.style.fontWeight = 'bold';
        messageDiv.style.textAlign = 'center';
        messageDiv.style.position = 'relative';
        messageDiv.style.zIndex = '10';

        if (status === 'sucesso') {
            messageDiv.style.backgroundColor = '#4CAF50'; // Verde
            messageDiv.style.color = 'white';
            messageDiv.textContent = 'Mensagem enviada com sucesso! Em breve entrarei em contato.';
        } else if (status === 'erro_envio') {
            messageDiv.style.backgroundColor = '#f44336'; // Vermelho
            messageDiv.style.color = 'white';
            messageDiv.textContent = 'Ocorreu um erro ao enviar sua mensagem. Por favor, tente novamente.';
        } else if (status === 'erro_dados') {
            messageDiv.style.backgroundColor = '#ff9800'; // Laranja
            messageDiv.style.color = 'white';
            messageDiv.textContent = 'Por favor, preencha todos os campos obrigatórios corretamente.';
        }

        // Insere a mensagem logo abaixo do título da seção de contato
        contactSection.insertBefore(messageDiv, contactSection.querySelector('form'));

        // Rola a página para a seção de contato para exibir a mensagem
        contactSection.scrollIntoView({ behavior: 'smooth', block: 'center' });

        // Opcional: Remova o parâmetro da URL após exibir a mensagem para não reaparecer no refresh
        setTimeout(() => {
            const newUrl = window.location.origin + window.location.pathname + (window.location.hash || '');
            window.history.replaceState({}, document.title, newUrl);
        }, 500); // Pequeno atraso para a mensagem ser visível antes da URL mudar
    }

    // --- Fim: Código para o Formulário de Contato ---

}); // Fim do document.addEventListener('DOMContentLoaded')