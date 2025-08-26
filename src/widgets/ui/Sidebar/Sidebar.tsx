import logo from "../../../../public/logo.png"
import "./Sidebar.css"
const SIDEBAR_LIST = [
  { id: 1, name: "Онлайн Чат", href: "#", logo: "chat_bubble.svg" },
  { id: 2, name: "Мои ученики", href: "#", logo: "fi-rr-user.svg" },
  { id: 3, name: "Домашка", href: "#", logo: "House.svg" },
  { id: 4, name: "Курсы", href: "#", logo: "open_book.svg" },
  { id: 5, name: "Перерыв", href: "#", logo: "clock.svg" },
  { id: 6, name: "Финансы", href: "#", logo: "Currency.svg" },
  { id: 7, name: "Статистика", href: "#", logo: "growth_graph.svg" },
  { id: 8, name: "Обучение", href: "#", logo: "mortarboard.svg" },
  { id: 9, name: "Тест видеосвязи", href: "#", logo: "monitor.svg" },
]

export default function Sidebar() {
  return (
    <div className='sidebar'>
      <div className="logo">
        <img src={logo} alt="logo" />
      </div>
      <div className="sidebar--list">
        {SIDEBAR_LIST.map(item => (
          <div className="sidebar--item" key={item.id}>
            <a href={item.href}>
              <img width={24} src={`assets/svg/${item.logo}`} alt={item.name} />
              <span>{item.name}</span>
            </a>
          </div>
        ))}
      </div>
    </div>
  )
}
