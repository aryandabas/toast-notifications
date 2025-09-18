let toastBox = document.getElementById('toastBox');
let successMsg = '<i class="fa-solid fa-circle-check"></i> Successfully submitted'
let errorMsg = ' <i class="fa-solid fa-circle-exclamation"></i> Please fix the error'
let invalidMsg = '<i class="fa-solid fa-circle-xmark"></i> Invalid input, check again'





function showToast(msg) {

    let toast = document.createElement('div');

    toast.classList.add('toast');

    toast.innerHTML = msg;
    toastBox.appendChild(toast);



     let lowerMsg = msg.toLowerCase();

    if (lowerMsg.includes('error')) {
        toast.classList.add('error');
    }
    if (lowerMsg.includes('invalid')) {
        toast.classList.add('invalid');
    }
    if (lowerMsg.includes('success')) {
        toast.classList.add('success');
    }


    
     setTimeout(() =>{

      toast.remove();
     }, 5000)

}