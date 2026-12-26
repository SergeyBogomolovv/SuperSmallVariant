import { Link, useLoaderData, useRevalidator } from "react-router";
import { post } from "../api";
import Actions from "./Actions";

export default function Blog() {
  const { blog, messages } = useLoaderData();
  const { revalidate } = useRevalidator();

  async function save(message) {
    const text = prompt("Комментарий", message?.text)?.trim();
    if (!text) return;

    let result;

    if (message) {
      result = await post("/edit_message", { message_id: message.id, text });
    } else {
      result = await post("/add_message", { blog_id: blog.id, text });
    }

    if (result) {
      revalidate();
    }
  }

  async function remove(message) {
    const result = await post("/delete_message", { message_id: message.id });

    if (result) {
      revalidate();
    }
  }

  return (
    <>
      <Link to="/blogs" className="link-success">
        ← Все записи
      </Link>
      <div className="card p-3 border-0 shadow-sm my-3">
        <h1 className="h3">{blog.title}</h1>
        <p className="mb-0">{blog.text}</p>
      </div>
      <div className="d-flex flex-wrap gap-2 justify-content-between align-items-center mb-3">
        <h2 className="h4 mb-0">Комментарии</h2>
        <button className="btn btn-success" onClick={() => save()}>
          Написать
        </button>
      </div>
      {messages.length === 0 && <p>Пока нет комментариев.</p>}
      {messages.map((message) => (
        <div className="card p-3 border-0 shadow-sm mb-3" key={message.id}>
          <strong className="text-success">{message.username}</strong>
          <p>{message.text}</p>
          <Actions
            onEdit={() => save(message)}
            onDelete={() => remove(message)}
          />
        </div>
      ))}
    </>
  );
}
