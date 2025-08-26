import "./CabinetInfo.css"
export default function CabinetInfo({ personType }: { personType: string }) {
  return (
    <section className='cabinet--info'>
      {personType === "teacher" && (
        <>
          <div className="plan">
            <div className="date">
              <span>05.08.2025 12:00</span>
              <h3>План:</h3>
            </div>
          </div>
          <div className="balance">
            <h3>Баланс:</h3>
          </div>
          <div className="kpt">
            <h3>КПТ:</h3>
          </div>
        </>

      )
      }
      {personType === "student" && (
        <>
          <div className="work">
            <h3>Следующее занятие</h3>
            <div className="date">
              <h6>Запланировано на:</h6>
              <span>05.08.2025</span>
            </div>
          </div>
          <div className="balance-student">
            <h3>Баланс:</h3>
            <div className="info">
              <p>Баллы - ...</p>
              <p>Уровень - ...</p>
              <p>Достижения - ...</p>
            </div>
          </div>

        </>

      )}
      {personType === "admin" && (
        <>
        <div className="statistics">
          <div className="plan-lessons">
            <h3>План</h3>
          </div>
          <div className="increase-stdents">
            <h3>Прирост учеников</h3>
          </div>
          <div className="total-active-students">
            <h3>Количество активных учеников</h3>
          </div>
          <div className="total-active-teacher">
            <h3>Количество активных учителей</h3>
          </div>
        </div>
          <div className="kpi-admin">
            <h3>KPI</h3>
            <div className="info">
              <p>5%</p>
              <p>10%</p>
              <p>15%</p>
            </div>
          </div>
        </>
      )}
    </section>


  )
}
