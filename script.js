let album1Cart = document.getElementById("album1Cart")
let album2Cart = document.getElementById("album2Cart")
let album3Cart = document.getElementById("album3Cart")
let album4Cart = document.getElementById("album4Cart")
let tShirtCart = document.getElementById("tShirtCart")
let warning1 = document.getElementById("warning1")
let warning2 = document.getElementById("warning2")
let warning3 = document.getElementById("warning3")
let warning4 = document.getElementById("warning4")
let warning5 = document.getElementById("warning5")
let warning6 = document.getElementById("warning6")
let valueContainer = document.getElementById("value")
let Cartinput = document.getElementsByClassName("cart-quantity-input")
let valueNum = 0;
let item1 = document.getElementById("item1")
let item2 = document.getElementById("item2")
let item3 = document.getElementById("item3")
let item4 = document.getElementById("item4")
let item5 = document.getElementById("item5")
let item6 = document.getElementById("item6")
function album1() {
    if (album1Cart.style.display = "flex") {
        warning1.style.display = "block"
        warning1.style.textAlign = "center"
    } else if (album1Cart.style.display = "none") {
        album1Cart.style.display = "flex"
    }
}

function album2() {
    if (album2Cart.style.display = "flex") {
        warning2.style.display = "block"
        warning2.style.textAlign = "center"
    } else if (album2Cart.style.display = "none") {
        album2Cart.style.display = "flex"
    }
}

function album3() {
    if (album3Cart.style.display = "flex") {
        warning3.style.display = "block"
        warning3.style.textAlign = "center"
    } else if (album3Cart.style.display = "none") {
        album3Cart.style.display = "flex"
    }
}

function album4() {
    if (album4Cart.style.display = "flex") {
        warning4.style.display = "block"
        warning4.style.textAlign = "center"
    } else if (album4Cart.style.display = "none") {
        album4Cart.style.display = "flex"
    }
}  

function tShirt() {
    if (tShirtCart.style.display = "flex") {
        warning5.style.display = "block"
        warning5.style.textAlign = "center"
    } else if (tShirt4Cart.style.display = "none") {
        tShirtCart.style.display = "flex"
    }
}

function cup() {
    if (cupCart.style.display = "flex") {
        warning6.style.display = "block"
        warning6.style.textAlign = "center"
    } else if (cupCart.style.display = "none") {
        cupCart.style.display = "flex"
    }
}

function album1Remove() {
    album1Cart.style.display = "none"
    warning1.style.display = "none"
}

function album2Remove() {
    album2Cart.style.display = "none"
    warning2.style.display = "none"
}

function album3Remove() {
    album3Cart.style.display = "none"
    warning3.style.display = "none"
}

function album4Remove() {
    album4Cart.style.display = "none"
    warning4.style.display = "none"
}

function tShirtRemove() {
    tShirtCart.style.display = "none"
    warning5.style.display = "none"
}

function cupRemove() {
    cupCart.style.display = "none"
    warning6.style.display = "none"
}


function finalValue() {
    valueContainer.innerHTML = `${valueNum}`
    valueContainer.style.fontSize = "1.8em"
    valueContainer.style.display = "inline"
    valueContainer.style.color = "#000"
    let item1Val = item1.value * 12.99
    let item2Val = item2.value * 14.99
    let item3Val = item3.value * 9.99
    let item4Val = item4.value * 19.99
    let item5Val = item5.value * 19.99
    let item6Val = item6.value * 6.99
    valueNum = Math.floor(item1Val + item2Val + item3Val + item4Val + item5Val + item6Val)

}

function purchase() {
    let purchaseMessage = document.getElementById("message")
    purchaseMessage.style.display = "block"
    purchaseMessage.style.textAlign = "center"
    purchaseMessage.style.marginTop = "-60px"
    purchaseMessage.style.marginBottom = "20px"
    album1Cart.style.display = "none"
    album2Cart.style.display = "none"
    album3Cart.style.display = "none"
    album4Cart.style.display = "none"
    tShirtCart.style.display = "none"
    cupCart.style.display = "none"
}

finalValue();
