import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';

function Dashboard() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  async function handleLogout() {
    await logout();
    navigate('/login');
  }

  return (
    <div className="min-h-screen bg-gray-100">
      <nav className="bg-white shadow-md">
        <div className="max-w-7xl mx-auto px-4 py-4 flex justify-between items-center">
          <h1 className="text-xl font-bold text-gray-800">FitQuest</h1>
          <div className="flex items-center gap-4">
            <span className="text-gray-600">Welcome, {user?.username}</span>
            <button
              onClick={handleLogout}
              className="bg-red-500 hover:bg-red-600 text-white font-bold py-2 px-4 rounded"
            >
              Logout
            </button>
          </div>
        </div>
      </nav>

      <main className="max-w-7xl mx-auto px-4 py-8">
        <div className="bg-white rounded-lg shadow-md p-6">
          <h2 className="text-2xl font-bold text-gray-800 mb-4">Dashboard</h2>
          <p className="text-gray-600">
            Welcome to FitQuest! You are now logged in.
          </p>

          <div className="mt-6 p-4 bg-gray-50 rounded">
            <h3 className="font-semibold text-gray-700 mb-2">User Info:</h3>
            <ul className="text-gray-600">
              <li><strong>Username:</strong> {user?.username}</li>
              <li><strong>Email:</strong> {user?.email || 'Not set'}</li>
              <li><strong>First Name:</strong> {user?.first_name || 'Not set'}</li>
              <li><strong>Last Name:</strong> {user?.last_name || 'Not set'}</li>
            </ul>
          </div>
        </div>
      </main>
    </div>
  );
}

export default Dashboard;
