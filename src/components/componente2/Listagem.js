import { useState, useEffect } from "react";
// a gente importou o useState e o useEffect, o useState nos permite manuseiar o estado dos componente, ou seja, os dados. o useEffect vai realizar uma ação  apartir de uma ação nossa, mas no nosso caso ele vai servir parar carregar a api uma unica vez
import './Listagem.css';

import Card from "../componente1/Card";

export default function Listagem() {
  const [roupas, setRoupas] = useState([]); // vai nos permitir coletar dados da api
  const [erro, setErro] = useState(null); //vai nos permitir exibir o erro na tela
  useEffect(() => {
    fetch("https://fakestoreapi.com/products")
      .then((res) => {
        if (!res.ok) {
          //res.ok retorna um valor booleano caso uma requisição foi bem sucedida ou n
          throw new Error(`${res.status}`); //vai parar e ir pro catch
        }
        return res.json();
      })
      .then((json) => {
        console.log(json);
        setRoupas(json);
      })
      .catch((erro) => {
        setErro(erro.message);
        console.error("Erro:", erro);
      });
  }, []);
  return (
    <>
      {erro ? (
        <h1
          style={{ color: "red" }}
        >{`Erro: ${erro}. Catálogo de produtos não encontrado.`}</h1>
      ) : roupas.length === 0 ? (
        <h1>Carregando...</h1>
      ) : (
        <div>
          <div
            className="produto-container"
          
          >
            {roupas.map((roupa) => (
              <Card key={roupa.id} item={roupa} />
            ))}
          </div>
        </div>
      )}
    </>
  ); // Cada elemento q a variavel roupa assumir vai passar como uma prop para o componente
}
