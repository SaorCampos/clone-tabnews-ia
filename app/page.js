const names = ["Saor", "Raquel", "Perseu", "Pandora", "Beowulf"];

export default function Home() {
  return (
    <ul>
      {names.map((name) => (
        <li key={name}>{name}</li>
      ))}
    </ul>
  );
}
