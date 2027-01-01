function formatCommittedCapital(amountMinorUnits, currency) {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency,
  }).format(amountMinorUnits / 100);
}

export default function FundTable({ funds, onPrint}) {
  return (
    <>
    <table>
      <caption>Fund overview</caption>
      <thead>
        <tr>
          <th scope="col">Fund</th>
          <th scope="col">Vintage</th>
          <th scope="col">Committed capital</th>
          <th scope="col">Status</th>
        </tr>
      </thead>
      <tbody>
        {funds.map((fund) => (
          <tr key={fund.id}>
            <th scope="row">{fund.name}</th>
            <td>{fund.vintage}</td>
            <td>
              {formatCommittedCapital(
                fund.committedMinorUnits,
                fund.currency,
              )}
            </td>
            <td>{fund.status}</td>
          </tr>
        ))}
      </tbody>
    </table>
    <button onClick = {onPrint}>Print</button>
    </>
    
  );
}
