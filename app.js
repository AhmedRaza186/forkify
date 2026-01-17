let input = document.querySelector('#searchInput')
let searchBtn = document.querySelector('#searchBtn')
input.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') searchBtn.click()
})


searchBtn.addEventListener('click', showRecipes)

async function showRecipes() {
    let userInput = input.value
    if (!userInput) return
    console.log(userInput)
    let api = await fetch(`https://forkify-api.herokuapp.com/api/v2/recipes?search=${userInput}`)
    api = await api.json()
    let { recipes } = api.data
    console.log(recipes)
    let recipesSide = document.querySelector('.recipesSide')
    recipesSide.innerHTML = ""
    recipes.map((recipe) => {
        recipesSide.innerHTML += `<div class="recipe" onclick="recipeDetailsShow('${recipe.id}')">
                <div class="recipeImg">
                    <img src="${recipe.image_url}" alt="">
                </div>
                <div class="recipeTxt">
                   <h2>${recipe.title.slice(0, 21) + '...'}</h2>
                    <p>${recipe.publisher}</p>
                </div>
            </div>`

    })
}

async function recipeDetailsShow(id) {
    if(window.innerWidth <= 600){
  document.querySelector('.recipesSide').classList.add('hidden')
  document.querySelector('.recipesDetails').classList.add('active')
}
    const res = await fetch(`https://forkify-api.herokuapp.com/api/v2/recipes/${id}`)
    const api = await res.json()
    const recipe = api.data.recipe
let ingredients = recipe.ingredients.map(item => {
    return `<p>✓ ${item.quantity || ""} ${item.unit || ""} ${item.description}</p>`
}).join("");

    document.querySelector('.recipesDetails').innerHTML = `
    <div class="recipeHero">
    <button class="backBtn" onclick="back()">← Back</button>
    <img src="${recipe.image_url}">
    <span class="recipeTitle">${recipe.title}</span>
    </div>
    
    <div class="recipeMeta">
    <div class="metaItem">
    <i class="fa-regular fa-clock"></i>
    <span>${recipe.cooking_time} MINUTES</span>
    </div>
    
    <div class="metaItem">
    <i class="fa-solid fa-user-group"></i>
    <span>${recipe.servings} SERVINGS</span>
    </div>
    </div>
    
    <section class="ingredients">
    <h3>RECIPE INGREDIENTS</h3>
    <div class="ingredientsGrid">
   ${ingredients}
    </div>
    </section>
    <!-- HOW TO COOK --> <section class="howToCook"> <h3>HOW TO COOK IT</h3> <p> This recipe was carefully designed and tested by <a href="https://www.101cookbooks.com" target="_blank"><b>101 Cookbooks</b></a>. Please check out directions at their website. </p>
    </section>
    `

}
function back(){
  document.querySelector('.recipesSide').classList.remove('hidden')
  document.querySelector('.recipesDetails').classList.remove('active')
  console.log('chala')
  document.querySelector('.recipesSide').scrollTop = 0
}