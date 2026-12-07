document.addEventListener("DOMContentLoaded",()=>{
    displayCart();
});

function displayCart(){
    let cartContent=document.getElementById("cartContent");
    let totalPrice=document.getElementById("totalPrice");
    let cart =JSON.parse(localStorage.getItem("cart")) || [];
    // console.log(cartContent,totalPrice,cart);

    let totalBill=0;
    if(cart.length==0)
    {
        cartContent.innerHTML=`your Cart is Empty..Start shoping....`;
        totalPrice.innerHTML=``;
    }else{
        cart.map((v,i)=>{
            totalBill += v.price*90;
            console.log(v);

            let newElement=document.createElement("div")
            newElement.innerHTML=`
           
            
          <div id="mainCart">

            <div id="img1"> <img src="${v.thumbnail}"/> </div>

            <div id="middle">
               <h2>${v.title}</h2>
              <p><b>Availability:</b>${v.availabilityStatus}</p>
              <p><b>Category:</b>${v.category}</p>
              <p><b>Return Policy:</b>${v.returnPolicy}</p>
              <p><b>shipping Information:</b>${v.shippingInformation}</p>
              <p><b>Stock:</b>${v.stock}</p>
              <p><b>Warranty information:</b>${v.warrantyInformation}</p>
              <p><b>Price:&#8377</b>${Math.round(v.price*90)}</p>


            </div>

            <div id="remove"> <button onclick="removeFromcart(${i})" id="remove1">Remove</button> </div>
            
          </div>
            `;

            cartContent.append(newElement);
            totalPrice.innerHTML=`<h1 class="totalAmount">Total Amount: ${Math.round(totalBill)}</h1>`

            
        })
    }
    
}

function removeFromcart(index){
    let cart = JSON.parse(localStorage.getItem("cart"));
    cart.splice(index,1)
    localStorage.setItem("cart",JSON.stringify(cart))
    window.location.reload();
}