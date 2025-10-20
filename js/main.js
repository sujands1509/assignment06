
const loadCategory = () => {
  fetch("https://openapi.programming-hero.com/api/categories")
    .then(res => res.json())
    .then(data => displayCategory(data.categories));
};

// Load category-wise plants
const loadCategoryWise = (id) => {

 const url = id 
      ? `https://openapi.programming-hero.com/api/category/${id}` 
      : `https://openapi.programming-hero.com/api/category/random` ;

// in active all category button first
     const catBtns= document.querySelectorAll(".btn-category") ;
     catBtns.forEach(btn=>btn.classList.remove("active"));


    //  now olny the clicked one active

 const currentBtn= document.getElementById(`cat-click-${id}`)
 currentBtn.classList.add("active");

  fetch(url)
    .then(res => res.json())
    .then(data => displayPlant(data.plants));
};

let cart = [];
let total = 0;

const displayCategory = (categories) => {
  const categoryContainer = document.getElementById("category-Container");
  categoryContainer.innerHTML = "";

  categories.forEach(category => {
    const categoryElement = document.createElement("div");
    categoryElement.innerHTML = `
      <ul class="m-4">
        <li  id="cat-click-${category.id}"  onclick="loadCategoryWise('${category.id}')" 
            class="w-full px-8 py-2 font-regular m-2 text-xl rounded-lg border hover:bg-[#15803d] cursor-pointer text-center btn-category">
            ${category.category_name}
        </li>
      </ul>
    `;
    categoryContainer.appendChild(categoryElement);
  });
};


const plantLoad = () => {
  fetch("https://openapi.programming-hero.com/api/plants")
    .then(res => res.json())
    .then(data => displayPlant(data.plants));
};


const loadPlantDetails=(id)=>{
 const url=`https://openapi.programming-hero.com/api/plant/${id}`
 
 fetch(url)
 .then(res=>res.json())
 .then(data=>displayPlantDetails(data.plants))
}

const displayPlant = (plants) => {
  const cardContainer = document.getElementById("card-container");
  const spinner = document.getElementById("loading-spinner");

  // Show spinner
  cardContainer.classList.add("hidden");
  spinner.classList.remove("hidden");

  // Simulate async (useful if displayPlant is called right after fetching)
  setTimeout(() => {
    cardContainer.innerHTML = "";

    plants.forEach((plant) => {
      const plantElement = document.createElement("div");
      plantElement.innerHTML = `
        <div 
             class="card p-4 bg-white rounded-lg w-full sm:max-w-[250px] lg:max-w-[300px] space-y-4 shadow">
          <div class="image mx-auto">
            <img    onclick="loadPlantDetails(${plant.id})" src="${plant.image}" alt="${plant.name}" 
                 class="rounded-2xl bg-[#ededed] object-cover w-full plant-img " 
                 style="width: 300px; height:250px;">
          </div>
          <div>
            <h5 class="font-medium text-xl plant-title ">${plant.name}</h5>
            <p class="text-xs line-clamp-3">${plant.description}</p>
          </div>
          <div class="category-price flex justify-between">
            <h4 class="font-medium">${plant.category}</h4>
            <h4 class="text-xl font-semibold ">
              <i class="fa-solid fa-bangladeshi-taka-sign"></i> <span class="plant-price"> ${plant.price}</span>
            </h4>
          </div>
          <button onclick="btnAddCart(this)" class="btn btn-wide bg-[#15803d] rounded-3xl text-white font-medium">
            Add to cart
          </button>
        </div>
      `;
      cardContainer.appendChild(plantElement);
    });

    // Hide spinner after render
    spinner.classList.add("hidden");
    cardContainer.classList.remove("hidden");
  }, 100); 
};


 const displayPlantDetails=(plant)=>{
   const plantDetailsContainer= document.getElementById("plant-dtails")
   plantDetailsContainer.innerHTML=`
     <div class="img">
        <img src="${plant.image}" alt="">
      </div>
       <h5 class="font-medium text-xl">${plant.name}</h5>
          <p class="text-xs">${plant.description}</p>
          <p class="text-xl">Price: ${plant.price} tk</p>
   
   `;
  document.getElementById(my_modal_3.showModal())
 }
// Initialize
loadCategory();
plantLoad();


const btnAddCart=(btn)=>{
  const clickdCart= btn.parentNode.parentNode

  const itemTitle = clickdCart.querySelector(".plant-title").innerText;
  const itemImg = clickdCart.querySelector(".plant-img").src;

  const itemPrice = clickdCart.querySelector(".plant-price").innerText;
  const itemPriceNum = Number(itemPrice);
  

   const selectedItem = {
    itemTitle:itemTitle,
    itemImg:itemImg,
    itemPrice:itemPriceNum,
   }

    cart.push(selectedItem);
    total=total+itemPriceNum;
    displayCart(cart);
    displayTotal(total);

}

const displayTotal =(val)=>{
  document.getElementById("cart-total").innerHTML=val;
}

displayCart=(carts)=>{

  const cartContainer = document.getElementById("cart-container");
  cartContainer.innerHTML= "";

  for( let item of cart){
    const newItem= document.createElement("div");
    newItem.innerHTML=`
    
     <div class="p-1 bg-white flex gap-3 shadow rounded-xl relative">
          <div class="img">
            <img src="${item.itemImg}" alt="" class="w-[50px] rounded-xl h-[50px] object-cover">
          </div>
          <div class="flex-1">
            <h1 class="text-xs font-bold fruit-Title">

              ${item.itemTitle} 
            </h1>
            <div class="">
              <h2 class="text-green-600 font-semibold">
                <span class="price"> ${item.itemPrice} </span> BDT
              </h2>
            </div>
          </div>
          <div onclick="removeCart(this)" class="w-6 h-6 flex justify-center items-center bg-red-600 rounded-full absolute -top-1 -right-1 text-white cursor-pointer">


          <i class="fa-solid fa-xmark"></i>

          </div>

         </div>
    
    `;
    cartContainer.append(newItem);
  }

}

const removeCart= (btn)=>{
    const item=btn.parentNode;
    const fruitTitle = item.querySelector(".fruit-Title").innerText;
    const itemPrice = Number(item.querySelector(".price").innerText);
    cart= cart.filter((item)=>item.itemTitle != fruitTitle);
    total=total-itemPrice;
    displayCart(cart);
    displayTotal(total);


}