let homeScore=document.getElementById("Hs-el")
let guestScore=document.getElementById("Gs-el")
let Hscore=0
let Gscore=0

function oneInc()
{
    Hscore+=1
    homeScore.textContent=Hscore
    
}

function twoInc()
{
    Hscore+=2
    homeScore.textContent=Hscore
}

function threeInc()
{
    Hscore+=3
    homeScore.textContent=Hscore
}

function oneIncG()
{
    Gscore+=1
    guestScore.textContent=Gscore
    
}

function twoIncG()
{
    Gscore+=2
    guestScore.textContent=Gscore
}

function threeIncG()
{
    Gscore+=3
    guestScore.textContent=Gscore
}