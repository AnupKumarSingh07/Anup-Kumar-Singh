 // Scroll Reveal
    const reveals = document.querySelectorAll('.reveal');

    function revealOnScroll(){
      reveals.forEach(el => {
        const top = el.getBoundingClientRect().top;
        if(top < window.innerHeight - 120){
          el.classList.add('active');
        }
      });
    }

    window.addEventListener('scroll', revealOnScroll);
    revealOnScroll();

    // Theme Toggle
    function toggleTheme(){
      document.body.classList.toggle('light');
    }

    // Typing Animation
    const text = "Anup Kumar Singh";
    const typingEl = document.getElementById('typing');
    let index = 0;

    function typeEffect(){
      if(index < text.length){
        typingEl.textContent += text.charAt(index);
        index++;
        setTimeout(typeEffect, 120);
      }
    }

    typeEffect();