// ==================== КОНФИГУРАЦИЯ ====================
const EDIT_PASSWORD = "12345"; // Пароль для режима редактирования

// ==================== ГЛОБАЛЬНЫЕ ПЕРЕМЕННЫЕ ====================
let isEditMode = false;
let auditoriums = [];

// ==================== ФУНКЦИИ ДЛЯ ЭКРАНА ВЫБОРА ====================

// Выбор режима (просмотр или редактирование)
function selectMode(mode) {
    console.log("Выбран режим:", mode);
    
    if (mode === 'view') {
        // Прямо в режим просмотра БЕЗ ПАРОЛЯ
        showViewMode();
    } else if (mode === 'edit') {
        // Показываем окно ввода пароля ТОЛЬКО для редактирования
        showPasswordModal();
    }
}

// Показать окно ввода пароля
function showPasswordModal() {
    console.log("Показываем окно ввода пароля для редактирования");
    document.getElementById('modeSelectionScreen').style.display = 'none';
    document.getElementById('passwordModal').style.display = 'block';
    document.getElementById('passwordInput').value = '';
    document.getElementById('passwordInput').focus();
    document.getElementById('passwordError').textContent = '';
}

// Вернуться к выбору режима
function goBackToModeSelection() {
    console.log("Возвращаемся к выбору режима");
    document.getElementById('passwordModal').style.display = 'none';
    document.getElementById('modeSelectionScreen').style.display = 'flex';
}

// Показать/скрыть пароль
function togglePasswordVisibility() {
    const input = document.getElementById('passwordInput');
    const icon = input.nextElementSibling.querySelector('i');
    
    if (input.type === 'password') {
        input.type = 'text';
        icon.className = 'fas fa-eye-slash';
    } else {
        input.type = 'password';
        icon.className = 'fas fa-eye';
    }
}

// Проверить пароль
function checkPassword() {
    const password = document.getElementById('passwordInput').value;
    const errorElement = document.getElementById('passwordError');
    
    console.log("Проверяем пароль:", password);
    
    if (password === EDIT_PASSWORD) {
        // Пароль верный - переходим в режим редактирования
        console.log("Пароль верный, переходим в режим редактирования");
        isEditMode = true;
        document.getElementById('passwordModal').style.display = 'none';
        showEditMode();
    } else {
        // Неверный пароль - показываем ошибку БЕЗ ПОДСКАЗКИ
        console.log("Неверный пароль");
        errorElement.textContent = '❌ Неверный пароль!';
        document.getElementById('passwordInput').value = '';
        document.getElementById('passwordInput').focus();
    }
}

// ==================== ПЕРЕКЛЮЧЕНИЕ РЕЖИМОВ ====================

// Показать режим просмотра
function showViewMode() {
    console.log("Включаем режим просмотра");
    isEditMode = false;
    
    // Скрываем все экраны
    document.getElementById('modeSelectionScreen').style.display = 'none';
    document.getElementById('passwordModal').style.display = 'none';
    document.getElementById('editModeApp').style.display = 'none';
    
    // Показываем экран просмотра
    document.getElementById('viewModeApp').style.display = 'block';
    
    // Загружаем данные и обновляем отображение
    loadAuditoriums();
    updateViewDisplay();
    updateStats();
}

// Показать режим редактирования
function showEditMode() {
    console.log("Включаем режим редактирования");
    isEditMode = true;
    
    // Скрываем все экраны
    document.getElementById('modeSelectionScreen').style.display = 'none';
    document.getElementById('passwordModal').style.display = 'none';
    document.getElementById('viewModeApp').style.display = 'none';
    
    // Показываем экран редактирования
    document.getElementById('editModeApp').style.display = 'block';
    
    // Загружаем данные и обновляем отображение
    loadAuditoriums();
    updateEditDisplay();
    updateStats();
}

// Переключиться из просмотра в редактирование
function switchToEditMode() {
    console.log("Переключаемся из просмотра в редактирование");
    showPasswordModal();
}

// Переключиться из редактирования в просмотр
function switchToViewMode() {
    console.log("Переключаемся из редактирования в просмотр");
    showViewMode();
}

