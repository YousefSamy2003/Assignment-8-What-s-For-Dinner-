imageMale = document.getElementById("imageMale");
displayTitleElement = document.getElementById("displayTitle");
innerIngradientElement = document.getElementById("innerIngradient");
innerInstructionsElement = document.getElementById("innerInstructions");
ChefTipsElement = document.getElementById("ChefTips");
needExtendedTimeElement = document.getElementById("needExtendedTime");

var randomIndex;
function selectRendomMela() {
  var randomValue = male[Math.floor(Math.random() * male.length)];
  randomIndex = male.indexOf(randomValue);
}

firstOpen();

function firstOpen() {
  selectRendomMela();
  forimageSection();
  displayTitle();
  innerIngradient();
  innerInstructions();
  innerNutrition();
  ChefTips();
  needExtendedTime();
}

function showAlert() {
  selectRendomMela();
  forimageSection();
  displayTitle();
  innerIngradient();
  innerInstructions();
  innerNutrition();
  ChefTips();
  needExtendedTime();

}

function forimageSection() {
  var box = `    <img
                  src=${male[randomIndex].image} 
                  class="d-block w-100 h-100"
                  alt=""
                />
                <span
                  class="rate position-absolute bg-white px-3 py-2 rounded-pill"
                >
                  <span>
                    <i class="fa-solid fa-star" style="color: #ffd43b"></i>
                  </span>
                  <span class="fs-6 fw-bold">${male[randomIndex].rate}</span>
                  <span class="review px-1">(${male[randomIndex].numberOfReview} reviews)</span>
                </span>
                <div
                  class="for-info p-4 rounded-4 d-flex justify-content-between align-items-center position-absolute"
                >
                  <span class="d-flex flex-column align-items-center p-2">
                    <span
                      ><i
                        class="fa-solid fa-clock fs-4"
                        style="color: #ff6900"
                      ></i
                    ></span>
                    <span class="prep-time">Prep Time </span>
                    <span class="fw-bold text-black">${male[randomIndex].PrepTime} </span>
                  </span>
                  <span class="d-flex flex-column align-items-center p-2">
                    <span
                      ><i
                        class="fa-solid fa-fire-burner fs-4"
                        style="color: #fb2c36"
                      ></i
                    ></span>
                    <span class="prep-time">Cook Time </span>
                    <span class="fw-bold text-black">${male[randomIndex].cookTime} </span>
                  </span>
                  <span class="d-flex flex-column align-items-center p-2">
                    <span
                      ><i
                        class="fa-solid fa-users fs-4"
                        style="color: #2b7fff"
                      ></i
                    ></span>
                    <span class="prep-time">Servings </span>
                    <span class="fw-bold text-black">${male[randomIndex].Servings}</span>
                  </span>
                </div>`;
  imageMale.innerHTML = box;
}

function displayTitle() {
  var box = `   <div class="d-flex gap-3 level-countery mb-2">
                  <span class="rounded-pill px-2 py-1">${male[randomIndex].level}</span>
                  <span class="rounded-pill px-2 py-1">${male[randomIndex].country} </span>
                </div>
                <div class="d-flex justify-content-between">
                  <h1 class="name-meal">${male[randomIndex].name}</h1>
                  <div class="d-flex flex-row icon-title gap-2">
                    <button
                      class="icon d-flex justify-content-center align-items-center rounded-2"
                    >
                      <i class="fa-solid fa-bookmark"></i>
                    </button>
                    <button
                      class="icon d-flex justify-content-center align-items-center rounded-2"
                    >
                      <i class="fa-solid fa-share-nodes"></i>
                    </button>
                  </div>
                </div>
                <p class="fs-5 text-secondary">
                 ${male[randomIndex].about}
                </p>`;

  displayTitleElement.innerHTML = box;
}

function innerIngradient() {
  var box = ``;
  for (var i = 0; i < male[randomIndex].Ingredients.length; i++) {
    box += `  <li class="d-flex flex-row">
                        <span
                          class="number d-flex justify-content-center align-items-center rounded-circle text-white"
                          >${i + 1}</span
                        ><span class="px-1">${
                          male[randomIndex].Ingredients[i]
                        }</span>
                      </li>`;
  }
  innerIngradientElement.innerHTML = box;
}

function innerInstructions() {
  var box = ``;
  for (var i = 0; i < male[randomIndex].Instructions.length; i++) {
    box += `   <li class="d-flex flex-row align-items-center">
                        <span
                          class="number d-flex justify-content-center align-items-center rounded-3 text-white fs-5 fw-bold"
                          >${i + 1}</span
                        ><span class="px-2"
                          >${male[randomIndex].Instructions[i]}
                        </span>
                      </li>`;
  }
  innerInstructionsElement.innerHTML = box;
}

function innerNutrition() {
  document.getElementById("caloriesOfMale").innerHTML =
    male[randomIndex].Nutrition.Calories;
  document.getElementById("proteinOfMale").innerHTML =
    male[randomIndex].Nutrition.Protein;
  document.getElementById("carbOfMale").innerHTML =
    male[randomIndex].Nutrition.Carbohydrates;
  document.getElementById("fatOfMale").innerHTML =
    male[randomIndex].Nutrition.Fat;
  document.getElementById("fiberOfMale").innerHTML =
    male[randomIndex].Nutrition.Fiber;
  document.getElementById("sodiumOfMale").innerHTML =
    male[randomIndex].Nutrition.Sodium;
}

function ChefTips() {
  var box = ``;
  for (var i = 0; i < male[randomIndex].ChefTips.length; i++) {
    box += ` <div class="p-2">
                      <div
                        class="card-inner-nutr rounded-3 d-flex p-3"
                        style="background-color: #fffbeb"
                      >
                        <span
                          ><i
                            class="fa-solid fa-circle-check fs-5"
                            style="color: #e17100"
                          ></i
                        ></span>
                        <p class="px-3 text-secondary">
${male[randomIndex].ChefTips[i]} </p>
                      </div>
                    </div>`;
  }
  ChefTipsElement.innerHTML = box;
}

function needExtendedTime() {
  if (male[randomIndex].needExtendedTime) {
    needExtendedTimeElement.classList.remove("d-none");
    needExtendedTimeElement.classList.add("d-block");
  } else {
    needExtendedTimeElement.classList.add("d-none");
    needExtendedTimeElement.classList.remove("d-block");
  }
}
