// Чекаємо, поки весь HTML завантажиться
document.addEventListener('DOMContentLoaded', () => {
    
    // Знаходимо всі інпути з кількістю товарів
    const quantityInputs = document.querySelectorAll('.item-quantity');
    // Знаходимо елемент, де буде виводитись загальна сума
    const totalPriceElement = document.getElementById('total-price');

    // Функція для підрахунку загальної суми
    function calculateTotal() {
        let total = 0;
        
        // Знаходимо всі позиції меню
        const menuItems = document.querySelectorAll('.menu-item');

        // Проходимось по кожній позиції
        menuItems.forEach(item => {
            // Отримуємо ціну з атрибута data-price
            const price = parseFloat(item.getAttribute('data-price'));
            
            // Отримуємо введену кількість (якщо поле порожнє або від'ємне, рахуємо як 0)
            let quantity = parseInt(item.querySelector('.item-quantity').value);
            if (isNaN(quantity) || quantity < 0) {
                quantity = 0;
            }

            // Додаємо до загальної суми
            total += price * quantity;
        });

        // Оновлюємо текст на сторінці
        totalPriceElement.textContent = total;
    }

    // Додаємо слухач подій на кожен інпут
    // Подія 'input' спрацьовує одразу, як тільки змінюється значення
    quantityInputs.forEach(input => {
        input.addEventListener('input', calculateTotal);
    });
});