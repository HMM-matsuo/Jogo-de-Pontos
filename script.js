/*
10 → 43.75%
15 → 31.25%
20 → 18.75%
25 → 6.25%
*/


document.addEventListener("keydown", function(e) {
    if (e.code === "KeyR") {
        if (e.repeat) return
        location.reload()
    }
})


document.addEventListener("keydown", function(e) {
    if (e.code === "Enter" || e.code === "Space") {
        if (e.repeat) return // impedir que segurar a tecla

        Girar()
    }
})


let pontos = [10, 15, 20, 25]
let resultado_final = 0
let resultados = 0
let tentativas = 3
let girando = false

//pegar elementos da pagina
const item = document.getElementById('sorteio-item')
const valor_1 = document.getElementById('valor_1')
const valor_2 = document.getElementById('valor_2')
const valor_3 = document.getElementById('valor_3')


function Girar() {

    // impedir outro giro enquanto estiver girando
    if (girando) {
        return
    }

    //verificar tentativas
    if(tentativas <= 0) {
        return
    }

    girando = true

    const pancada_som = new Audio('Sons/Pancada.mp3')
    pancada_som.play()


    //pegar botão
    const butao_Girar = document.getElementById('butao_girar')
    butao_Girar.disabled = true


    tentativas--

    //zerar resultados
    if (resultado_final != 0) {
        resultado_final = resultado_final
    }


    let qtd_girar = 0
    let giros_limite = 4

    const Giro = setInterval(function() {

        qtd_girar++

        //Gerar numero de chance
        const min = 1
        const max = 100

        let n_Random = Math.random() * (max - min + 0.01) + min //0.01 para incluir o 100
        n_Random = Math.floor(n_Random * 100) / 100

        
        if (n_Random <= 43.75) { //10
            resultados = pontos[0]

        } else if(n_Random <= 75) { //15
            resultados = pontos[1]

        } else if(n_Random <= 93.75) { //20
            resultados = pontos[2]

        } else { //25
            resultados = pontos[3]
        }


        //limites de giro por tentativa
        if(qtd_girar >= giros_limite) {
            clearInterval(Giro)
        }


        //mostrar resultados nas 3 caixas
        switch(tentativas) {

            case(2): //3
                valor_1.textContent = resultados
                break

            case(1): //2
                valor_2.textContent = resultados
                break

            case(0): //1
                valor_3.textContent = resultados
                break
        }


        //somar resultado da tentativa ao resultado final
        if(qtd_girar >= giros_limite) {

            resultado_final += resultados

            console.log(`Valor da tentativa: ${resultados}`)
            console.log(`Valor Final: ${resultado_final}`)
            item.textContent = resultado_final

            girando = false

            if(tentativas >= 1) {
                butao_Girar.disabled = false
            } else {
                butao_Girar.disabled = true
            }

            if (tentativas === 0 && resultado_final >= 50) {
                const vitoria_som = new Audio('Sons/Vitoria.mp3')
                vitoria_som.volume = 0.5
                vitoria_som.play()

            } else if(tentativas === 0 && resultado_final <= 50) {
                const perdeu_som = new Audio('Sons/Risada.mp3')
                perdeu_som.volume = 0.2
                perdeu_som.play()
            }
            
        }
        
    },100)

}