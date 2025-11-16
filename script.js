let inputtext = document.getElementById("inputtext");
let counter = document.getElementById("counter");

inputtext.addEventListener('input', () => {
    let c = inputtext.value.length;

    if (c === 0) {
        counter.innerText = "";
    } 
    else if (c < 6) {
        counter.style.color = 'red';
        counter.innerText = "Password is too weak ❌";
    } 
    else if (c < 10) {
        counter.style.color = 'orange';
        counter.innerText = "Password is moderate ⚠️";
    } 
    else {
        counter.style.color = 'green';
        counter.innerText = "Password is strong ✅";
    }
});


