import fs from 'fs';
import path from 'path';

async function addDummyData() {
    try {
        const formData1 = new FormData();
        const file1 = fs.readFileSync('../frontend/src/assets/food_1.png');
        const blob1 = new Blob([file1], { type: 'image/png' });
        formData1.append('name', 'Dummy Greek Salad');
        formData1.append('description', 'A delicious dummy greek salad for testing.');
        formData1.append('price', '12');
        formData1.append('category', 'Salad');
        formData1.append('image', blob1, 'food_1.png');

        const res1 = await fetch('http://localhost:4000/api/food/add', {
            method: 'POST',
            body: formData1
        });
        const data1 = await res1.json();
        console.log('Food 1 added:', data1);

        const formData2 = new FormData();
        const file2 = fs.readFileSync('../frontend/src/assets/food_2.png');
        const blob2 = new Blob([file2], { type: 'image/png' });
        formData2.append('name', 'Dummy Vegan Salad');
        formData2.append('description', 'A tasty dummy vegan salad.');
        formData2.append('price', '15');
        formData2.append('category', 'Salad');
        formData2.append('image', blob2, 'food_2.png');

        const res2 = await fetch('http://localhost:4000/api/food/add', {
            method: 'POST',
            body: formData2
        });
        const data2 = await res2.json();
        console.log('Food 2 added:', data2);

    } catch (e) {
        console.error('Failed to add dummy data', e);
    }
}

addDummyData();
