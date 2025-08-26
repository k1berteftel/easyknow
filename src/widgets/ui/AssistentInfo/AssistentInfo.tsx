import assistent from "../../../../public/assets/assistent.png"
import "./AssistentInfo.css"
export default function AssistentInfo({personType}:{personType:string}) {
  return (
    <section className='assistent--info'>
      <div className="bg">
        <img src={assistent} alt="assistent" />
      </div>
      {personType === "teacher" && (
        <div className="assistent--info--content">
          <h2>Добрый день, Юлия!</h2>
          <p>Это ваш учительский кабинет. Место, где вы создаете уроки, обучаете и вдохновляете учеников. Приступайте!</p>
        </div>
      )}
      {personType === "student" && (
        <div className="assistent--info--content">
          <h2>Добрый день, Юлия!</h2>
          <div className="progress-bar"><div className="progres"></div></div>
          <p>До следующего уровня: 450/500</p>
        </div>
      )}
      {personType === "admin" && (
        <div className="assistent--info--content">
          <h2>Добрый день, Юлия!</h2>
          <p>Здесь вы эффективно управляете обучением учеников и работой учителей. Успешной работы! </p>
        </div>
      )}
    </section>
  )
}
