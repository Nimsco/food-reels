import '../../styles/auth.css'
import axios from 'axios'
import { useNavigate } from 'react-router-dom'

const UserLogin = () => {
  const navigate = useNavigate()

  const handleSubmit = async (e) => {
    e.preventDefault();
    const email = e.target.email.value
    const password = e.target.password.value
    
    const response = await axios.post("http://localhost:3000/api/auth/user/login", {
      email,
      password,
    },{
      withCredentials: true,
    })

    console.log(response.data)
    navigate("/")
  }

  return (
    <main className="auth-page">
      <section className="auth-card">
        <div className="auth-header">
          <span className="eyebrow">User signin</span>
          <h1>Welcome back</h1>
          <p className="auth-copy">
            Log in to access your favorite meals, saved addresses, and activity.
          </p>
        </div>

        <form className="auth-form" onSubmit={handleSubmit}>
          <label>
            Email address
                <input type="email" placeholder="hello@example.com" id="email" />
          </label>
          <label>
            Password
            <input type="password" placeholder="Enter your password" id="password" />
          </label>
          <button type="submit" className="auth-submit">
            Sign in
          </button>
          <p className="auth-footnote">
            New here? <a href="/user/register">Create a user account</a>.
          </p>
        </form>
      </section>
    </main>
  )
}

export default UserLogin
