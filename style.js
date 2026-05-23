const perfumes = [
  {
    nome: "Scandal Gold",
    preco: "R$ 349,90",
    loja: "Luxo Perfumes",
    rua: "Rua das Flores, 250",
    vendedora: "Ana Clara",
    imagem: "https://images.unsplash.com/photo-1541643600914-78b084683601?q=80&w=1000"
  },

  {
    nome: "Royal Essence",
    preco: "R$ 429,90",
    loja: "Aroma Fashion",
    rua: "Avenida Paulista, 900",
    vendedora: "Juliana Santos",
    imagem: "https://images.unsplash.com/photo-1594035910387-fea47794261f?q=80&w=1000"
  },

  {
    nome: "Black Premium",
    preco: "R$ 599,90",
    loja: "Paris Perfumes",
    rua: "Rua Augusta, 1200",
    vendedora: "Camila Oliveira",
    imagem: "https://images.unsplash.com/photo-1615634260167-c8cdede054de?q=80&w=1000"
  }
];

const produtos = document.getElementById("produtos");

perfumes.forEach(perfume => {

  produtos.innerHTML += `
  
    <div class="card">

      <img src="${perfume.imagem}" alt="${perfume.nome}">

      <div class="info">
        <h2>${perfume.nome}</h2>

        <div class="preco">${perfume.preco}</div>

        <div class="detalhes">
          <p><strong>Loja:</strong> ${perfume.loja}</p>
          <p><strong>Rua:</strong> ${perfume.rua}</p>
          <p><strong>Vendedora:</strong> ${perfume.vendedora}</p>
        </div>

        <button onclick="comprar('${perfume.nome}')">
          Comprar
        </button>
      </div>

    </div>

  `;
});

function comprar(nome){
  alert("Você escolheu o perfume: " + nome);
}