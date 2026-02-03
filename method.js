const BASE_URL = "http://localhost:3000/users";

export const getUsers = async () => {
  const res = await fetch(BASE_URL);
  return await res.json();
};

export const postUser = async (user) => {
  const res = await fetch(BASE_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(user),
  });
  return await res.json();
};

export const updateUser = async (id, user) => {
  const res = await fetch(`${BASE_URL}/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(user),
  });
  return await res.json();
};

export const deleteUser = async (id) => {
  await fetch(`${BASE_URL}/${id}`, { method: "DELETE" });
};
