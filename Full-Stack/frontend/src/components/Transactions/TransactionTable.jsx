import React from 'react';
import './Transactions.css';

/**
 * Format currency in UAE Dirhams (AED) with two decimal places.
 * Does not mutate underlying value.
 */
export function formatCurrencyAED(value) {
  if (value === null || value === undefined || value === '') return '-';
  const num = Number(value);
  if (isNaN(num)) return '-';
  return `AED ${num.toLocaleString(undefined, {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`;
}

/**
 * Format date consistently (YYYY-MM-DD or readable timestamp).
 */
export function formatDateTime(dateStr) {
  if (!dateStr || typeof dateStr !== 'string') return '-';
  const trimmed = dateStr.trim();
  return trimmed || '-';
}

export default function TransactionTable({ items = [] }) {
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
            <th>Transaction Value</th>
            <th>Property Size</th>
            <th>Procedure</th>
          </tr>
        </thead>
        <tbody>
          {items.map((tx) => {
            const propTypeLower = (tx.prop_type_en || '').toLowerCase();
            const badgeClass =
              propTypeLower === 'unit'
                ? 'pill-unit'
                : propTypeLower === 'building'
                ? 'pill-building'
                : propTypeLower === 'land'
                ? 'pill-land'
                : 'pill-default';

            return (
              <tr key={tx.transaction_number || Math.random()}>
                <td className="tx-id">
                  <code>{tx.transaction_number || '-'}</code>
                </td>
                <td className="tx-date">{formatDateTime(tx.instance_date)}</td>
                <td className="tx-area">
                  <strong>{tx.area_en || '-'}</strong>
                </td>
                <td>
                  <span className={`pill-type ${badgeClass}`}>
                    {tx.prop_type_en || '-'}
                  </span>
                </td>
                <td className="tx-subtype">{tx.prop_sb_type_en || '-'}</td>
                <td className="tx-value">{formatCurrencyAED(tx.trans_value)}</td>
                <td className="tx-area-sqm">
                  {tx.procedure_area !== null && tx.procedure_area !== undefined
                    ? `${Number(tx.procedure_area).toLocaleString(undefined, {
                        maximumFractionDigits: 2,
                      })} m²`
                    : tx.actual_area !== null && tx.actual_area !== undefined
                    ? `${Number(tx.actual_area).toLocaleString(undefined, {
                        maximumFractionDigits: 2,
                      })} m²`
                    : '-'}
                </td>
                <td className="tx-procedure">{tx.procedure_en || '-'}</td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
