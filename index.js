// 1 - C writable

// 2
let sum = 0;
for (let i = 1; i <= 50; i++) {
    sum += i;
}
console.log('Сумма 1 до 50:', sum);

// 3
function getAllCities(countriesObject) {
    return Object.values(countriesObject).flat().join(', ');
}

const countries = {
    usa: ['Нью-Йорк', 'Лос-Анджелес', 'Чикаго'],
    germany: ['Берлин', 'Мюнхен', 'Гамбург'],
    russia: ['Москва', 'Санкт-Петербург', 'Казань'],
    belarus: ['Минск','Брест','Гомель']
};

const result = getAllCities(countries);
console.log('Все города:', result);

// 4
const items = [
    { category: 'transport', value: 160 },
    { category: 'food', value: 77 },
    { category: 'entertainment', value: 331 },
    { category: 'transport', value: 178 },
    { category: 'food', value: 110 },
    { category: 'food', value: 85 },
];

const sums = items.reduce((acc, item) => { acc[item.category] = (acc[item.category],  0) + item.value;
    return acc;
}, {});

console.log(sums);