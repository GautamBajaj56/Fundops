import { useState } from 'react'; 
import './FundTable.css';

function FundRow({fund}){
  const [status,setStatus] = useState(false)

  return <>
  <tr>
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
                <td>
                  {status ? "Flagged for follow-up" : "Flag for follow-up"}
                </td>
                <td>
                  <button onClick = {()=>setStatus(!status)}>{status ? "Unflag" : "Flag"}</button>
                </td>
              </tr>
  
  </>

}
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
              <th scope = "col">Follow-up status</th>
            </tr>
          </thead>
          <tbody>
            {funds.map((fund) => (
              <FundRow key = {fund.id} fund = {fund}/>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
