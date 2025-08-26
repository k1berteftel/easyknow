import AssistentInfo from '../AssistentInfo/AssistentInfo'
import CabinetInfo from '../CabinetInfo/CabinetInfo'
import Ribbon from '../Ribbon/Ribbon'
import Schedule from '../Schedule/Schedule'
import Sidebar from '../Sidebar/Sidebar'
import "./Personal.css"
export default function Personal({personType}:{personType:string}) {
  return (
    <div className='personal-account'>
      <Sidebar />
      <div className="personal-account--content">
        <div className="personal-account--header">
          <div className="empty"></div>
          <h2>Ваш аккаунт</h2>

          <div className="logo-user">
            Ф
          </div>


        </div>
        <Ribbon />
        <AssistentInfo personType={personType} />
        <CabinetInfo personType={personType} />
        <Schedule />
      </div>
    </div>
  )
}
