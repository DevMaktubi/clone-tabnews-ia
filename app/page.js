import Confete from "./components/Confete";

// O total muda devagar: servimos a página estática e regeneramos em
// segundo plano a cada 60s (ISR), em vez de bloquear toda requisição
// esperando a API do TabNews.
export const revalidate = 60;

async function buscarTotalDeConteudos() {
  try {
    const resposta = await fetch(
      "https://www.tabnews.com.br/api/v1/contents?page=1&per_page=1&strategy=new",
      { next: { revalidate: 60 }, signal: AbortSignal.timeout(3000) },
    );
    if (!resposta.ok) return null;
    const cabecalho = resposta.headers.get("x-pagination-total-rows");
    if (cabecalho === null) return null;
    const total = Number(cabecalho);
    return Number.isFinite(total) ? total : null;
  } catch {
    return null;
  }
}

export default async function Home() {
  const total = await buscarTotalDeConteudos();

  return (
    <main>
      <Confete />
      <h1>Em Construção</h1>
      <p>
        Estamos neste exato momento reconstruindo o TabNews, um lugar na
        internet para quem trabalha com tecnologias e precisa consumir conteúdos
        com valor concreto
      </p>
      <p className="total">
        {total !== null
          ? `${total.toLocaleString("pt-BR")} conteúdos publicados no TabNews`
          : "Não foi possível obter o total de conteúdos publicados agora."}
      </p>
      <a
        href="https://www.tabnews.com.br"
        target="_blank"
        rel="noopener noreferrer"
      >
        Acesse o TabNews oficial
      </a>
    </main>
  );
}
