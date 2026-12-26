import { Form } from "react-router";

export default function Auth() {
  return (
    <div className="card border-0 shadow-sm rounded-4 overflow-hidden">
      <div className="row g-0">
        <div className="col-md-6">
          <img
            src="/panda.png"
            alt="Красная панда"
            className="w-100 h-100 object-fit-cover"
            style={{ objectPosition: "75% center" }}
          />
        </div>
        <Form
          method="post"
          className="col-md-6 p-4 p-lg-5 d-flex flex-column gap-3"
        >
          <h1 className="h3 mb-0">Дневник зоопарка</h1>
          <p className="text-secondary mb-0">
            Делитесь наблюдениями и обсуждайте записи других посетителей.
          </p>
          <input
            className="form-control"
            name="username"
            placeholder="Логин"
            required
          />
          <input
            className="form-control"
            name="password"
            type="password"
            placeholder="Пароль"
            required
          />
          <button className="btn btn-success" name="intent" value="login">
            Войти
          </button>
          <button
            className="btn btn-outline-success"
            name="intent"
            value="register"
          >
            Зарегистрироваться
          </button>
        </Form>
      </div>
    </div>
  );
}
