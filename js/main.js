const loadCategory=()=>{
  fetch("https://openapi.programming-hero.com/api/categories")
  .then(res=>res.json())
  .then(data=>displayCategory(data.categories))
}

 const displayCategory=(categories)=>{
  const categoryContainer = document.getElementById('category-Container');
  categoryContainer.innerHTML=" ";

  for(let category of categories){
    const categoryElement= document.createElement('div')
    categoryElement.innerHTML=`
        <ul>
        <li><a href="">${category.category_name}</a></li>
       </ul>
    `
    categoryContainer.append(categoryElement);
  }
 }

loadCategory();

 const plantLoad=()=>{
  fetch("https://openapi.programming-hero.com/api/plants")
  .then(res=>res.json())
  .then(data=>console.log(data))
 }
 plantLoad();

 const displayPlant=(plants)=>{
  const plantContainer=
 }