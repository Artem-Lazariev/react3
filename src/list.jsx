export function List({ friends }) {
    const items = Array.isArray(friends) ? friends : [];

    return (
        <div>
            <h1>Friends List</h1>
            <ul>
                {items.map(({ id, name, isOnline }) => (
                    <li key={id}>
                        <p>
                            <strong>{name}</strong> (ID: {id}) - {isOnline ? 'Online' : 'Offline'}
                        </p>
                    </li>
                ))}
            </ul>
        </div>
    );
}
