const CATEGORIES = [
    { value: '', label: 'Любая' },
    { value: 'wisdom', label: 'Мудрость' },
    { value: 'life', label: 'Жизнь' },
    { value: 'love', label: 'Любовь' },
    { value: 'humor', label: 'Юмор' },
    { value: 'success', label: 'Успех' },
    { value: 'courage', label: 'Смелость' },
    { value: 'happiness', label: 'Счастье' },
];

function CategorySelect({ value, onChange }) {
    return (
        <label style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            Категория:
            <select
                value={value}
                onChange={(e) => onChange(e.target.value)}>
                {CATEGORIES.map((item) => (
                <option key={item.value} value={item.value}>
                    {item.label}
                </option>
                ))}
            </select>
        </label>
    );
}

export default CategorySelect;