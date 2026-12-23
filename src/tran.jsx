export function Tran({ datat }) {
    const items = Array.isArray(datat) ? datat : [];

    return (
        <div>
            <h1>Transactions</h1>
            <ul>
                {items.map(({ id, type, amount, currency }) => (
                    <li key={id}>
                        <p>
                            <strong>{type}</strong> — {amount} {currency}
                        </p>
                    </li>
                ))}
            </ul>
        </div>
    );
}
