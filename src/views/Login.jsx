import { useState } from "react";
import axios from "axios";

const API_BASE = import.meta.env.VITE_API_BASE
const API_PATH = import.meta.env.VITE_API_PATH


function Login({getProducts, setIsAuth}) {
  const [formData, setFormData] = useState({
    username: '',
    password: ''
  })
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
  }
  const loginSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post(`${API_BASE}/admin/signin`, formData);
      console.log(res);
      const { token, expired } = res.data;
      document.cookie = `hexToken=${token};expires=${new Date(expired)};`;
      axios.defaults.headers.common['Authorization'] = token;
      getProducts();
      setIsAuth(true);
    } catch (error) {
      console.log(error.response);
      setIsAuth(false);
    }
  }
  return (
    <>
      <div className="container login">
        <div className="row justify-content-center">
          <h1 className='h3 fw-bold'>請先登入</h1>
          <div className="col-8">
            <form id='form' className='form-signin'>
              <div className="form-floating mb-3">
                <input type="email" className="form-control" name='username' id='username' placeholder="name@example.com"
                  value={formData.username}
                  onChange={(e) => handleInputChange(e)} />
                <label htmlFor="username">Email address</label>
              </div>
              <div className="form-floating">
                <input type="password" className="form-control" name='password' id='password' placeholder="Password"
                  value={formData.password}
                  onChange={(e) => handleInputChange(e)} />
                <label htmlFor="password">Password</label>
              </div>
              <button type="submit" className="btn btn-primary mt-3 w-100" onClick={(e) => loginSubmit(e)}>登入</button>
            </form>
          </div>
        </div>
      </div>
    </>
  )
}

export default Login;