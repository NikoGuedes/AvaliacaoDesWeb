async function criar() {  //async permite utilizar await dentro da função
    const id = document.getElementById('id').value
    const produto = document.getElementById('produto').value
    const tipo = document.getElementById('tipo-mov').value
    const quantidade = document.getElementById('quantidade').value
    const responsavel = document.getElementById('responsavel').value

    // realizar a requisição pro back
    // fetch() faz uma requisição para uma API
    //await espera a resposta da requisição.
    const response = await fetch ( // variavel chamada response
        'http://localhost:3000/api/v1/movimentacoes',
        {
            method: "POST",
            headers: {
                "Content-Type":"application/json"
            },
            body: JSON.stringify({ id, produto, tipo, quantidade, responsavel })
        
        }
    )  
    
    const data = await response.json() // não esquecer o await

    console.log(data) // so para exibir informação, não serve para nada 
    const resultado = document.getElementById('resultado')
    resultado.innerText = data.message
}
// todo mundo: pessoas cadastradas no backend
async function buscarTodos() {
    // puxa o get pra pegar informa
    // fetch faz uma requisição para uma API 
    const response = await fetch(
        'http://localhost:3000/api/v1/movimentacoes'

    )
    const data = await response.json()
    console.log(data)
    const lista = document.getElementById("listaMovimentacoes")
    lista.innerHTML = ""

    data.movimentacoes.forEach(movimentacao => {
        // console.log(pessoa)
        const li = document.createElement("li") // <li></li>
        li.innerText = "ID: " + movimentacao.id + "Produto: " + movimentacao.produto + "Tipo: " + movimentacao.tipo + "Quantidade: " + movimentacao.quantidade + "Responsável: " + movimentacao.responsavel
        lista.appendChild(li)
    })
    // ul
    // criar uma li para cada pessoa dentro do data - forEach
}
async function alterar() {
    const id = document.getElementById('id').value
    const produto = document.getElementById('produto').value
    const tipo = document.getElementById('tipo-mov').value
    const quantidade = document.getElementById('quantidade').value
    const responsavel = document.getElementById('responsavel').value

    const response = await fetch(
        `http://localhost:3000/api/v1/movimentacoes/${id}`,
        {
            method: "PUT",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({ id, produto, tipo, quantidade, responsavel })
        }
    )
    const data = await response.json()
    console.log(data)
    const resultado = document.getElementById('resultado')
    resultado.innerText = data.message
}
async function deletar() {
    const id = document.getElementById('id').value

    const response = await fetch(
        `http://localhost:3000/api/v1/movimentacoes/${id}`,
        {
            method: "DELETE"
        }
    )
    const data = await response.json()
    console.log(data)
    const resultado = document.getElementById('resultado')
    resultado.innerText = data.message
}