// Выйти в главное меню
function logout() {
    console.log("Выходим в главное меню");
    
    // Скрываем все экраны
    document.getElementById('viewModeApp').style.display = 'none';
    document.getElementById('editModeApp').style.display = 'none';
    document.getElementById('passwordModal').style.display = 'none';
    
    // Показываем экран выбора режима
    document.getElementById('modeSelectionScreen').style.display = 'flex';
}

// ==================== УПРАВЛЕНИЕ АУДИТОРИЯМИ ====================

// Загрузить данные из LocalStorage или создать начальные
function loadAuditoriums() {
    const saved = localStorage.getItem('auditoriums');
    if (saved) {
        auditoriums = JSON.parse(saved);
        console.log("Загружены аудитории из LocalStorage:", auditoriums.length);
    } else {
        // Создаем начальные данные
        auditoriums = [
            {
                id: 1,
                number: "101",
                name: "Главная лекционная",
                type: "lecture",
                capacity: 150,
                equipment: ["projector", "whiteboard", "sound", "aircon"],
                schedule: ["9:00-10:30 - Математика (Иванов А.А.)", "11:00-12:30 - Физика (Петрова С.И.)"],
                notes: "Аудитория с акустической системой",
                isBusy: true,
                lastUpdated: new Date().toISOString()
            },
            {
                id: 2,
                number: "202",
                name: "Лаборатория физики",
                type: "lab",
                capacity: 25,
                equipment: ["computers", "projector", "whiteboard"],
                schedule: ["10:00-11:30 - Лабораторная работа"],
                notes: "Оснащена современным оборудованием",
                isBusy: false,
                lastUpdated: new Date().toISOString()
            },
            {
                id: 3,
                number: "305",
                name: "Компьютерный класс",
                type: "computer",
                capacity: 30,
                equipment: ["computers", "projector", "wi-fi", "aircon"],
                schedule: ["14:00-15:30 - Программирование (Сидоров В.В.)"],
                notes: "30 компьютеров с лицензионным ПО",
                isBusy: true,
                lastUpdated: new Date().toISOString()
            }
        ];
        saveAuditoriums();
        console.log("Созданы начальные аудитории:", auditoriums.length);
    }
}

// Сохранить данные в LocalStorage
function saveAuditoriums() {
    localStorage.setItem('auditoriums', JSON.stringify(auditoriums));
    updateStats();
    console.log("Аудитории сохранены в LocalStorage");
}

// Обновить отображение в режиме просмотра
function updateViewDisplay() {
    const grid = document.getElementById('auditoriumsGrid');
    if (!grid) return;
    
    // Фильтруем
    const typeFilter = document.getElementById('typeFilter')?.value || 'all';
    const statusFilter = document.getElementById('statusFilter')?.value || 'all';
    
    const filtered = auditoriums.filter(aud => {
        const typeMatch = typeFilter === 'all' || aud.type === typeFilter;
        const statusMatch = statusFilter === 'all' || 
                          (statusFilter === 'busy' && aud.isBusy) ||
                          (statusFilter === 'free' && !aud.isBusy);
        return typeMatch && statusMatch;
    });
    
    // Отображаем
    grid.innerHTML = filtered.map(aud => createViewCard(aud)).join('');
}

// Обновить отображение в режиме редактирования
function updateEditDisplay() {
    const grid = document.getElementById('auditoriumsGridEdit');
    if (!grid) return;
    
    // Фильтруем
    const typeFilter = document.getElementById('typeFilterEdit')?.value || 'all';
    const statusFilter = document.getElementById('statusFilterEdit')?.value || 'all';
    
    const filtered = auditoriums.filter(aud => {
        const typeMatch = typeFilter === 'all' || aud.type === typeFilter;
        const statusMatch = statusFilter === 'all' || 
                          (statusFilter === 'busy' && aud.isBusy) ||
                          (statusFilter === 'free' && !aud.isBusy);
        return typeMatch && statusMatch;
    });
    
    // Отображаем
    grid.innerHTML = filtered.map(aud => createEditCard(aud)).join('');
}

