let produto = {
    nome: "notebook",
    marca: "Acer",
    preco: 2499.00
}
console.log(produto["marca"])
console.log(produto.marca) //igual a linha acima

//métodos JS para objetos
//Object.keys() -> retorna um array com as chaves
console.log(Object.keys(produto))
//Object.values() -> retorna um array com os valores
console.log(Object.values(produto))
//Object.entries() -> retorna os pares (chave/valor)
console.log(Object.entries(produto))

//Mesclar e copiar objetos
const endereco = {cidade:"Itu", estado:"SP"}
const cliente = {nome:"Carlos Jr", idade: 31}
//Object.assign
const completo = Object.assign({}, cliente, endereco)
console.log(completo)
// ... Spread Operator -> forma mais moderna
const clienteFinal = {...cliente, ...endereco}
console.log(clienteFinal)
// Tb chamado de operador de propagação
const clientePremium ={...clienteFinal, inadimplente:false}
console.log(clientePremium)

//Congelar e 'selar' objetos
const carro ={modelo: 'Fusca', cor: 'branco'}
//Object.freeze() -> impede qualquer alteracao
Object.freeze(carro)
carro.cor = 'preto' //será ignorado
console.log(carro)

const moto={marca:'Honda', ano: 2024}
//Object.seal -> permite modificar, mas não adic./remover
Object.seal(moto)
moto.ano = 2025 //Funciona
moto.cor = 'azul' //Ignorado
console.log(moto)

//Verificar propriedades do objeto
const aluno = {nome:'Maria', curso:'GTI'}
//hasOwnProperty - verifica se a propriedade existe
console.log(aluno.hasOwnProperty('curso')) //true
console.log(aluno.hasOwnProperty('idade')) //false