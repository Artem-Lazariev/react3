export function Stat({ data }) {
    if (!Array.isArray(data)) return null;

    return (
        <div>
            <h1>Upload Stats</h1>
            <ul>
                {data.map(({ id, label, percentage }) => (
                    <li key={id}>
                        <p>
                            <strong>{label}</strong> — {percentage}%
                        </p>
                    </li>
                ))}
            </ul>
        </div>
    );
}
