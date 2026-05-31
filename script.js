const categoryList = document.querySelectorAll("#filter-list li");

const allCards = document.querySelectorAll("#card-gallery-wrapper li");


function onFilterClick(event) { 
    const categoryNumber = event.target.getAttribute("data-group");
    
    allCards.forEach( (list) => {
        if (categoryNumber == 0) {
            
            list.classList.remove("hidden");
        }
        
        else { 
            
            if (list.getAttribute("data-group") != categoryNumber)
            { 
                
            list.classList.add("hidden");
            
            }
            
            else { 
               list.classList.remove("hidden");
                
            }
        
        }
        
    });

} //on filterclick closing

 categoryList.forEach((list) =>{
     
     list.addEventListener("click", onFilterClick);
 })











