// const API = "https://dummyjson.com/products"   
// const box = document.getElementById("box") 

// async function getProduct() {
//         try {
//             const res = await fetch(API)
//             const data = await res.json()
//             console.log(data);

//             box.innerHTML = data.products.map((item) => {
//                 return `<div>
//                 <img src="${item.thumbnail}" />
//                 </div>`
//             })

//         } catch (error) {
//             console.log(error);
//             box.innerHTML = "data not found"
            
//         }
// }

// getProduct()

// CRUD 
// C = create POST 
// R = read GET 
// U = update PUT | PATCH
// D = delete DELETE

const API2 = "https://65ab6a1efcd1c9dcffc659a4.mockapi.io/api/v1/products";
const productGrid = document.getElementById("product-grid");

async function fetchAndRender() {
    try {
        const response = await fetch(API2);
        const products = await response.json();

        productGrid.innerHTML = products.map(item => `
            <div class="card">
                <div class="card-image">
                    <img src="${item.image}" alt="${item.name}">
                </div>
                <div class="card-info">
                    <p class="title">${item.title}</p>
                    <p class="price">${item.price} $</p>
                </div>
                <div class="card-actions">
                    <button onclick="openModal('${item.id}')" class="btn-update">Update</button>
                    <button onclick="deleteProduct('${item.id}')"  class="btn-delete">Delete</button>
                </div>
            </div>
        `).join("");

    } catch (error) {
        console.error("Ошибка:", error);
    }
}

fetchAndRender();

async function deleteProduct(id) {  
    const check = confirm("Сиз өчүрүүнү каалайсызбы?");
    if (!check) {
        return;
    }

    try {
        const res = await fetch(`${API2}/${id}`, {
            method: "DELETE"
        });

        console.log(res);

        if (res.status === 200) {
            fetchAndRender();
        }

    } catch (error) {
        console.log(error);
    }
}

const content = document.querySelector(".content")
const cancelBtn = document.getElementById("cancel")
const input1 = document.getElementById("input1")
const input2 = document.getElementById("input2")
const input3 = document.getElementById("input3")
const saveBtn = document.getElementById("save")

async function openModal(id) {
    content.style.display = "flex"
    try {
        const res = await fetch(`${API2}/${id}`)
        const data = await res.json()
        input1.value = data.title
        input2.value = data.price
        input3.value = data.image  
         console.log(data);
         saveBtn.onclick = function () {
            updateProduct(data.id)
         }
        
    } catch (error) {
        console.log(error);
        
        
    }
}

function closeModal () {
     content.style.display = "none"
}

cancelBtn.onclick = closeModal
async function updateProduct (id) {
    let payload = {
        title: input1.value,
        price: input2.value,
        image: input3.value,
    }

     

 
    try {
        const res= await fetch (`${API2}/${id}`, {
         method: "PUT",
         headers: {
            "Content-type": "application/json"
         },
         body:JSON.stringify(payload)
        })

        if(res.status == 200) {
            closeModal()
            fetchAndRender()
        }

        console.log(res);
        
    } catch (error) {
        console.log(error);
        
    }
  
}
