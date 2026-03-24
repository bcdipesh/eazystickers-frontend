export default function Price({ currency = '$', price = 0.0 }) {
  return (
    <>
      {currency}
      <span>{price}</span>
    </>
  );
}
