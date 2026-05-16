import '../../styles/auth.css'
import axios from 'axios'
import { useNavigate } from 'react-router-dom'

const UserRegister = () => {
    const navigate = useNavigate()

  const handleSubmit = async (e) => {
    e.preventDefault();
    const fullName = e.target.fullName.value
    const email = e.target.email.value
    const password = e.target.password.value
    
    const response = await axios.post("http://localhost:3000/api/auth/user/register", {
      fullName,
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
          <span className="eyebrow">For hungry users</span>
          <h1>Create your account</h1>
          <p className="auth-copy">
            Enjoy seamless ordering, curated recommendations and a simple sign-up flow.
          </p>
        </div>

        <form className="auth-form" onSubmit={handleSubmit}>
          <label htmlFor='fullName'>
            Full name
            <input type="text" placeholder="John Doe" id='fullName' />
          </label>
          <label>
            Email address
            <input type="email" placeholder="hello@example.com" id='email'/>
          </label>
          <label>
            Password
            <input type="password" placeholder="Create a strong password" id='password' />
          </label>
          <button type="submit" className="auth-submit">
            Create account
          </button>
          <p className="auth-footnote">
            Already a member? <a href="/user/login">Login to your user account</a>.
          </p>
          <p className="auth-footnote">
            Want to join as a partner? <a href="/food-partner/register">Register as food partner</a>.
          </p>
        </form>
      </section>
    </main>
  )
}

export default UserRegister
