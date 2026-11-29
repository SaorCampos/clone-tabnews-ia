import Confetti from "./confetti";

// ISR: a página é servida estática e regenerada em segundo plano a cada 60s,
// em vez de bloquear cada requisição esperando a API do TabNews.
export const revalidate = 60;

const TABNEWS_URL = "https://www.tabnews.com.br";

async function getTotalContents() {
  try {
    const response = await fetch(
      `${TABNEWS_URL}/api/v1/contents?per_page=1&strategy=new`,
      {
        next: { revalidate: 60 },
        // Evita que uma API lenta segure a renderização indefinidamente.
        signal: AbortSignal.timeout(3000),
      },
    );

    if (!response.ok) return null;

    const total = Number(response.headers.get("x-pagination-total-rows"));
    return Number.isFinite(total) ? total : null;
  } catch {
    return null;
  }
}

export default async function Home() {
  const totalContents = await getTotalContents();

  return (
    <main>
      <Confetti />
      <h1>Em construção</h1>
      <p className="message">
        Estamos nesse exato momento reconstruindo o TabNews, um lugar na
        internet para quem trabalha com tecnologia e precisa consumir conteúdos
        de valor concreto
      </p>
      <p className="total">
        {totalContents === null
          ? "Não foi possível carregar o total de conteúdos publicados no TabNews."
          : `${totalContents.toLocaleString("pt-BR")} conteúdos publicados no TabNews`}
      </p>
      <a href={TABNEWS_URL} target="_blank" rel="noopener noreferrer">
        Acesse o TabNews oficial
      </a>
    </main>
  );
}
