export async function getData() {
    let list = ["user","friends","data","tran"]
    const data = await Promise.all(
        list.map(async (item) => {
            const res = await fetch(`./json/${item}.json`);
            if (!res.ok) {
                throw new Error(`Failed to load ${item}.json: ${res.status}`);
            }
            return res.json();
        })
    );
    return data;
}
