import { useState } from 'react';

function Login() {
  const [formData, setFormData] = useState({
    username: '',
    password: ''
  });
  const [submittedData, setSubmittedData] = useState(null);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
    setSubmittedData(formData);
    // Optional: Clear form after submission
    // setFormData({ username: '', password: '' });
  };

  return (
    <div>
      <form onSubmit={handleSubmit}>
        <div>
          <label>
            Username:
            <input 
              type="text" 
              name="username"
              value={formData.username}
              onChange={handleChange}
            />
          </label>
        </div>
        <div>
          <label>
            Password:
            <input 
              type="password" 
              name="password"
              value={formData.password}
              onChange={handleChange}
            />
          </label>
        </div>
        <p>Current username: {formData.username}</p>
        <button type="submit">Submit</button>
      </form>
      
      {submittedData && (
        <div className="submitted-message">
          <h4>✅ Form Submitted Successfully!</h4>
          <p><strong>Username:</strong> {submittedData.username}</p>
          <p><strong>Password:</strong> {'*'.repeat(submittedData.password.length)}</p>
          <p className="console-hint">
            (Check browser console for form data)
          </p>
        </div>
      )}
    </div>
  );
}

export default Login;

