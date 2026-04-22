/*SS Sithole 
GradedLab5*/
document.getElementById("blend-btn").addEventListener("click", function () {
  const surname = document.getElementById("surname").value;
  const font = document.getElementById("font").value;
  const outputs = document.getElementById("output");
  //clear the input
  document.getElementById("output").innerHTML = "";

  //find which ever radio button is currently selected and it is stored in position
  let position = document.querySelector('input[name="pos"]:checked').value;

   const chosenColor = document.getElementById("text-color").value;
    const fontSize = document.getElementById("font-size").value || "16";

  outputs.style.position = "relative";
  outputs.style.height = "200px";

  for (let i = 0; i < surname.length; i++) {
    //get the letter at position i
    let letter = surname[i];
    //create a brand new span element
    let span = document.createElement("span");
    //put the current letter in the span
    span.textContent = letter;
    //set the font of this span based on the dropdown value
    span.style.fontFamily = font;

    //apply the selected colour and font size
    span.style.color = chosenColor;
    span.style.fontSize = fontSize + "px";

    span.style.position = "absolute";

    //appends the span element in the output div
    outputs.appendChild(span);

    let x, y; //the letters

    //If Sequential is selected
    //Each letter gets 15px more than the previous
    //i=0 → x=15, y=15
    //i=1 → x=30, y=30
    //i=2 → x=45, y=45
    //Creates a diagonal staircase effect

    if (position === "seq") {
      x = (i + 1) * 15;
      y = (i + 1) * 15;
    }
    //displays at random pixels or position
    else if (position === "rand") {
      x = Math.floor(Math.random() * 300);
      y = Math.floor(Math.random() * 100);
    } else if (position === "rev") {
    /*If Reverse is selected
            Works like sequential but backwards
            If surname has 4 letters:

            i=0 → x = (4-0) * 15 = 60
            i=1 → x = (3-1) * 15 = 45
            i=2 → x = (2-2) * 15 = 30
            i=3 → x = (1-3) * 15 = 15


            Last letter ends up at the smallest position

            */
      x = (surname.length - i) * 15;
      y = (surname.length - i) * 15;
    }

    span.style.left = x + "px";
    span.style.top = y + "px";
  }
});