// Создать карточку для режима просмотра
function createViewCard(auditorium) {
    return `
        <div class="auditorium-card ${auditorium.isBusy ? 'busy' : 'free'}">
            <div class="card-header">
                <div>
                    <div class="room-number">Ауд. ${auditorium.number}</div>
                    ${auditorium.name ? `<div class="room-name">${auditorium.name}</div>` : ''}
                </div>
                <span class="status-badge ${auditorium.isBusy ? 'status-busy' : 'status-free'}">
                    ${auditorium.isBusy ? 'Занята' : 'Свободна'}
                </span>
            </div>
            
            <div class="room-type">${getTypeLabel(auditorium.type)}</div>
            
            <div class="capacity">
                <i class="fas fa-users"></i>
                <span>Вместимость: ${auditorium.capacity} чел.</span>
            </div>
            
            ${auditorium.equipment && auditorium.equipment.length > 0 ? `
                <div class="equipment-list">
                    <strong><i class="fas fa-tools"></i> Оборудование:</strong>
                    ${auditorium.equipment.map(eq => 
                        `<span class="equipment-item">${getEquipmentLabel(eq)}</span>`
                    ).join('')}
                </div>
            ` : ''}
            
            ${auditorium.schedule && auditorium.schedule.length > 0 ? `
                <div class="schedule">
                    <strong><i class="far fa-clock"></i> Расписание:</strong>
                    ${auditorium.schedule.map(item => 
                        `<div class="schedule-item">${item}</div>`
                    ).join('')}
                </div>
            ` : ''}
            
            ${auditorium.notes ? `
                <div class="notes">
                    <strong><i class="far fa-sticky-note"></i> Заметки:</strong>
                    <p>${auditorium.notes}</p>
                </div>
            ` : ''}
        </div>
    `;
}

// Создать карточку для режима редактирования
function createEditCard(auditorium) {
    return `
        <div class="auditorium-card ${auditorium.isBusy ? 'busy' : 'free'}">
            <div class="card-header">
                <div>
                    <div class="room-number">
                        Ауд. ${auditorium.number}
                        <button class="edit-btn-small" onclick="editField(${auditorium.id}, 'number')" title="Изменить номер">
                            <i class="fas fa-pencil-alt"></i>
                        </button>
                    </div>
                    ${auditorium.name ? `
                        <div class="room-name">
                            ${auditorium.name}
                            <button class="edit-btn-small" onclick="editField(${auditorium.id}, 'name')" title="Изменить название">
                                <i class="fas fa-pencil-alt"></i>
                            </button>
                        </div>
                    ` : `
                        <div>
                            <button class="btn btn-small" onclick="editField(${auditorium.id}, 'name')">
                                <i class="fas fa-plus"></i> Добавить название
                            </button>
                        </div>
                    `}
                </div>
                <span class="status-badge ${auditorium.isBusy ? 'status-busy' : 'status-free'}">
                    ${auditorium.isBusy ? 'Занята' : 'Свободна'}
                    <button class="edit-btn-small" onclick="toggleStatus(${auditorium.id})" title="Изменить статус">
                        <i class="fas fa-sync-alt"></i>
                    </button>
                </span>
            </div>
            
            <div class="room-type">
                ${getTypeLabel(auditorium.type)}
                <button class="edit-btn-small" onclick="editField(${auditorium.id}, 'type')" title="Изменить тип">
                    <i class="fas fa-pencil-alt"></i>
                </button>
            </div>
            
            <div class="capacity">
                <i class="fas fa-users"></i>
                <span>Вместимость: ${auditorium.capacity} чел.</span>
                <button class="edit-btn-small" onclick="editField(${auditorium.id}, 'capacity')" title="Изменить вместимость">
                    <i class="fas fa-pencil-alt"></i>
                </button>
            </div>
            
            ${auditorium.equipment && auditorium.equipment.length > 0 ? `
                <div class="equipment-list">
                    <strong><i class="fas fa-tools"></i> Оборудование:</strong>
                    ${auditorium.equipment.map((eq, index) => `
                        <span class="equipment-item">
                            ${getEquipmentLabel(eq)}
                            <button class="delete-btn-small" onclick="removeEquipment(${auditorium.id}, ${index})" title="Удалить">
                                <i class="fas fa-times"></i>
                            </button>
                        </span>
                    `).join('')}
                    <button class="btn btn-small" onclick="addEquipment(${auditorium.id})">
                        <i class="fas fa-plus"></i> Добавить
                    </button>
                </div>
            ` : `
                <div class="equipment-list">
                    <button class="btn btn-small" onclick="addEquipment(${auditorium.id})">
                        <i class="fas fa-plus"></i> Добавить оборудование
                    </button>
                </div>
            `}
            
            ${auditorium.schedule && auditorium.schedule.length > 0 ? `
                <div class="schedule">
                    <strong><i class="far fa-clock"></i> Расписание:</strong>
                    ${auditorium.schedule.map((item, index) => `
                        <div class="schedule-item">
                            ${item}
                            <button class="delete-btn-small" onclick="removeScheduleItem(${auditorium.id}, ${index})" title="Удалить">
                                <i class="fas fa-times"></i>
                            </button>
                            <button class="edit-btn-small" onclick="editScheduleItem(${auditorium.id}, ${index})" title="Изменить">
                                <i class="fas fa-pencil-alt"></i>
                            </button>
                        </div>
                    `).join('')}
                    <button class="btn btn-small" onclick="addScheduleItem(${auditorium.id})">
                        <i class="fas fa-plus"></i> Добавить занятие
                    </button>
                </div>
            ` : `
                <div class="schedule">
                    <button class="btn btn-small" onclick="addScheduleItem(${auditorium.id})">
                        <i class="fas fa-plus"></i> Добавить расписание
                    </button>
                </div>
            `}
            
            ${auditorium.notes ? `
                <div class="notes">
                    <strong><i class="far fa-sticky-note"></i> Заметки:</strong>
                    <p>${auditorium.notes}</p>
                    <button class="edit-btn-small" onclick="editField(${auditorium.id}, 'notes')" title="Изменить заметки">
                        <i class="fas fa-pencil-alt"></i>
                    </button>
                </div>
            ` : `
                <div class="notes">
                    <button class="btn btn-small" onclick="editField(${auditorium.id}, 'notes')">
                        <i class="fas fa-plus"></i> Добавить заметки
                    </button>
                </div>
            `}
            
            <div class="card-actions">
                <button class="btn btn-delete" onclick="deleteAuditorium(${auditorium.id})">
                    <i class="fas fa-trash"></i> Удалить аудиторию
                </button>
            </div>
        </div>
    `;
}

