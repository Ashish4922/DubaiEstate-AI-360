import React from 'react';
import './Transactions.css';

export default function TransactionTable({ items = [] }) {
  const formatAED = (value) => {
    if (value === null || value === undefined) return '-';
    return `AED ${Number(value).toLocaleString(undefined, {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    })}`;
  };

  const formatDate = (dateStr) => {
    if (!dateStr) return '-';
    // Format "2026-01-01 16:21:33" cleanly
    return dateStr;
  };

  return (
    <div className="table-responsive-container">
      <table className="transactions-table">
        <thead>
          <tr>
            <th>Transaction ID</th>
            <th>Date &amp; Time</th>
            <th>Community / Area</th>
            <th>Classification</th>
            <th>Subtype</th>
            <th>Value (AED)</th>
            <th>Area (m²)</th>
            <th>Procedure</th>
          </tr>
        </thead>
        <tbody>
          {items.map((tx) => (
            <tr key={tx.transaction_number}>
              <td className="tx-id">
                <code>{tx.transaction_number}</code>
              </td>
              <td className="tx-date">{formatDate(tx.instance_date)}</td>
              <td className="tx-area">
                <strong>{tx.area_en || '-'}</strong>
              </td>
              <td>
                <span className={`pill-type pill-${(tx.prop_type_en || '').toLowerCase()}`}>
                  {tx.prop_type_en || '-'}
                </span>
              </td>
              <td className="tx-subtype">{tx.prop_sb_type_en || '-'}</td>
              <td className="tx-value">{formatAED(tx.trans_value)}</td>
              <td className="tx-area-sqm">
                {tx.procedure_area ? `${tx.procedure_area.toLocaleString()} m²` : '-'}
              </td>
              <td className="tx-procedure">{tx.procedure_en || '-'}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
