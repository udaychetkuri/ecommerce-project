let product = [];

function fetchingData() {

    fetch("https://dummyjson.com/products")
    .then((res)=>{
        return res.json();

    })
    .then((v)=>{
        console.log(v.products);
        product =v.products;
        localStorage.setItem("allproducts",JSON.stringify(product))
        displayProducts(product);
                                    
    });
}

fetchingData();

function displayProducts(prod){
    console.log(prod);

    let output=""
    prod.map((v)=>{
        output +=`
         <main>

            <img src="${v.thumbnail}"/>
            <h2>${v.id}</h2>
            <h2 id="title">${v.title}</h2>
            
            <div id="side">
             <h2 class="rating">Rating:${v.rating}</h2>
             <h2>$${Math.round(v.price*90)}</h2>
            </div>
    
            <div id="side1">
             <h2 class="stock">Stock:${v.stock}</h2>
    
             <button onclick="viewDetails(${v.id})">Details</button>
               
            </div>

        </main>
        `;
        

    });

    document.getElementById("productContainer").innerHTML=output
    
}

document.getElementById("searchProduct").addEventListener("input",(e)=>{
    let searchTerm=e.target.value.toLowerCase()
    let filteredProduct=product.filter((val)=>{
        return val.title.toLowerCase().includes(searchTerm) 
                                                    
                                                        //   || val.category.toLowerCase().includes(searchTerm)
    })

    displayProducts(filteredProduct)
})


function viewDetails(id){
    localStorage.setItem("productid",id);
    window.location.href="../productDetails/details.html";

    
}







