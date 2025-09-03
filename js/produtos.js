let produtos = []
function adicionarProduto(e){
    e.preventDefault()
    const descricao = document.getElementById('descricao').value.trim() //trim remove espaços em branco
    const preco = document.getElementById('preco').value
    //Validações
    if(descricao === ''){alert('❌Informe a descrição!')
        return
    }
    if(!preco || preco <0){alert('❌Informe um preço válido!');return}
    const produto = {
        descricao: descricao,
        preco: preco,
        dataCadastro: new Date().toLocaleString('pt-BR')
    }
    produtos = [...produtos, produto]
    //console.log(produtos)
    //limpar o conteúdo
    document.getElementById('descricao').value = '' 
    document.getElementById('preco').value = ''
    carregarLista()
}
function carregarLista(){
    const lista = document.getElementById('lista')
    lista.innerHTML = '' //limpamos
    produtos.forEach((prod, index) => {
        const li = document.createElement('li')
        li.innerHTML = `<b>${prod.descricao}</b> - R$ ${prod.preco} criado em ${prod.dataCadastro}`
        //botão editar
        const btnEditar = document.createElement('button')
        btnEditar.textContent = 'Editar'
        btnEditar.className = 'btn-edit'
        btnEditar.onclick = () => editarDescricao(index)
        li.appendChild(btnEditar)
        lista.appendChild(li)
    })    
}

function editarDescricao(index){
    const novaDescricao = prompt('Informe a nova descrição', produtos[index].descricao)
    produtos[index].descricao = novaDescricao
    carregarLista() //atualizamos a lista
}