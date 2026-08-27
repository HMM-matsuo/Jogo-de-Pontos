

let tentativas = 0
let countTnts = 6
const nRandom = Math.floor(Math.random() * 50) + 1
console.log(nRandom)

// Enter
document.addEventListener("keydown", function(e) {
    if (e.code === "Enter" || e.code ==='Space') {
        if(e.repeat) return
        Enviar()
    }
})


addEventListener('keydown', function(e) {
    if(e.code === 'KeyR') {
        if(e.repeat) return
        this.location.reload()
    }
})

function Enviar() {
    const nEnviar = Number(document.getElementById('nEnviar').value)
    
    if(countTnts <= 0 ) {
        alert(`[ERROR]Tentativas Inválidas`)
        return
    }

    if(nEnviar > 50 || nEnviar < 1) {
        alert(`[ERROR]Valor Inválido`)
        return
    }


    tentativas++
    countTnts--
    const bdiplay = document.getElementById('bdisplay')
    if (tentativas === 6) {
        bdiplay.disabled = true
    }

    const displauTnts = document.getElementById('displayTnts')
    displauTnts.innerHTML = countTnts

    const number = document.getElementById('number')
    let msg, cor, subcor

    //som punch
    const som_punch = new Audio('Sons/Pancada.mp3')
    som_punch.play()

   if (nRandom === nEnviar) {
        msg = `Você Ganhou!!`
        cor = 'green'
        subcor = 'rgba(9, 112, 0, 0.4)'
        number.innerHTML = nRandom
        bdiplay.disabled = true

        const som_vitoria = new Audio('Sons/Vitoria.mp3')
        som_vitoria.play()
    } else if (tentativas === 6) {
        msg = `Você Perdeu!! O número era ${nRandom}`
        cor = 'red'
        subcor = 'rgba(255, 0, 0, 0.400)'
        number.innerHTML = nRandom
        bdiplay.disabled = true

        const som_perdeu = new Audio('Sons/Perdeu.mp3')
        som_perdeu.play()
    } else if (nRandom > nEnviar) {
        msg = `O número é maior que ${nEnviar}`
    } else {
        msg = `O número é menor que ${nEnviar}`
    }

    let displayMsg = document.getElementById('displayMsg')
    displayMsg.textContent = msg
    
    number.style.color = cor
    number.style.borderColor = cor
    number.style.backgroundColor = subcor

}