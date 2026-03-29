const handleLogin = async () => {
  try {
    const res = await API.post("/auth/login", data);

    const token = res.data.token;

    localStorage.setItem("token", token);
    setToken(token);

    window.location.href = "/dashboard"; // redirect

  } catch {
    alert("Login failed");
  }
};