// ==================== ФУНКЦИИ РЕДАКТИРОВАНИЯ ====================

// Редактировать поле
function editField(id, field) {
    const auditorium = auditoriums.find(a => a.id === id);
    if (!auditorium) return;
    
    const currentValue = auditorium[field];
    let newValue;
    
    if (field === 'type') {
        newValue = prompt(`Изменить тип аудитории "${auditorium.number}":\n\nlecture - Лекционная\nlab - Лабораторная\nseminar - Семинарская\ncomputer - Компьютерный класс`, currentValue || 'lecture');
    } else if (field === 'capacity') {
        newValue = parseInt(prompt(`Изменить вместимость аудитории "${auditorium.number}":`, currentValue || 30));
        if (isNaN(newValue)) return;
    } else {
        newValue = prompt(`Изменить ${getFieldLabel(field)} аудитории "${auditorium.number}":`, currentValue || '');
    }
    
    if (newValue !== null && newValue !== undefined) {
        if (field === 'capacity') {
            auditorium[field] = parseInt(newValue);
        } else {
            auditorium[field] = newValue;
        }
        auditorium.lastUpdated = new Date().toISOString();
        saveAuditoriums();
        updateEditDisplay();
        showNotification(`${getFieldLabel(field)} обновлено`, 'success');
    }
}

// Изменить статус занятости
function toggleStatus(id) {
    const auditorium = auditoriums.find(a => a.id === id);
    if (auditorium) {
        auditorium.isBusy = !auditorium.isBusy;
        auditorium.lastUpdated = new Date().toISOString();
        saveAuditoriums();
        updateEditDisplay();
        showNotification(`Статус аудитории ${auditorium.number} изменен`, 'success');
    }
}

// Добавить оборудование
function addEquipment(id) {
    const auditorium = auditoriums.find(a => a.id === id);
    if (!auditorium) return;
    
    const equipmentList = [
        'projector - Проектор',
        'whiteboard - Маркерная доска',
        'computers - Компьютеры',
        'sound - Звуковая система',
        'mic - Микрофон',
        'wi-fi - Wi-Fi',
        'aircon - Кондиционер',
        'webcam - Веб-камера'
    ].join('\n');
    
    const newEquipment = prompt(`Добавить оборудование для аудитории ${auditorium.number}:\n\n${equipmentList}\n\nВведите название оборудования:`, 'projector');
    if (newEquipment && newEquipment.trim()) {
        if (!auditorium.equipment) auditorium.equipment = [];
        auditorium.equipment.push(newEquipment.trim());
        auditorium.lastUpdated = new Date().toISOString();
        saveAuditoriums();
        updateEditDisplay();
        showNotification(`Оборудование добавлено`, 'success');
    }
}

