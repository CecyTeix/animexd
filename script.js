const formulario = document.querySelector("#formulario")
const titulo = document.querySelector("#titulo")
const genero = document.querySelector("#genero")
const protagonista = document.querySelector("#protagonista")
const foto = document.querySelector("#foto")
const container = document.querySelector("#container")
const navegacao = document.querySelector("#navegacao")
const pesquisa = document.querySelector("#pesquisa")
const toast = document.querySelector("#toast")

const listaDeAnimes = JSON.parse(localStorage.getItem("animes")) || []

function salvarLista() {
    localStorage.setItem("animes", JSON.stringify(listaDeAnimes))
}

let toastTimer

function mostrarToast(mensagem) {
    toast.innerHTML = `
        <div>
            <p class="toast-titulo">Título duplicado</p>
            <p class="toast-mensagem">${mensagem}</p>
        </div>
    `
    toast.classList.add("visivel")
    clearTimeout(toastTimer)
    toastTimer = setTimeout(() => toast.classList.remove("visivel"), 3500)
}

function pesquisarGenero() {

    const textoPesquisado = pesquisa.value.toLowerCase().trim()

    const resultado = listaDeAnimes.filter(anime =>{
        return(
            anime.titulo.toLowerCase().includes(textoPesquisado) ||
            anime.genero.toLowerCase().includes(textoPesquisado)
        )
    })
    montarCard(resultado)
}

pesquisa.addEventListener("input", pesquisarGenero);

function montarCard(lista = listaDeAnimes){
    container.innerHTML = ""

    lista.forEach((element)=>{
        const novoCard = document.createElement('div')
        novoCard.className = 'card'

        const novoTitulo = document.createElement('h2')
        novoTitulo.textContent = element.titulo

        const novoGenero = document.createElement('p')
        novoGenero.textContent = `Gênero: ${element.genero}`

        const novoProtagonista = document.createElement('p')
        novoProtagonista.textContent = `Protagonista: ${element.protagonista}`

        const novaFoto = document.createElement('img')
        novaFoto.src = element.foto
        novaFoto.alt = `Imagem do Anime ${element.titulo}`

        const botaoExcluir = document.createElement('button')
        botaoExcluir.textContent = 'Excluir'
        botaoExcluir.addEventListener('click', ()=>{
            listaDeAnimes.forEach((element_interno)=>{
                if(element_interno.titulo === element.titulo){
                    const posicaoEncontrada = listaDeAnimes.indexOf(element_interno)
                    listaDeAnimes.splice(posicaoEncontrada, 1)
                    salvarLista()
                    montarCard()
                }
            })
        })

        novoCard.append(novaFoto, novoTitulo, novoGenero, novoProtagonista, botaoExcluir)
        container.appendChild(novoCard)

    })
}

formulario.addEventListener("submit", (e)=>{
    e.preventDefault()

    const novoAnime = {
        titulo: titulo.value,
        genero: genero.value,
        protagonista: protagonista.value,
        foto: foto.value
    }

    const duplicado = listaDeAnimes.some(anime =>
        anime.titulo.toLowerCase() === titulo.value.toLowerCase().trim()
    )

    if (duplicado) {
    mostrarToast(`"${titulo.value}" já está cadastrado!`)
    formulario.reset()
    titulo.focus()
    return
    }

    listaDeAnimes.push(novoAnime)
    salvarLista()
    montarCard()
    formulario.reset()
    titulo.focus()
})


montarCard()