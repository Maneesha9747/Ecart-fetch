// cart 

 

const home = ()=>{
   window.location='./E-cart.html' 
} 

fetch('https://fakestoreapi.com/carts').then((response)=>{
    //console.log(response); 

    response.json().then((pro)=>{
        console.log(pro); 

        pro.forEach((item)=>{  
            
            productlist=""

           item.products.forEach((p)=>{
             productlist += `productId : ${p.productId} , Quantity : ${p.quantity}`
              console.log(productlist);
              
           })

            result . innerHTML +=
            `<tr>
                              <th>${item.userId}</th>
                              <th>${productlist}</th>
                              <th>${item.date}</th>
             </tr>`
        })
        
    })
    
})