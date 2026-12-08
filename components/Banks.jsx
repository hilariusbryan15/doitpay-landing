const BANKS = [
  ['bca', 'BCA'], ['bni', 'BNI'], ['mandiri', 'Mandiri'],
  ['bsi', 'BSI'], ['danamon', 'Danamon'], ['agi', 'Artha Graha'],
];

export default function Banks() {
  return (
    <section className="banks" aria-labelledby="banks-title">
      <p id="banks-title">Terhubung ke 100+ bank dan e-wallet, termasuk</p>
      <ul>
        {BANKS.map(([file, name]) => (
          <li key={file}><img src={`/assets/${file}-logo.webp`} alt={name} /></li>
        ))}
      </ul>
    </section>
  );
}
