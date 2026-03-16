const container1 = document.getElementById('container1')

const container2 = document.getElementById('container2')



const seperateData = async () => {
    await
        fetch(`https://dummyjson.com/products`)
            .then(res => res.json())
            .then(seperateData => {

                seperateData.products.map((post) => {
                    console.log(post)

                    const division = document.createElement('div')
                    division.innerHTML = `
                    <div class="bg-sky-100 p-4 rounded-lg break-all relative  shadow-lg transition-all hover:shadow-lg ">
                        <img src="${post.images[0]}" class="duration-100 ease-in-out transform hover:scale-110 ">
                         <div class="absolute top-3 right-3 bg-red-800 text-white px-3 py-1 rounded-full text-sm font-bold shadow-lg  ">
                            ${Math.round(post.discountPercentage)}%</div>
                        <div id="title" class="truncate"><b>${post.title}</b></h1> </div>
                        <div id="price" class="">₹ ${post.price}</div>
            
                        <div id="shopNow" class="flex justify-center mt-3 "></div>
                        <button type="button" class="rounded-lg bg-slate-900 text-white font-bold font-bebas tracking-wider px-4 py-2 w-auto h-auto hover:bg-blue-950 hover:text-white  transition-colors" onclick="viewProduct(${post.id})">
                            View Product
                         </button>
                     
                     </div>
                    `
                    container1.append(division)
                })

                const category = [...new Set(seperateData.products.map(product => product.category))];
                const categoryImages = [];
                const firstimg = new Set();
                seperateData.products.forEach(product => {
                    if (!firstimg.has(product.category)) {
                        firstimg.add(product.category)
                        categoryImages.push({
                            title: product.category,
                            images: product.images[0],
                        })
                    }
                });



                 categoryImages.forEach(e => {
                    const division2 = document.createElement('div')
                    division2.innerHTML = `<div class="bg-sky-100 p-4 rounded-lg text-centre transition-all duration-100 ease-in-out transform hover:scale-105 hover:shadow-lg ">
                            <img src="${e.images}" class="mx-auto ">
                            <div id="title2" class="mt-2 text-centre flex justify-center capitalize"><b >${e.title}</b></h1>

                        </div>`
                    if (container2) {
                        container2.append(division2)
                    }
                 });

                 


                })
 }        
seperateData()


function viewProduct(id) {
    window.location.href = `description.html?id=${id}`;
}

  const params = new URLSearchParams(window.location.search);
        const id = params.get("id");

        if (id) {
            fetch(`https://dummyjson.com/products/${id}`)
                .then(res => res.json())
                .then(product => {
                  
                    localStorage.setItem('selectedProduct', JSON.stringify(product));

                
                    const container = document.getElementById('productContainer');
                    container.innerHTML = `
                    <div class="h-screen grid grid-cols-1 md:grid-cols-2 gap-10 p-10">

   
    <div class="flex justify-center">
        <img src="${product.images[0]}" 
        alt="${product.title}" 
        class="w-full h-full object-cover rounded-xl ">
    </div>

   
    <div>
        <h1 class="text-3xl font-bold font-serif mb-3">${product.title}</h1>
         <div class="flex items-center mb-4 ">
            <span class="text-3xl font-bold text-green-600">
                ₹ ${product.price}
            </span>

            <span class="ml-3 bg-red-700 text-white px-3 py-1 rounded-full text-sm">
                ${Math.round(product.discountPercentage)}% OFF
            </span>
        </div>

        <p class="text-gray-600 mb-6 text-md">${product.description}</p>

        <div class="space-y-2 text-gray-700 font-serif text-xl ">
            <p><span class="font-semibold">Category:</span> ${product.category}</p>
            <p><span class="font-semibold">Brand:</span> ${product.brand}</p>
            <p><span class="font-semibold">Rating:</span>  ${product.rating} / 5</p>
            <p><span class="font-semibold">Return Policy:</span>  ${product.returnPolicy}</p>
            <p><span class="font-semibold">Warranty:</span>  ${product.warrantyInformation}</p>
            <p><span class="font-semibold">Shipping:</span>  ${product.shippingInformation}</p>
           

            

        </div>

         <div class="border rounded-xl p-6 shadow-md bg-gray-50 h-fit mt-5">

       

        <p class="text-gray-700 mb-2">
            <span class="font-semibold">Stock:</span> ${product.stock}
        </p>

        <button class="w-full bg-slate-900 font-bold hover:bg-green-600 text-white font-bold py-2 rounded-lg mt-4">
            Add to Cart
        </button>

        <button class="w-full bg-slate-900 hover:bg-orange-600 text-white font-bold py-2 rounded-lg mt-3">
            Buy Now
        </button>

        <button onclick="window.history.back()" 
        class="w-full bg-slate-900 hover:bg-gray-500 text-white py-2  font-bold rounded-lg mt-3">
            Back
        </button>
    </div> 
    <div id=reviewDesign>

    </div>
</div> 

`;
// const reviews = [...new Set(product.reviews.map(reviews => product.reviews))];
// console.log("-",reviews)

//                 reviews[0].forEach(review => {
//                     console.log("-",review.reviewerName)
//                  const division3 = document.createElement('div')
//                     division3.innerHTML = ` 
//                     <div>
//                         <h1 class="font-sans font-serif text-3xl font-bold p-4" >Reviews</h1>
//                         <div class="border rounded-xl p-6 shadow-md bg-gray-50 h-fit mt-5 p-5">
//                             <div class="space-y-2 text-gray-700 font-serif text-xl ">
//                                 <p><span class="font-semibold">Name:</span> ${review.reviewerName}</p>
//                                 <p><span class="font-semibold">Date:</span> ${review.date}</p>

//                             </div>
//                         </div>
//                     </div>
                   
//                     `
//                     container.append(division3)

//                 })
                    


                })
            }






        //         .catch(error => {
        //             console.error('Error fetching product:', error);
        //             document.getElementById('productContainer').innerHTML = '<p class="text-red-500">Product not found.</p>';
               
        // } else {
        //     document.getElementById('productContainer').innerHTML = '<p class="text-red-500">No product ID provided.</p>';
        // }

// const params = new URLSearchParams(window.location.search);
// const id = params.get("id");

// fetch(`https://dummyjson.com/products/${id}`)
// .then(res => res.json())
// .then( () => {

//     console.log('data')
// })

//     fetch(`https://dummyjson.com/products/${id}`)
//         .then(res => res.json())
//         .then(product => {
            
//             localStorage.setItem('selectedProduct', JSON.stringify(product));
            
//             console.log("Viewing product details for ID:", id);
// }
// )}