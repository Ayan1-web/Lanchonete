import { useState } from 'react'
import './App.css'

const MENU_PRODUTOS = [
  { id: 1, nome: 'X-Burguer Artesanal', preco: 25.0 },
  { id: 2, nome: 'Batata Frita Especial', preco: 14.0 },
  { id: 3, nome: 'Refrigerante LATA 350ml', preco: 6.0 },
  { id: 4, nome: 'Milkshake Ovomaltine', preco: 18.0 },
  { id: 5, nome: 'Cachorro Quente Duplo', preco: 16.0 }
]

const TAXA_ENTREGA = 8.0
const VALOR_FRETE_GRATIS = 50.0

export default function App() {
  const [itensPedido, setItensPedido] = useState([])
  const [confirmado, setConfirmado] = useState(false)

  const formatarMoeda = (valor) => {
    return valor.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })
  }

  const adicionarProduto = (produto) => {
    setConfirmado(false)
    setItensPedido((prev) => {
      const existente = prev.find((item) => item.id === produto.id)
      if (existente) {
        return prev.map((item) =>
          item.id === produto.id ? { ...item, quantidade: item.quantidade + 1 } : item
        )
      }
      return [...prev, { ...produto, quantidade: 1 }]
    })
  }

  const alterarQuantidade = (id, delta) => {
    setItensPedido((prev) =>
      prev
        .map((item) => {
          if (item.id === id) {
            const novaQtd = item.quantidade + delta
            return novaQtd >= 1 ? { ...item, quantidade: novaQtd } : item
          }
          return item
        })
    )
  }

  const removerItem = (id) => {
    setItensPedido((prev) => prev.filter((item) => item.id !== id))
  }

  const subtotal = itensPedido.reduce((acc, item) => acc + item.preco * item.quantidade, 0)
  const valorFrete = subtotal >= VALOR_FRETE_GRATIS || subtotal === 0 ? 0 : TAXA_ENTREGA
  const totalGeral = subtotal + valorFrete

  const finalizarPedido = () => {
    setConfirmado(true)
    setItensPedido([])
  }

  return (
    <div className="container">
      <h2 className="titulo">Pedidos Lanchonete</h2>

      <div className="layout-grid">
        <div className="cardapio-section">
          <h3 className="subtitulo">Cardápio</h3>
          <div className="produtos-grid">
            {MENU_PRODUTOS.map((produto) => (
              <div key={produto.id} className="produto-card">
                <div className="produto-info">
                  <h4>{produto.nome}</h4>
                  <p>{formatarMoeda(produto.preco)}</p>
                </div>
                <button className="btn-add" onClick={() => adicionarProduto(produto)}>
                  + Adicionar
                </button>
              </div>
            ))}
          </div>
        </div>

        <div className="pedido-section">
          <h3 className="subtitulo">Itens do Pedido</h3>

          {itensPedido.length === 0 ? (
            <div className="carrinho-vazio">Nenhum item selecionado.</div>
          ) : (
            <>
              <div className="itens-lista">
                {itensPedido.map((item) => (
                  <div key={item.id} className="item-card">
                    <div className="item-info">
                      <h5>{item.nome}</h5>
                      <p>{formatarMoeda(item.preco * item.quantidade)}</p>
                    </div>
                    <div className="item-controles">
                      <button className="btn-qtd" onClick={() => alterarQuantidade(item.id, -1)}>-</button>
                      <span>{item.quantidade}</span>
                      <button className="btn-qtd" onClick={() => alterarQuantidade(item.id, 1)}>+</button>
                      <button className="btn-remover" onClick={() => removerItem(item.id)}>✕</button>
                    </div>
                  </div>
                ))}
              </div>

              <div className="resumo-pedido">
                <div className="linha-resumo">
                  <span>Subtotal:</span>
                  <strong>{formatarMoeda(subtotal)}</strong>
                </div>
                <div className="linha-resumo">
                  <span>Taxa de Entrega:</span>
                  <span className={valorFrete === 0 ? 'gratis' : ''}>
                    {valorFrete === 0 ? 'GRÁTIS' : formatarMoeda(valorFrete)}
                  </span>
                </div>
                <div className="linha-resumo total">
                  <span>Total Geral:</span>
                  <strong>{formatarMoeda(totalGeral)}</strong>
                </div>

                <button className="btn-finalizar" onClick={finalizarPedido}>
                  Finalizar Pedido
                </button>
              </div>
            </>
          )}

          {confirmado && (
            <div className="modal-confirmacao">
              ✓ Pedido enviado para a cozinha com sucesso!
            </div>
          )}
        </div>
      </div>
    </div>
  )
}