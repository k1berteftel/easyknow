import { useState } from 'react';
import { Modal } from '../../shared/ui';
import "./Intro.css"
import { MeshPolygon } from '../../widgets/ui';

type FormState = "auth" | "registration";

interface FormData {
  login: string;
  password: string;
  agreeToTerms: boolean;
  number: string;
  name: string;
}

export default function Intro() {
  const [formState, setFormState] = useState<FormState>("auth");
  const [formData, setFormData] = useState<FormData>({
    login: "",
    password: "",
    name: "",
    number: "",
    agreeToTerms: false
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  const handleSubmitButton = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
  };

  if (formState === "auth") {
    return (
      <>
        <MeshPolygon />
        <Modal>
          <div className="modal--wrapper">
            <div className="empty"></div>
            <div className="liener"></div>
            <div className="auth--content">
              <form onSubmit={handleSubmitButton}>
                <h2 className='auth--title'>Авторизация</h2>
                <label>
                  <input
                    type="text"
                    name="login"
                    placeholder='Логин'
                    value={formData.login}
                    onChange={handleInputChange}
                    required
                  />
                </label>
                <label>
                  <input
                    type="password"
                    name="password"
                    placeholder='Пароль'
                    value={formData.password}
                    onChange={handleInputChange}
                    required
                  />
                </label>
                <label className="checkbox-label">
                  <input
                    type="checkbox"
                    name="agreeToTerms"
                    checked={formData.agreeToTerms}
                    onChange={handleInputChange}
                    required
                  />
                  <span>Я соглашаюсь с политикой обработки данных</span>
                </label>
                <div className="auth-btn--wrapper">
                  <button
                    type='button'
                    onClick={() => setFormState("registration")}
                    className='btn-redirect-registration'
                  >
                    Регистрация
                  </button>
                  <button type="submit" className='btn--login'>Войти</button>
                </div>
              </form>
            </div>
          </div>
        </Modal>
      </>
    );
  }

  return (
    <>
      <MeshPolygon />
      <Modal>
        <div className="modal--wrapper">
          <div className="registration--content">
            <form onSubmit={handleSubmitButton}>
              <h2 className='registration--title'>Регистрация</h2>
              <div className="registration--wrapper">
                <div className="registration--left">
                  <label>
                    <input
                      type="text"
                      name="name"
                      placeholder='Имя'
                      value={formData.name}
                      onChange={handleInputChange}
                      required
                    />
                  </label>
                  <label>
                    <input
                      type="text"
                      name="login"
                      placeholder='Логин'
                      value={formData.login}
                      onChange={handleInputChange}
                      required
                    />
                  </label>
                  <label>
                    <input
                      type="password"
                      name="password"
                      placeholder='Пароль'
                      value={formData.password}
                      onChange={handleInputChange}
                      required
                    />
                  </label>
                </div>
                <div className="registration--right">
                  <label>
                    <input
                      type="password"
                      name="confirmPassword"
                      placeholder='Подтвердите пароль'
                      required
                    />
                  </label>
                  <label>
                    <input
                      type="tel"
                      name="number"
                      value={formData.number}
                      placeholder='Номер телефона'
                      required
                    />
                  </label>
                  <label>
                    <select name="1" id="">
                      <option value="1">Роль</option>
                      <option value="2">Роль 2</option>
                      <option value="3"> Роль 3</option>
                    </select>
                  </label>
                </div>
              </div>


              <div className="registration--footer">
                <label className="checkbox-label">
                  <input
                    type="checkbox"
                    name="agreeToTerms"
                    checked={formData.agreeToTerms}
                    onChange={handleInputChange}
                    required
                  />
                  <span>Я соглашаюсь с политикой обработки данных</span>
                </label>
                <div className="registration-btn--wrapper">
                  <button type="submit" className='btn--register'>Зарегистрироваться</button>
                </div>
              </div>

            </form>
          </div>
        </div>
      </Modal>
    </>
  );
}

