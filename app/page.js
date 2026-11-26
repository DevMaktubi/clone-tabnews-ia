const nomes = ["Breno", "Clara", "José", "Sandra", "Fabi", "Rosy", "Perseu", "Toshie", "Nana"];

export default function Home() {
  return (
    <ul>
      {nomes.map((nome) => (
        <li key={nome}>{nome}</li>
      ))}
    </ul>
  );
}
