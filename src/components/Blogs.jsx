import { Link, useLoaderData, useRevalidator } from "react-router";
import { post } from "../api";
import Actions from "./Actions";

export default function Blogs() {
  const blogs = useLoaderData();
  const { revalidate } = useRevalidator();

  async function save(blog) {
    const title = prompt("Заголовок", blog?.title)?.trim();
    if (!title) return;

    const text = prompt("Текст записи", blog?.text)?.trim();
    if (!text) return;

    let result;

    if (blog) {
      result = await post("/edit_blog", { blog_id: blog.id, title, text });
    } else {
      result = await post("/add_blog", { title, text });
    }

    if (result) {
      revalidate();
    }
  }

  async function remove(blog) {
    const result = await post("/delete_blog", { blog_id: blog.id });

    if (result) {
      revalidate();
    }
  }

  return (
    <>
      <div className="d-flex flex-wrap gap-2 justify-content-between align-items-center mb-3">
        <h1 className="h3 mb-0">Дневник зоопарка</h1>
        <button className="btn btn-success" onClick={() => save()}>
          Добавить запись
        </button>
      </div>
      {blogs.length === 0 && (
        <p>Пока нет записей. Расскажите, кого вы видели в зоопарке.</p>
      )}
      <div className="row g-3">
        {blogs.map((blog) => (
          <div className="col-md-6" key={blog.id}>
            <div className="card p-3 border-0 shadow-sm h-100">
              <h2 className="h5">
                <Link className="link-success" to={`/blogs/${blog.id}`}>
                  {blog.title}
                </Link>
              </h2>
              <p className="text-secondary text-truncate">{blog.text}</p>
              <Actions
                onEdit={() => save(blog)}
                onDelete={() => remove(blog)}
              />
            </div>
          </div>
        ))}
      </div>
    </>
  );
}
