let pesoPeca = 200
let numeroPeca = 5
let nomePeca = "disco de freio"
let listaPeca = ["Roda", "Volante", "Porta", ]


// verificar peso 

if (pesoPeca > 100) {

    console.log("Peso acima do permitido")
    
} else {

    console.log ("Peso ok")
    
}

// verficar nuemeo de peça

if (numeroPeca >= 10) {

    console.log ("Limite de peca atigindo")
    
} else {
    
    console.log ("Pode continuar cadastrando")
}




// verficar nome de peça 

if (nomePeca.length < 3) {

    console.log("Peça não identificada")
    
} else {

    console.log("Cadastro realizado")
    
}

// verficar lista de peças 

if (listaPeca.length < 10) {

    console.log("Pode cadastrar")    
} else {
    
    console.log ("Limiti atigindo")
}