// Удалить оборудование
function removeEquipment(id, index) {
    const auditorium = auditoriums.find(a => a.id === id);
    if (auditorium && auditorium.equipment && auditorium.equipment[index]) {
        auditorium.equipment.splice(index, 1);
        auditorium.lastUpdated = new Date().toISOString();
        saveAuditoriums();
        updateEditDisplay();
        showNotification(`Оборудование удалено`, 'success');
    }
}

// Редактировать занятие
function editScheduleItem(id, index) {
    const auditorium = auditoriums.find(a => a.id === id);
    if (auditorium && auditorium.schedule && auditorium.schedule[index]) {
        const newSchedule = prompt('Изменить занятие:', auditorium.schedule[index]);
        if (newSchedule !== null) {
            auditorium.schedule[index] = newSchedule.trim();
            auditorium.lastUpdated = new Date().toISOString();
            saveAuditoriums();
            updateEditDisplay();
            showNotification(`Занятие обновлено`, 'success');
        }
    }
}

// Добавить занятие
function addScheduleItem(id) {
    const auditorium = auditoriums.find(a => a.id === id);
    if (!auditorium) return;
    
    const newSchedule = prompt(`Добавить занятие в аудиторию ${auditorium.number}:\n\nФормат: "9:00-10:30 - Математика (Иванов А.А.)"`, '');
    if (newSchedule && newSchedule.trim()) {
        if (!auditorium.schedule) auditorium.schedule = [];
        auditorium.schedule.push(newSchedule.trim());
        auditorium.isBusy = true;
        auditorium.lastUpdated = new Date().toISOString();
        saveAuditoriums();
        updateEditDisplay();
        showNotification(`Занятие добавлено`, 'success');
    }
}

// Удалить занятие
function removeScheduleItem(id, index) {
    const auditorium = auditoriums.find(a => a.id === id);
    if (auditorium && auditorium.schedule && auditorium.schedule[index]) {
        auditorium.schedule.splice(index, 1);
        if (auditorium.schedule.length === 0) {
            auditorium.isBusy = false;
        }
        auditorium.lastUpdated = new Date().toISOString();
        saveAuditoriums();
        updateEditDisplay();
        showNotification(`Занятие удалено`, 'success');
    }
}

// Удалить аудиторию
function deleteAuditorium(id) {
    if (confirm('Вы уверены, что хотите удалить эту аудиторию?')) {
        auditoriums = auditoriums.filter(a => a.id !== id);
        saveAuditoriums();
        updateEditDisplay();
        updateStats();
        showNotification('Аудитория удалена', 'success');
    }
}

// ==================== МОДАЛЬНОЕ ОКНО ====================

// Открыть модальное окно для добавления новой аудитории
function openAddAuditoriumModal() {
    document.getElementById('modalTitle').textContent = 'Добавить аудиторию';
    document.getElementById('auditoriumForm').reset();
    document.getElementById('auditoriumId').value = '';
    document.getElementById('auditoriumModal').style.display = 'block';
}

// Закрыть модальное окно
function closeModal() {
    document.getElementById('auditoriumModal').style.display = 'none';
}

// Сохранить аудиторию (из модального окна)
function saveAuditorium(event) {
    event.preventDefault();
    
    const id = document.getElementById('auditoriumId').value;
    const number = document.getElementById('roomNumber').value.trim();
    const name = document.getElementById('roomName').value.trim();
    const type = document.getElementById('roomType').value;
    const capacity = parseInt(document.getElementById('capacity').value);
    
    // Расписание
    const scheduleText = document.getElementById('schedule').value;
    const schedule = scheduleText.split('\n')
        .map(line => line.trim())
        .filter(line => line.length > 0);
    
    const notes = document.getElementById('notes').value.trim();
    
    // Оборудование
    const equipment = Array.from(document.querySelectorAll('input[name="equipment"]:checked'))
        .map(checkbox => checkbox.value);
    
    const isBusy = schedule.length > 0;
    
    if (id) {
        // Редактирование существующей
        const index = auditoriums.findIndex(a => a.id === parseInt(id));
        if (index !== -1) {
            auditoriums[index] = {
                ...auditoriums[index],
                number,
                name,
                type,
                capacity,
                equipment,
                schedule,
                notes,
                isBusy,
                lastUpdated: new Date().toISOString()
            };
        }
    } else {
        // Добавление новой
        const newId = auditoriums.length > 0 ? Math.max(...auditoriums.map(a => a.id)) + 1 : 1;
        auditoriums.push({
            id: newId,
            number,
            name,
            type,
            capacity,
            equipment,
            schedule,
            notes,
            isBusy,
            lastUpdated: new Date().toISOString()
        });
    }
    
    saveAuditoriums();
    updateEditDisplay();
    closeModal();
    showNotification('Аудитория сохранена', 'success');
}

