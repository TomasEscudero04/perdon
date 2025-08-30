document.addEventListener('DOMContentLoaded', () => {
    const noBtn = document.getElementById('no-btn');
    const siBtn = document.getElementById('si-btn');
    const container = document.querySelector('.container');

    // Cambia 'mouseover' por 'touchstart'
    noBtn.addEventListener('touchstart', (e) => {
        // Previene el comportamiento por defecto del navegador (como el scroll)
        e.preventDefault(); 
        
        const containerRect = container.getBoundingClientRect();
        const noBtnRect = noBtn.getBoundingClientRect();

        let newX = Math.random() * (containerRect.width - noBtnRect.width);
        let newY = Math.random() * (containerRect.height - noBtnRect.height);
        
        // Evita que el botón se mueva fuera del área visible
        if (newX + noBtnRect.width > window.innerWidth) {
            newX = window.innerWidth - noBtnRect.width;
        }
        if (newY + noBtnRect.height > window.innerHeight) {
            newY = window.innerHeight - noBtnRect.height;
        }

        noBtn.style.transform = `translate(${newX}px, ${newY}px)`;
    });

    siBtn.addEventListener('click', () => {
        alert("Gracias, te ganaste un mup enorme je y flores tmb");
    });
});