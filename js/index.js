const rows = document.querySelector("#rows")
const frm = document.querySelector("#frm")

//This function gets the form data and returns it as an object
function getFormData(event){
      
    const formData = {
        product: event.target.product.value,
        price: event.target.price.value,
        qty: event.target.qty.value
    }
    return formData
}

//This function takes the form data and pushes it to the table
function pushFormData(formData){
    rows.innerHTML += `
        <tr>
                <td>
                    ${formData.product}
                </td>
                <td>
                    ${formData.price}
                </td>
                <td>
                   ${formData.qty}
                </td>
                <td>
                    ${formData.price * formData.qty}
                </td>
                <td>
                    <button  class="btn-remove btn btn-sm btn-danger">X</button>
                </td>
            </tr>
        `
}

//This function removes a row from the table when the remove button is clicked
function removeRow(event){
    rows.addEventListener("click", function(event){
        if(event.target.classList.contains("btn-remove")){

        event.target.closest("tr").remove() 

        }
    })
   
    
}

//This function orchestrates the other functions
function ochestrator(){
    frm.addEventListener("submit", function(event){
        event.preventDefault()
        const formData = getFormData(event)
        pushFormData(formData)
        removeRow()

    })  
}

ochestrator()









