function roll_dice(){
    const number_of_dice = document.getElementById("number_of_dice").value;
    const dice_result = document.getElementById("dice_result");
    const dice_image = document.getElementById("dice_images");
    const values = [];
    const images = [];
    const totale = document.getElementById("totale");
    let tot = 0;

    if (number_of_dice > 100)
        {totale.textContent = "magari un po' meno dadi, ciccio...";
            return;
        }

    for(let i = 0; i < number_of_dice; i++){
        const value = Math.floor(Math.random() * 6) + 1;
        values.push(value);
        images.push(`<img src= "dice_images/${value}.png">`);

        
    }
    dice_result.textContent = `dice: ${values.join(", ")}`;
    dice_image.innerHTML = images.join(""); 

    for(let i = 0; i< values.length; i++){
        tot = values[i]+=tot;
        
    };

    totale.textContent = `Il risultato è: ${tot}`;
}