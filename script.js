// JavaScript
console.log('Hello world!');

const drawButton = document.querySelector('#drawButton');
const resultDisplay = document.querySelector('#resultDisplay');

// 食べ物を配列で管理
const foods = [
    { name: '🍜ラーメン', class: 'ramen' },
    { name: '🍛カレー', class: 'curry' },
    { name: '🍝パスタ', class: 'pasta' },
    { name: '🍣寿司', class: 'sushi' },
    { name: '🍕ピザ', class: 'pizza' },
    { name: '🍔ハンバーガー', class: 'hamburger' },
    { name: '🥟餃子', class: 'gyoza' },
];

drawButton.addEventListener('click', () => {

    // 既存のクラスを一度全部外す
    const classes = foods.map(food => food.class);
    document.body.classList.remove(...classes);

    // ランダムにインデックスを取得
    const randomIndex = Math.floor(Math.random() * foods.length);

    // 選ばれた食べ物
    const selected = foods[randomIndex];

    // 表示
    resultDisplay.textContent = selected.name;

    // 背景用クラス追加
    document.body.classList.add(selected.class);
});