export async function apiFetch(url: string, options: any = {}) {
  const token = localStorage.getItem("access_token");

  const res = await fetch(url, {
    ...options,
    headers: {
      ...options.headers,
      Authorization: `Bearer ${token}`,
    },
    credentials: "include",
  });

  if (res.status === 401) {
    const refresh = await fetch("/api/v1/refresh", {
      method: "POST",
      credentials: "include",
    });

    if (!refresh.ok) {
      localStorage.removeItem("access_token");
      window.location.href = "/authentication";
      return;
    }

    const data = await refresh.json();

    localStorage.setItem("access_token", data.access_token);

    return apiFetch(url, options);
  }

  return res;
}
