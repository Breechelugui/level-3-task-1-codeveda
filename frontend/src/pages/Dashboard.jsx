import { useAuth } from '../context/AuthContext';

export default function Dashboard() {
  const { user } = useAuth();

  return (
    <div className="page">
      <div className="page-header">
        <h1>Dashboard</h1>
      </div>
      <div className="dashboard-grid">
        <div className="stat-card">
          <h3>Welcome</h3>
          <p style={{ fontSize: '1.4rem' }}>{user.name}</p>
        </div>
        <div className="stat-card">
          <h3>Your Role</h3>
          <p style={{ fontSize: '1.4rem', textTransform: 'capitalize' }}>{user.role}</p>
        </div>
        <div className="stat-card">
          <h3>Member Since</h3>
          <p style={{ fontSize: '1rem', marginTop: '0.5rem' }}>
            {new Date(user.createdAt).toLocaleDateString('en-US', {
              year: 'numeric', month: 'long', day: 'numeric'
            })}
          </p>
        </div>
      </div>

      <div className="card">
        <h2 style={{ marginBottom: '1rem' }}>Account Details</h2>
        <table>
          <tbody>
            <tr><td><strong>Name</strong></td><td>{user.name}</td></tr>
            <tr><td><strong>Email</strong></td><td>{user.email}</td></tr>
            <tr><td><strong>Role</strong></td>
              <td><span className={`badge badge-${user.role}`}>{user.role}</span></td>
            </tr>
            <tr><td><strong>User ID</strong></td><td style={{ fontFamily: 'monospace', fontSize: '0.8rem' }}>{user._id}</td></tr>
          </tbody>
        </table>
      </div>

      {user.role === 'admin' && (
        <div className="card" style={{ marginTop: '1.5rem', borderLeft: '4px solid #4f46e5' }}>
          <p>🛡️ You have <strong>admin</strong> access. Visit the <a href="/admin" style={{ color: '#4f46e5', fontWeight: 600 }}>Admin Panel</a> to manage users.</p>
        </div>
      )}
    </div>
  );
}
