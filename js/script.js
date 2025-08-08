const menu = document.querySelector('#menu');

const lists = [
    {
        name: '諏訪湖定食',
        img: 'menu1.jpg',
        price: 520,
    },
    {
        name: '信州そば',
        img: 'menu2.jpg',
        price: 330,
    },
    {
        name: '信州カレー',
        img: 'menu3.jpg',
        price: 330
    },
];

for(let i = 0; i < lists.length; i++){
    const {name, img, price} = lists[i];
    const content = `<div><img src="img/${img}" alt=""><h2>${name}</h2><p>${price}円</p></div>`;
    menu.insertAdjacentHTML('beforeend', content);
}
