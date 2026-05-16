import '../../styles/auth.css'
import axios from 'axios'
import { useNavigate } from 'react-router-dom'

const FoodPartnerRegister = () => {
  const navigate = useNavigate()

  const handleSubmit = async (e) => {
    e.preventDefault();
    const name = e.target.name.value;
    const contactName = e.target.contactName.value;
    const phone = e.target.phone.value;
    const address = e.target.address.value;
    const email = e.target.email.value;
    const password = e.target.password.value;

    try {
      await axios.post(
        "http://localhost:3000/api/auth/food-partner/register",
        { name, contactName, phone, address, email, password },
        { withCredentials: true }
      );
      navigate("/create-food");
    } catch (error) {
      console.error("Error registering food partner:", error);
    }
  };

  return (
    <main className="auth-page">
      <section className="auth-card">
        <div className="auth-header">
          <span className="eyebrow">For food partners</span>
          <h1>Partner with us</h1>
          <p className="auth-copy">
            Register your kitchen or restaurant and start receiving orders from local customers.
          </p>
        </div>

        <form className="auth-form food-partner-form" onSubmit={handleSubmit}>
          <label htmlFor="name">
            Business name
            <input
              type="text"
              id="name"
              name="name"
              placeholder="Cafe Green Bean"
              required
            />
          </label>
          <label htmlFor="contactName">
            Contact person
            <input
              type="text"
              id="contactName"
              name="contactName"
              placeholder="Jane Doe"
              required
            />
          </label>
          <label htmlFor="phone">
            Phone
            <input
              type="tel"
              id="phone"
              name="phone"
              placeholder="(555) 123-4567"
              required
            />
          </label>
          <label htmlFor="address">
            Address
            <input
              type="text"
              id="address"
              name="address"
              placeholder="123 Main St, City"
              required
            />
          </label>
          <label htmlFor="email">
            Email
            <input
              type="email"
              id="email"
              name="email"
              placeholder="partner@example.com"
              required
            />
          </label>
          <label htmlFor="password">
            Password
            <input
              type="password"
              id="password"
              name="password"
              placeholder="Set a secure password"
              required
            />
          </label>
          <button type="submit" className="auth-submit">
            Create partner profile
          </button>
          <p className="auth-footnote">
            Already registered? <a href="/food-partner/login">Login to your partner dashboard</a>.
          </p>
          <p className="auth-footnote">
            Looking for a personal account? <a href="/user/register">Register as a user</a>.
          </p>
        </form>
      </section>
    </main>
  )
}

export default FoodPartnerRegister
