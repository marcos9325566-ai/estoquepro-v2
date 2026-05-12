import React, { useEffect, useState } from "react";

const STORAGE_KEY = "estoquepro_v1";

export default function App() {
  const [produtos, setProdutos] = useState([]);
  const [pedidos, setPedidos] = useState([]);
  const [nome, setNome] = useState("");
  const [qtd, setQtd] = useState("");

  // carregar dados salvos
  useEffect(() => {
    const data = localStorage.getItem(STORAGE_KEY);

    if (data) {
      const parsed = JSON.parse(data);
      setProdutos(parsed.produtos || []);
      setPedidos(parsed.pedidos || []);
    } else {
      setProdutos([
        { nome: "Frango", qtd: 20, unidade: "kg", minimo: 3 },
        { nome: "Arroz", qtd: 15, unidade: "kg", minimo: 5 },
        { nome: "Feijão", qtd: 10, unidade: "kg", minimo: 3 }
      ]);
    }
  }, []);

  // salvar dados automaticamente
  useEffect(() => {
    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify({ produtos, pedidos })
    );
  }, [produtos, pedidos]);

  // adicionar produto
  const adicionarProduto = () => {
    if (!nome || !qtd) return;

    setProdutos([
      ...produtos,
      {
        nome,
        qtd: Number(qtd),
        unidade: "kg",
        minimo: 2
      }
    ]);

    setNome("");
    setQtd("");
  };

  // novo pedido
  const novoPedido = (prato) => {
    const pedido = {
      id: Date.now(),
      prato,
      qtd: 1,
      valor: 18,
      pagamento: "Pix"
    };

    setPedidos([pedido, ...pedidos]);

    // baixa estoque
    setProdutos(
      produtos.map((p) =>
        p.nome === prato
          ? { ...p, qtd: p.qtd - 1 }
          : p
      )
    );
  };

  return (
    <div style={{
      padding: 16,
      minHeight: "100vh",
      background: "#0f172a",
      color: "white",
      fontFamily: "Arial"
    }}>

      <h1 style={{ color: "#22c55e", fontSize: 26, marginBottom: 20 }}>
        EstoquePro
      </h1>

      {/* ESTOQUE */}
      <div style={{ background: "#1e293b", padding: 12, borderRadius: 12, marginBottom: 15 }}>
        <h2>Estoque</h2>

        {produtos.map((p, i) => (
          <div key={i} style={{ display: "flex", justifyContent: "space-between", borderBottom: "1px solid #334155", padding: 6 }}>
            <span>{p.nome}</span>
            <span>{p.qtd} {p.unidade}</span>
          </div>
        ))}
      </div>

      {/* ADICIONAR */}
      <div style={{ background: "#1e293b", padding: 12, borderRadius: 12, marginBottom: 15 }}>
        <h2>Adicionar Estoque</h2>

        <input
          placeholder="Nome"
          value={nome}
          onChange={(e) => setNome(e.target.value)}
          style={{ width: "100%", padding: 10, margin: "10px 0", borderRadius: 8 }}
        />

        <input
          placeholder="Quantidade"
          type="number"
          value={qtd}
          onChange={(e) => setQtd(e.target.value)}
          style={{ width: "100%", padding: 10, marginBottom: 10, borderRadius: 8 }}
        />

        <button
          onClick={adicionarProduto}
          style={{ width: "100%", padding: 10, background: "#22c55e", border: "none", borderRadius: 8, color: "white" }}
        >
          Adicionar
        </button>
      </div>

      {/* PEDIDOS */}
      <div style={{ background: "#1e293b", padding: 12, borderRadius: 12, marginBottom: 15 }}>
        <h2>Pedidos</h2>

        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 10, marginTop: 10 }}>
          <button onClick={() => novoPedido("Frango")} style={btn}>Frango</button>
          <button onClick={() => novoPedido("Arroz")} style={btn}>Arroz</button>
          <button onClick={() => novoPedido("Feijão")} style={btn}>Feijão</button>
        </div>
      </div>

      {/* HISTÓRICO */}
      <div style={{ background: "#1e293b", padding: 12, borderRadius: 12 }}>
        <h2>Histórico</h2>

        {pedidos.map((p) => (
          <div key={p.id} style={{ borderBottom: "1px solid #334155", padding: 6 }}>
            {p.prato} - R$ {p.valor} ({p.pagamento})
          </div>
        ))}
      </div>

    </div>
  );
}

const btn = {
  padding: 10,
  background: "#22c55e",
  border: "none",
  borderRadius: 8,
  color: "white"
};
