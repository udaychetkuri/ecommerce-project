document.addEventListener("DOMContentLoaded",()=>{
    let productDetails=document.getElementById("productDetails")
    let allproducts=JSON.parse(localStorage.getItem("allproducts"))
    let productid=localStorage.getItem("productid")

    // console.log(productDetails,productid,allproducts);

    if(allproducts && productid){
        let selectedProduct=allproducts.find((v)=>{
            return v.id==productid;
        });
        console.log(selectedProduct);
        
        if(selectedProduct){
            productDetails.innerHTML=`

           <main>
           <div id="box">
          
            <img src="${selectedProduct.thumbnail}"/>
          

            <div id="side1">

             <h1>${selectedProduct.title}</h1>
             <p><b>Brand:</b>${selectedProduct.brand}</p>
             <p><b>Category:</b>${selectedProduct.category}</p>
             <p><b>Description:</b>${selectedProduct.description}</p>
             <p><b>Price:&#8377 </b>${Math.round(selectedProduct.price*90)}</p>

             <div id="side2">
             <button id="btn">Add to cart</button>
             <button id="btn1">Back to Home</button>
             </div>
         
            </div>
            

           </div>
        
             
              <h2 class="CusRev">Customer Reviews</h2>
               ${selectedProduct.reviews.map((review) => ` 
                   <div class="review">
                       <h4>${review.reviewerName}</h4>
                       <p>⭐ ${review.rating}/5</p>
                       <p>${review.comment}</p>
                   </div>
               `).join("")}


          </main>
            `;                 
          
            

            document.getElementById("btn1").addEventListener("click",()=>{
                window.location.href="../home/index.html"
            });
            document.getElementById("btn").addEventListener("click",()=>{
                adddingToCart(selectedProduct);
            });


        }else{
            productDetails.innerHTML=`<p>product not available!!...</p>`
        }
    }
    else{
        productDetails.innerHTML="<p>Product not found!!</p>"
    }
    
});


function adddingToCart(product){
    console.log(product);
    let cart = JSON.parse(localStorage.getItem("cart")) || []
    cart.push(product)
    localStorage.setItem("cart", JSON.stringify(cart))
    alert("Product Added to Cart successfully")
    
}