
function Roll(){
    const Dicenum=document.getElementById("Dicenum").value
    const NumOfDice=document.getElementById("NumOfDice")
    const DiceImg=document.getElementById("DiceImg")
    const values=[]
    const images=[]
    
    for(let i= 0; i <Dicenum; i++){
        const value=(Math.floor(Math.random()*6) + 1)
        console.log(value)
        values.push(value)
        images.push(`<img src="dice_images/${value}.png">`)
    }
    NumOfDice.textContent=`Dice: ${values.join(", ")}`
    DiceImg.innerHTML= images.join('')

} 