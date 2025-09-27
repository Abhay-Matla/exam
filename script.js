
document.addEventListener('DOMContentLoaded', () => {

    

    const sliderWrapper = document.querySelector('.slider-wrapper');
    const cards = document.querySelectorAll('.profile-card');
    const prevButton = document.querySelector('.prev-btn');
    const nextButton = document.querySelector('.next-btn');


    

    let currentIndex = 0; 
    const totalCards = cards.length;



    function updateSlider() {
        
        const cardWidth = cards[0].offsetWidth; 
        const margin = 20;
        const offset = -currentIndex * (cardWidth + margin);

        
        sliderWrapper.style.transform = `translateX(${offset}px)`;

        
        updateButtons();
    }



    function updateButtons() {
        
        if (currentIndex === 0) {
            prevButton.disabled = true; 
        } else {
            prevButton.disabled = false;
        }

        
        if (currentIndex === totalCards - 1) {
            nextButton.disabled = true;
        } else {
            nextButton.disabled = false;
        }
    }


    
    
    nextButton.addEventListener('click', () => {
        
        if (currentIndex < totalCards - 1) {
            currentIndex++;
            updateSlider(); 
        }
    });

    
    prevButton.addEventListener('click', () => {
        
        if (currentIndex > 0) {
            currentIndex--; 
            updateSlider(); 
        }
    });


   
    updateButtons();

});