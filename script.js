
document.addEventListener('DOMContentLoaded', () => {
    const searchInput = document.querySelector('#recipes input[type="text"]');
    const searchButton = document.querySelector('#recipes button');
    const recipeCards = Array.from(document.querySelectorAll('.recipe-card'))
    searchButton.addEventListener('click', () => {
        const query = searchInput.value.toLowerCase();
        recipeCards.forEach(card => {
            const title = card.querySelector('h3').textContent.toLowerCase();
            if(title.includes(query)) {
                card.style.display = 'block';
            } else {
                card.style.display = 'none';
            }
        });
    });
    searchInput.addEventListener('keypress', (e) => {
        if(e.key === 'Enter') searchButton.click();
    });
    recipeCards.forEach(card => {
        const btn = card.querySelector('button');
        btn.addEventListener('click', () => {
            const details = `
                <h2>${card.querySelector('h3').textContent}</h2>
                <h3>Ingredients:</h3>
                ${card.querySelector('ul').outerHTML}
            `;
            const recipeDetails = document.getElementById('recipe-details');
            if(!recipeDetails) {
                const section = document.createElement('section');
                section.id = 'recipe-details';
                section.innerHTML = details;
                card.parentElement.insertBefore(section, card.parentElement.nextSibling);
            } else {
                recipeDetails.innerHTML = details;
            }
            recipeDetails.scrollIntoView({behavior: 'smooth'});
        });
    });
    const feedbackForm = document.querySelector('#feedback form');
    feedbackForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const name = feedbackForm.querySelector('input[type="text"]').value;
        const rating = feedbackForm.querySelector('input[type="number"]').value;
        const feedbackText = feedbackForm.querySelector('textarea').value;

        if(name && rating && feedbackText) {
            alert(`Thank you, ${name}, for your feedback!`);
            feedbackForm.reset();
        } else {
            alert('Please fill all feedback fields.');
        }
    });
    const addRecipeForm = document.querySelector('#add-recipe form');
    addRecipeForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const title = addRecipeForm.querySelector('input[type="text"]').value;
        const ingredientsText = addRecipeForm.querySelector('input[type="text"]').value;
        const instructions = addRecipeForm.querySelector('textarea').value;

        if(title && ingredientsText && instructions) {
            const newCard = document.createElement('div');
            newCard.className = 'recipe-card';
            const ingredientsList = ingredientsText.split(',').map(ing => `<li>${ing.trim()}</li>`).join('');
            newCard.innerHTML = `
                <h3>${title}</h3>
                <p>${instructions}</p>
                <h4>Ingredients:</h4>
                <ul>${ingredientsList}</ul>
                <button>View Recipe</button>
            `;
            document.getElementById('recipes').appendChild(newCard);
            newCard.querySelector('button').addEventListener('click', () => {
                const details = `
                    <h2>${newCard.querySelector('h3').textContent}</h2>
                    <h3>Ingredients:</h3>
                    ${newCard.querySelector('ul').outerHTML}
                `;
                let recipeDetails = document.getElementById('recipe-details');
                if(!recipeDetails) {
                    recipeDetails = document.createElement('section');
                    recipeDetails.id = 'recipe-details';
                    newCard.parentElement.insertBefore(recipeDetails, newCard.parentElement.nextSibling);
                }
                recipeDetails.innerHTML = details;
                recipeDetails.scrollIntoView({behavior: 'smooth'});
            });

            alert('Recipe added successfully!');
            addRecipeForm.reset();
        } else {
            alert('Please fill all recipe fields.');
        }
    });

});
