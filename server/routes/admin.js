const handleLogin = async (e) => {
    e.preventDefault();
    try {
        const res = await axios.post('http://localhost:5000/api/auth/login', { email, password });
        
        // PERSISTENT DATA STORAGE
        localStorage.setItem('token', res.data.token);
        localStorage.setItem('role', res.data.user.role);
        localStorage.setItem('userName', res.data.user.name);

        if (res.data.user.role === 'admin') {
            navigate('/admin-dashboard');
        } else {
            alert("Unauthorized: Only Admins allowed here!");
        }
    } catch (err) {
        alert(err.response?.data?.msg || "Login Failed!");
    }
};