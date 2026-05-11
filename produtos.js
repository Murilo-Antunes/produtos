'use strict'

const listaProdutos = [
  {
    "id": 1,
    "nome": "Notebook Dell Inspiron 15 3000", //
    "descricao": "Notebook com processador Intel Core i5, 8GB de RAM e 256GB de SSD",//
    "preco": 3999.99,//
    "imagem": "notebook-dell-inspiron-15-3000.png", //
    "categoria": "Informática", 
    "classificacao": 2 //
  },
  {
    "id": 2,
    "nome": "Monitor Samsung LED 23.8 polegadas",
    "descricao": "Monitor LED com resolução Full HD e tempo de resposta de 5ms",
    "preco": 799.99,
    "imagem": "monitor-samsung-led-23.8.png",
    "categoria": "Informática",
    "classificacao": 4
  },
  {
    "id": 3,
    "nome": "Mouse Gamer Logitech G Pro",
    "descricao": "Mouse com sensor HERO 25K, 6 botões programáveis e 16000 DPI",
    "preco": 299.99,
    "imagem": "mouse-gamer-logitech-g-pro.png",
    "categoria": "Informática",
    "classificacao": 2
  },
  {
    "id": 4,
    "nome": "Teclado Mecânico Redragon Kumara",
    "descricao": "Teclado mecânico com switches Outemu Blue e iluminação em LED",
    "preco": 219.99,
    "imagem": "teclado-mecanico-redragon-kumara.png",
    "categoria": "Informática",
    "classificacao": 5
  },
  {
    "id": 5,
    "nome": "Smartphone Samsung Galaxy S21",
    "descricao": "Smartphone com tela de 6.2 polegadas, processador Exynos 2100 e câmera de 64 MP",
    "preco": 5999.99,
    "imagem": "smartphone-samsung-galaxy-s21.png",
    "categoria": "Informática",
    "classificacao": 5
  },
  {
    "id": 6,
    "nome": "Tablet Apple iPad Pro",
    "descricao": "Tablet com tela de 11 polegadas, processador A12Z Bionic e câmera de 12 MP",
    "preco": 8499.99,
    "imagem": "tablet-apple-ipad-pro.png",
    "categoria": "Informática",
    "classificacao": 4
  },
  {
    "id": 7,
    "nome": "Caixa de Som JBL Flip 5",
    "descricao": "Caixa de som portátil com Bluetooth, resistente à água e bateria com duração de até 12 horas",
    "preco": 499.99,
    "imagem": "caixa-de-som-jbl-flip-5.png",
    "categoria": "Eletrônicos",
    "classificacao": 3
  },
  {
    "id": 8,
    "nome": "Fone de Ouvido Bluetooth JBL Tune 500BT",
    "descricao": "Fone de ouvido com conectividade Bluetooth, bateria com duração de até 16 horas e microfone integrado",
    "preco": 299.99,
    "imagem": "fone-de-ouvido-bluetooth-jbl-tune-500bt.png",
    "categoria": "Eletrônicos",
    "classificacao": 4
  },
  {
    "id": 9,
    "nome": "Smartwatch Samsung Galaxy Watch 3",
    "descricao": "Smartwatch com tela de 1.4 polegadas, GPS integrado e bateria com duração de até 56 horas",
    "preco": 2799.99,
    "imagem": "smartwatch-samsung-galaxy-watch-3.png",
    "categoria": "Eletrônicos",
    "classificacao": 4
  },
  {
    "id": 10,
    "nome": "Câmera Sony Alpha a7 III",
    "descricao": "Câmera mirrorless com sensor full-frame de 24.2 MP, estabilização de imagem de 5 eixos e gravação de vídeo em 4K",
    "preco": 12999.99,
    "imagem": "camera-sony-alpha-a7-iii.png",
    "categoria": "Eletrônicos",
    "classificacao": 4
  }
]


const container = document.getElementById('container')


const criarCard = (produto) =>{
  let tipoProduto;

  console.log(produto.categoria)

  if(String(produto.categoria).toUpperCase() == 'INFORMÁTICA')
    tipoProduto = 'informatica'
  else if(String(produto.categoria).toUpperCase() == 'ELETRÔNICOS')
    tipoProduto = 'eletronico'

  

  const card = document.createElement('div')
  card.classList.add('card', tipoProduto)

  const figure = document.createElement('figure')
  figure.className = 'img'

  const img = document.createElement('img')
  img.src =  `./img/${produto.imagem}`

  const nome = document.createElement('p')
  nome.className = 'nome'
  nome.textContent = produto.nome

  const descricao = document.createElement('p')
  descricao.className = 'descricao'
  descricao.textContent = produto.descricao

  const classificacao = document.createElement('div')
  classificacao.className = 'rating'

  for (let i = 5; i >= 1; i--) {
    const estrela = document.createElement('input')
    estrela.type = 'radio'
    estrela.id = `star-${produto.id}-${i}`
    estrela.name = `star-${produto.id}`
    estrela.value = i
    if (produto.classificacao === i) {
      estrela.checked = true
    }

    const label = document.createElement('label')
    label.htmlFor = estrela.id
    label.className = 'estrela'
    label.title = `${i} estrela${i > 1 ? 's' : ''}`

    classificacao.append(estrela, label)
  }

  const preco = document.createElement('p')
  preco.className = 'preco'
  preco.textContent = `R$ ${produto.preco}, 00`

  const pagamento = document.createElement('p')
  pagamento.className = 'pagamento'
  pagamento.textContent = produto.pagamento

  const comprar = document.createElement('button')
  comprar.textContent = 'Comprar'

  figure.replaceChildren(img)

  card.replaceChildren(figure, nome, descricao, classificacao, preco, pagamento, comprar)

  return card
}

const cards = listaProdutos.map(criarCard)

document.getElementById('container').replaceChildren(...cards)