const fetchBtn = document.getElementById('fetchBtn');
    const userInfo = document.getElementById('userInfo');
    const loading = document.getElementById('loading');
    const errorDiv = document.getElementById('error');

    fetchBtn.addEventListener('click', getUserData);

    function getUserData() {
    userInfo.innerHTML = ''; // очистка перед новим запитом
    userInfo.style.display = 'none';
    errorDiv.style.display = 'none';
    loading.style.display = 'block';

    fetch('https://randomuser.me/api/?results=6')
        .then(response => {
            if (!response.ok) {
                throw new Error('Помилка мережі');
            }
            return response.json();
        })
        .then(data => {
            data.results.forEach(user => {
                displayUserData(user);
            });
            loading.style.display = 'none';
            userInfo.style.display = 'grid'; // щоб включилась сітка
        })
        .catch(error => {
            loading.style.display = 'none';
            errorDiv.textContent = 'Помилка завантаження даних: ' + error.message;
            errorDiv.style.display = 'block';
            console.error('Помилка:', error);
    });
}

function displayUserData(user) {
    const html = `
        <div class="user-card">
            <img src="${user.picture.large}" alt="User Photo" class="user-photo">
            
            <div class="info-item">
                <div class="info-label">Країна</div>
                <div class="info-value">${user.location.country}</div>
            </div>

            <div class="info-item">
                <div class="info-label">Поштовий індекс</div>
                <div class="info-value">${user.location.postcode}</div>
            </div>

            <div class="info-item">
                <div class="info-label">Телефон</div>
                <div class="info-value">${user.cell}</div>
            </div>

            <div class="info-item">
                <div class="info-label">Координати</div>
                <div class="info-value">
                    Широта: ${user.location.coordinates.latitude}, Довгота: ${user.location.coordinates.longitude}
                </div>
            </div>
        </div>
    `;

    userInfo.insertAdjacentHTML('beforeend', html);
}