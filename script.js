let container = document.getElementById("container")
const box = 500;

const colors = ["red", "yellow", 'pink', 'orange', "blue", "cyan"]

for ( let i=0; i < box ; i ++ )
{
    let squarebox = document.createElement("div")
    squarebox.classList.add("square")

    squarebox.addEventListener('mouseover', ()=> setColor(squarebox))
    squarebox.addEventListener('mouseout', ()=> removeColor(squarebox))


    container.appendChild(squarebox)
    
}

function setColor(element) {
    console.log(element)
    const color = getRamdon()
    console.log(color)
    element.style.background=colors[color]
    
}

function removeColor(element) {
    console.log(element)
  
    element.style.background="#1d1d1d"
    
}


function getRamdon() {
    return Math.floor(Math.random() * colors.length)
}