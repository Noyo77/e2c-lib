//definire les varible - récuperer les élement html dont on a besoin 
const connectbutton = document.querySelector("#connect-button");
const main = document.querySelector("main")
let count = 0;
//définire les fonctions - les actions possibles
function addText() {
    count ++;
    let newText = document.createElement("p")
    newText.classList.add("js-zone")
    if(count%2==0){
        newText.style.color = "red"
    }
    if(count <=10) {
        newText.innerHTML = `Tentative de connexion ${count}`
    
    }else{
        newText.innerHTML = "Mange tes morts"
        connectbutton.removeEventListener("click" , addText)
    }
    main.appendChild(newText)
}
//mettre en place les déclancheurs - écouteur d'évenements
connectbutton.addEventListener("click", addText)