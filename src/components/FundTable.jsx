import './FundTable.css';

function formatCommittedCapital(amountMinorUnits, currency) {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency,
  }).format(amountMinorUnits / 100);
}

export default function FundTable({ funds, onPrint}) {
  return (
    <div className="fund-table-wrap">
      <div className="fund-table-toolbar">
        <p className="fund-table-summary">{funds.length} funds in portfolio</p>
        <button className="print-button" type="button" onClick={onPrint}>
          Print table
        </button>
      </div>
      <div className="fund-table-scroll">
        <table className="fund-table">
          <caption className="visually-hidden">Fund overview</caption>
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
                <td className="fund-capital">
                  {formatCommittedCapital(
                    fund.committedMinorUnits,
                    fund.currency,
                  )}
                </td>
                <td>
                  <span
                    className={`fund-status fund-status--${fund.status.toLowerCase()}`}
                  >
                    {fund.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
