const API = "https://65ab6a1efcd1c9dcffc659a4.mockapi.io/api/v1/products"


const title_name = document.getElementById("title");
const price = document.getElementById("price");
const image = document.getElementById("image");

const creatBtn = document.getElementById("create-btn");



async function createProduct() {

    if(title_name.value == "" || price.value == "" || image.value == ""){
        alert("заполни все")
        return;
    }

    let payload = {
        title: title_name.value,
        price: price.value,
        image: image.value
    }

    try {
        const res = await fetch(API, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(payload)
        });

        const data = await res.json();
        console.log(data);
        
        if(res.status == 201) {
            title_name.value = ""
              price.value = ""
              image.value = ""
        } 
    } catch (error) {  
        
    }
}
creatBtn.addEventListener("click", createProduct);