// ==================== ВСПОМОГАТЕЛЬНЫЕ ФУНКЦИИ ====================

// Получить русское название типа
function getTypeLabel(type) {
    const labels = {
        lecture: "Лекционная",
        lab: "Лабораторная",
        seminar: "Семинарская",
        computer: "Компьютерный класс"
    };
    return labels[type] || type;
}

// Получить русское название оборудования
function getEquipmentLabel(eq) {
    const labels = {
        projector: "Проектор",
        whiteboard: "Доска",
        computers: "Компьютеры",
        sound: "Звук",
        mic: "Микрофон",
        "wi-fi": "Wi-Fi",
        aircon: "Кондиционер",
        webcam: "Камера"
    };
    return labels[eq] || eq;
}

// Получить название поля
function getFieldLabel(field) {
    const labels = {
        number: "номер",
        name: "название",
        type: "тип",
        capacity: "вместимость",
        notes: "заметки"
    };
    return labels[field] || field;
}

// Обновить статистику
function updateStats() {
    const totalCount = document.getElementById('totalCount');
    const totalCountEdit = document.getElementById('totalCountEdit');
    const lastUpdated = document.getElementById('lastUpdated');
    const lastUpdatedEdit = document.getElementById('lastUpdatedEdit');
    
    if (totalCount) totalCount.textContent = auditoriums.length;
    if (totalCountEdit) totalCountEdit.textContent = auditoriums.length;
    
    const now = new Date();
    const timeString = now.toLocaleString('ru-RU', {
        hour: '2-digit',
        minute: '2-digit',
        day: '2-digit',
        month: '2-digit'
    });
    
    if (lastUpdated) lastUpdated.textContent = timeString;
    if (lastUpdatedEdit) lastUpdatedEdit.textContent = timeString;
}

// Показать уведомление
function showNotification(message, type = 'success') {
    // Удаляем предыдущие уведомления
    const existing = document.querySelector('.notification');
    if (existing) existing.remove();
    
    // Создаем новое уведомление
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.innerHTML = `
        <i class="fas fa-${type === 'success' ? 'check-circle' : 'info-circle'}"></i>
        ${message}
    `;
    
    document.body.appendChild(notification);
    
    // Удаляем через 2 секунды
    setTimeout(() => {
        notification.remove();
    }, 2000);
}

// ==================== ИНИЦИАЛИЗАЦИЯ ====================

// Инициализация при загрузке страницы
document.addEventListener('DOMContentLoaded', function() {
    console.log("Страница загружена");
    
    // Назначаем обработчики для фильтров
    document.getElementById('typeFilter')?.addEventListener('change', updateViewDisplay);
    document.getElementById('statusFilter')?.addEventListener('change', updateViewDisplay);
    document.getElementById('typeFilterEdit')?.addEventListener('change', updateEditDisplay);
    document.getElementById('statusFilterEdit')?.addEventListener('change', updateEditDisplay);
    
    // Кнопка добавления аудитории
    document.getElementById('addAuditorium')?.addEventListener('click', openAddAuditoriumModal);
    
    // Обработка Enter в поле пароля
    document.getElementById('passwordInput')?.addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            checkPassword();
        }
    });
    
    // Закрытие модальных окон при клике вне
    window.addEventListener('click', function(event) {
        const modal = document.getElementById('auditoriumModal');
        if (event.target === modal) {
            closeModal();
        }
    });
    
    console.log("Система готова к работе");
    console.log("Пароль для редактирования:", EDIT_PASSWORD);
});