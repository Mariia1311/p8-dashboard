/**
 * *****************************************************************
 * ПРАКТИЧНА РОБОТА № 8: СТВОРЕННЯ DASHBOARD
 * * Файл: script.js
 * Виправлено: дані JSON вбудовано для роботи без Live Server.
 * *****************************************************************
 */

const activityGrid = document.getElementById('activityGrid');
const switchButtons = document.querySelectorAll('.switch-btn');

// 1. ✅ ВБУДОВАНІ ДАНІ: Замінює fetch для роботи через file://
let dataCache = [
    {
        "title": "Work",
        "timeframes": {
            "daily": { "current": 5, "previous": 7 },
            "weekly": { "current": 32, "previous": 36 },
            "monthly": { "current": 103, "previous": 128 }
        }
    },
    {
        "title": "Play",
        "timeframes": {
            "daily": { "current": 1, "previous": 2 },
            "weekly": { "current": 10, "previous": 8 },
            "monthly": { "current": 23, "previous": 29 }
        }
    },
    {
        "title": "Study",
        "timeframes": {
            "daily": { "current": 0, "previous": 1 },
            "weekly": { "current": 4, "previous": 7 },
            "monthly": { "current": 13, "previous": 19 }
        }
    },
    {
        "title": "Exercise",
        "timeframes": {
            "daily": { "current": 1, "previous": 1 },
            "weekly": { "current": 4, "previous": 5 },
            "monthly": { "current": 11, "previous": 18 }
        }
    },
    {
        "title": "Social",
        "timeframes": {
            "daily": { "current": 1, "previous": 3 },
            "weekly": { "current": 5, "previous": 10 },
            "monthly": { "current": 21, "previous": 23 }
        }
    },
    {
        "title": "Self Care",
        "timeframes": {
            "daily": { "current": 0, "previous": 1 },
            "weekly": { "current": 2, "previous": 2 },
            "monthly": { "current": 7, "previous": 11 }
        }
    }
];
// КІНЕЦЬ ВБУДОВАНИХ ДАНИХ

// 2. Функція для відображення карток активностей
function updateDashboard(timeframe) {
    if (dataCache.length === 0) return;

    const periodMap = {
        'daily': 'Yesterday',
        'weekly': 'Last Week',
        'monthly': 'Last Month'
    };
    const previousText = periodMap[timeframe];

    activityGrid.innerHTML = '';

    // Генерація HTML для кожної активності
    dataCache.forEach(item => {
        const timeData = item.timeframes[timeframe];

        // Визначаємо одиницю виміру (година чи години)
        const currentHours = timeData.current;
        const currentUnit = currentHours === 1 ? 'hr' : 'hrs';

        const previousHours = timeData.previous;

        // Створюємо CSS клас для фону
        const cssClass = item.title.toLowerCase().replace(/\s/g, '-');

        const cardHtml = `
            <div class="activity-card ${cssClass}-bg">
                <div class="card-content">
                    <div class="card-header">
                        <h2 class="activity-title">${item.title}</h2>
                        <button class="options-btn">...</button> 
                    </div>
                    <div class="card-body">
                        <p class="current-time">${currentHours}${currentUnit}</p>
                        <p class="previous-time">${previousText} - ${previousHours}hrs</p>
                    </div>
                </div>
            </div>
        `;

        activityGrid.insertAdjacentHTML('beforeend', cardHtml);
    });

    // Оновлення активного стану кнопок перемикання
    switchButtons.forEach(btn => btn.classList.remove('active'));
    document.querySelector(`[data-timeframe="${timeframe}"]`).classList.add('active');
}


// 3. Обробник подій для перемикачів часу
switchButtons.forEach(button => {
    button.addEventListener('click', () => {
        const timeframe = button.dataset.timeframe;
        updateDashboard(timeframe);
    });
});


// 4. Запуск: Викликаємо функцію одразу, оскільки дані вже є
updateDashboard('weekly');