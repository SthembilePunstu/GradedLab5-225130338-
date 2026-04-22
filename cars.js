/*SS.SITHOLE 
GradedLab 5*/
const makes = ["VW", "BMW", "Benz", "Audi", "Ford", "Toyota"];

const cars = [
    { 
        name: "Golf", 
        type: "Hatchback",
        make: "VW", 
        image: "https://i.pinimg.com/1200x/ac/43/4a/ac434af4e8d9df918c10514e14f2cf77.jpg" 
    },
    {
        name: "M2",
        type: "Hacthback",
        make: "BMW",
        image: "https://i.pinimg.com/1200x/f3/b3/52/f3b3526d8f606d9f5f8019c031dc524b.jpg"
    },
    {
        name: "A35s",
        type: "Hacthback",
        make: "Benz",
        image: "https://i.pinimg.com/736x/1b/b2/63/1bb263f5cd92b479dc4ec59d4e62a29d.jpg"
    },
    {
        name: "S8",
        type: "Sedan",
        make: "Audi",
        image: "https://i.pinimg.com/736x/d3/52/cf/d352cfd4e43740bfd4563cdff243ed95.jpg"
    },
    {
        name: "Raptor",
        type: "SUV",
        make: "Ford",
        image: "https://i.pinimg.com/736x/df/25/af/df25affb3373cd94a93b75a719acd94a.jpg"
    },
    {
        name: "GD6",
        type: "Bakkie",
        make: "Toyota",
        image: "https://i.pinimg.com/736x/8f/47/fd/8f47fda202ae7a2bb63f0388d9413a6d.jpg"
    }
    
];
//populates the make list by looping through the makes array and displays it in the HTML
    for(let i = 0; i< makes.length;i++){
        let option = document.createElement("option");
        option.value = makes[i]
        option.textContent = makes[i]
        document.getElementById("make-list").appendChild(option)
    }
//stores the random car that that will be displayed in the HTML
let currentCar;
//this function controls getting the random car
function displayRandomCar(){
    let randomIndex = Math.floor(Math.random() * cars.length);
    currentCar = cars[randomIndex];//random car from the array using a index

    document.getElementById("car-name").textContent = currentCar.name;
    document.getElementById("car-type").textContent = currentCar.type;
    document.getElementById("car-img").src = currentCar.image;

    document.getElementById("car-img").classList.remove("hidden")
    document.getElementById("guess-btn").classList.remove("disabled")
}


let correct = 0;//correct guess counter
let guesses = 0;// guesses counter
//this section of the code processes the game , if a user selects a the correct make the counter is updated and the total guesses
document.getElementById("guess-btn").addEventListener("click", function(){

    const selectedValue = document.getElementById("make-list").value;
    document.getElementById("guess-btn").classList.add("disabled");
    //if they macth increase the counter for the correct and guesses
    if(selectedValue === currentCar.make){
        correct++;
        guesses++;
    }
    else{
        guesses++;
    }
    document.getElementById("correct").textContent = correct;
    document.getElementById("total").textContent = guesses;


    displayRandomCar();//allows the javascript to display a random car , the function needs to be called.
})
//dropDown();
displayRandomCar();
