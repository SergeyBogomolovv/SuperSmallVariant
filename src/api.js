import axios from "axios";
import { redirect } from "react-router";

const api = axios.create({ baseURL: "http://127.0.0.1:5000" });

function saveTokens(data) {
  localStorage.setItem("access_token", data.access_token);
  localStorage.setItem("refresh_token", data.refresh_token);
}

export function logout() {
  localStorage.removeItem("access_token");
  localStorage.removeItem("refresh_token");
  location.replace("/");
}

function showError(error) {
  const data = error.response?.data;
  const message = data?.message || data?.msg || error.message;
  alert(message);
}

export async function auth({ request }) {
  const form = await request.formData();
  const intent = form.get("intent");
  form.delete("intent");

  try {
    if (intent === "register") {
      await api.post("/register", form);
    }

    // После регистрации сразу входим с тем же логином и паролем.
    const { data } = await api.post("/login", form);
    saveTokens(data);
    return redirect("/blogs");
  } catch (error) {
    showError(error);
    return null;
  }
}

async function refresh() {
  try {
    const { data } = await api.post("/refresh", {
      refresh_token: localStorage.getItem("refresh_token"),
    });
    saveTokens(data);
    return true;
  } catch {
    alert("Сеанс истёк. Войдите снова.");
    logout();
    return false;
  }
}

export async function post(url, fields) {
  if (!localStorage.getItem("access_token")) {
    logout();
    return null;
  }

  async function send() {
    // При повторной отправке здесь уже будет новый токен.
    const access_token = localStorage.getItem("access_token");
    const { data } = await api.post(url, { ...fields, access_token });
    return data;
  }

  try {
    return await send();
  } catch (error) {
    const status = error.response?.status;
    const msg = error.response?.data?.msg;
    const expired = status === 401 && msg === "Token has expired";

    if (!expired) {
      showError(error);
      return null;
    }
  }

  const refreshed = await refresh();
  if (!refreshed) return null;

  try {
    return await send();
  } catch (error) {
    showError(error);
    return null;
  }
}

const page = { shift: 1, limit: 100 };

export async function getBlogs() {
  const data = await post("/blogs", page);
  if (!data) return [];

  return data.blogs;
}

export async function getBlog({ params }) {
  const blog_id = params.blogId;
  const blog = await post("/get_blog", { blog_id });
  if (!blog) {
    return redirect("/blogs");
  }

  const data = await post("/get_messages", { blog_id, ...page });
  if (!data) return { blog, messages: [] };

  return { blog, messages: data.messages };
}
