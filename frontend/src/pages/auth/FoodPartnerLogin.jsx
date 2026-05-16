import '../../styles/auth.css'
import axios from 'axios'
import { useNavigate } from 'react-router-dom'

const FoodPartnerLogin = () => {
  const navigate = useNavigate()
  const handleSubmit = async (e) => {
    e.preventDefault();
    const email = e.target.businessEmail.value;
    const password = e.target.password.value;

    try {
      await axios.post(
        "http://localhost:3000/api/auth/food-partner/login",
        { email, password },
        { withCredentials: true }
      );
      navigate("/create-food");
    } catch (error) {
      console.error("Error logging in food partner:", error);
    }
  };

  return (
    <main className="auth-page">
      <section className="auth-card">
        <div className="auth-header">
          <span className="eyebrow">Partner signin</span>
          <h1>Sign in to manage orders</h1>
          <p className="auth-copy">
            Access your partner dashboard, update menus, and stay connected with customers.
          </p>
        </div>

        <form className="auth-form" onSubmit={handleSubmit}>
          <label>
            Business email
            <input type="email" name="businessEmail" placeholder="partner@example.com" required id='businessEmail' />
          </label>
          <label>
            Password
            <input type="password" name="password" placeholder="Enter your password" required id='password' />
          </label>
          <button type="submit" className="auth-submit">
            Continue
          </button>
          <p className="auth-footnote">
            New partner? <a href="/food-partner/register">Register your kitchen</a>.
          </p>
        </form>
      </section>
    </main>
  )
}

export default FoodPartnerLogin
