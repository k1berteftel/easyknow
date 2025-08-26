import "./Schedule.css"


const SCHEDULE = [
  {
    time: "8:00",
    days: ["event", "", "", "", "event", "", ""]
  },
  {
    time: "9:00",
    days: ["", "", "", "", "", "", ""]
  },
  {
    time: "10:00",
    days: ["", "", "event", "event", "", "", ""]
  },
  {
    time: "11:00",
    days: ["", "", "event", "", "", "", ""]
  },
  {
    time: "12:00",
    days: ["", "", "", "", "", "event", ""]
  },
  {
    time: "13:00",
    days: ["", "", "", "", "", "", ""]
  }
]
export default function Schedule() {

  return (
    <section className='schedule'>
      <table>
        <thead>
          <tr>
            <th></th>
            <th>ПН</th>
            <th>ВТ</th>
            <th>СР</th>
            <th>ЧТ</th>
            <th>ПТ</th>
            <th>СБ</th>
            <th>ВС</th>
          </tr>
        </thead>
        <tbody>
          {SCHEDULE.map((item, i) => (
            <tr key={i}>
              <td>{item.time}</td>
              {item.days.map((day, i) => (
                <td key={i}>{day === "event" && <div className='event--wrapper'><div className='event'></div></div> }</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </section>
  )
}
