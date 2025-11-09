const searchBtn = document.getElementById("search-btn");
const searchInput = document.getElementById("search-input");
const mealContainer = document.getElementById("meal-container");
const mealDetails = document.getElementById("meal-details");

searchBtn.addEventListener("click", () => {
    const searchItem = searchInput.value.trim();
    mealDetails.innerHTML = "";
    mealContainer.innerHTML = "";

    if (searchItem == "") {
        mealContainer.innerHTML = "<p>Please enter a meal name!</p>";
        return;
    }

    fetch(`https://www.themealdb.com/api/json/v1/1/search.php?s=${searchItem}`)
        .then(res => res.json())
        .then(data => {
            if (!data.meals) {
                mealContainer.innerHTML = "<p>❌ No meals found!</p>";
                return;
            }

            data.meals.forEach(meal => {
                const mealDiv = document.createElement("div");
                mealDiv.classList.add("meal");
                mealDiv.innerHTML = `
                <img src="${meal.strMealThumb}" alt="${meal.strMeal}">
                <h3>${meal.strMeal}</h3>
                `;


                mealDiv.addEventListener("click", () => showMealDetails(meal));
                mealContainer.appendChild(mealDiv);
            });
        });
});



const showMealDetails = (meal) => {
    mealDetails.innerHTML = `
    <h2>${meal.strMeal}</h2>
    <img src="${meal.strMealThumb}" alt="${meal.strMeal}">
    <p><strong>Category:</strong> ${meal.strCategory}</p>
    <p><strong>Area:</strong> ${meal.strArea}</p>
    <p><strong>Instructions:</strong> ${meal.strInstructions.slice(0, 100)}...</p>
  `;

};
