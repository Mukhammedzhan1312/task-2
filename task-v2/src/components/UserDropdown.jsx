// src/components/UserDropdown.jsx
export default function UserDropdown() {
  return (
    <div className="user-dropdown active">
      <div className="dropdown-header">
        <img src="https://randomuser.me/api/portraits/men/32.jpg" alt="" className="dropdown-avatar" />
        <div>
          <strong>Алексей Иванов</strong>
          <p>Premium до 18 мар 2026</p>
        </div>
      </div>
      <div className="dropdown-links">
        <a href="/profile"><i className="fas fa-user"></i> Личный кабинет</a>
        <a href="/profile#saved"><i className="fas fa-bookmark"></i> Сохранённое</a>
        <a href="/profile#subscription"><i className="fas fa-crown"></i> Подписка</a>
        <a href="/settings"><i className="fas fa-cog"></i> Настройки</a>
        <hr />
        <a href="/login" className="logout"><i className="fas fa-sign-out-alt"></i> Выйти</a>
      </div>
    </div>
  )
}