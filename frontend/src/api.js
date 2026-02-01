const BASE_URL = "http://localhost:8080";

export async function post(url, data) {
  const options = {
    method: "POST"
  };

  if (data) {
    options.headers = { "Content-Type": "application/json" };
    options.body = JSON.stringify(data);
  }

  const res = await fetch(BASE_URL + url, options);

  const text = await res.text();
  try {
    return JSON.parse(text);
  } catch {
    return text;
  }
}


export async function logout(username) {
  return post("/auth/logout", { username });
}

export async function get(url, params) {
  const query = params ? "?" + new URLSearchParams(params).toString() : "";
  const res = await fetch(`${BASE_URL}${url}${query}`);

  const text = await res.text();
  try {
    return JSON.parse(text);
  } catch {
    return text;
  }
}
