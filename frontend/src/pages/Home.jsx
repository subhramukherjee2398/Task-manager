import { Link } from 'react-router-dom'
import { useSelector } from 'react-redux'

function Home() {
  const { user, isAuthenticated } = useSelector((state) => state.auth)

  return (
    <div className="text-center">
      <h1 className="text-5xl font-bold text-primary mb-6">
        Task Manager
      </h1>
      <p className="text-xl text-secondary mb-8 max-w-2xl mx-auto">
        Organize your work, track your progress, and boost your productivity.
        Create tasks, update their status, and never miss a deadline again.
      </p>

      {isAuthenticated && user ? (
        <div className="mb-8">
          <p className="text-lg text-secondary mb-4">
            Welcome back, <span className="font-semibold text-primary">{user.name}</span>!
          </p>
          <div className="flex justify-center gap-4">
            <Link to="/tasks" className="bg-primary text-cream px-8 py-3 rounded-lg text-lg font-medium hover:bg-opacity-90 transition">
              View My Tasks
            </Link>
            <Link to="/tasks" className="bg-accent text-primary border-2 border-primary px-8 py-3 rounded-lg text-lg font-medium hover:bg-opacity-90 transition">
              Create New Task
            </Link>
          </div>
        </div>
      ) : (
        <div className="flex justify-center gap-4 mb-8">
          <Link to="/register" className="bg-primary text-cream px-8 py-3 rounded-lg text-lg font-medium hover:bg-opacity-90 transition">
            Get Started
          </Link>
          <Link to="/login" className="bg-accent text-primary border-2 border-primary px-8 py-3 rounded-lg text-lg font-medium hover:bg-opacity-90 transition">
            Login
          </Link>
        </div>
      )}

      {/* Features Section */}
      <div className="mt-16">
        <h2 className="text-3xl font-bold text-primary mb-8">Features</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {/* Create Tasks */}
          <div className="bg-white rounded-lg shadow-md p-6 hover:shadow-xl transition-shadow duration-300">
            <div className="text-4xl mb-4">📝</div>
            <h3 className="text-xl font-semibold text-primary mb-2">Create Tasks</h3>
            <p className="text-secondary">
              Easily create tasks with titles and descriptions. Organize your work efficiently.
            </p>
          </div>

          {/* Track Status */}
          <div className="bg-white rounded-lg shadow-md p-6 hover:shadow-xl transition-shadow duration-300">
            <div className="text-4xl mb-4">📊</div>
            <h3 className="text-xl font-semibold text-primary mb-2">Track Progress</h3>
            <p className="text-secondary">
              Update task status from Pending to Ongoing to Completed. Visual indicators help you stay on top.
            </p>
          </div>

          {/* Manage Tasks */}
          <div className="bg-white rounded-lg shadow-md p-6 hover:shadow-xl transition-shadow duration-300">
            <div className="text-4xl mb-4">✅</div>
            <h3 className="text-xl font-semibold text-primary mb-2">Easy Management</h3>
            <p className="text-secondary">
              Edit, delete, and search tasks. Filter by status and paginate through your task list.
            </p>
          </div>
        </div>
      </div>

      {/* How It Works Section */}
      <div className="mt-16 bg-white rounded-lg shadow-md p-8 max-w-4xl mx-auto">
        <h2 className="text-3xl font-bold text-primary mb-6">How It Works</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className="text-center">
            <div className="bg-primary text-cream w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-3 text-xl font-bold">1</div>
            <h4 className="font-semibold text-primary mb-1">Register</h4>
            <p className="text-sm text-secondary">Create your account</p>
          </div>
          
          <div className="text-center">
            <div className="bg-primary text-cream w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-3 text-xl font-bold">2</div>
            <h4 className="font-semibold text-primary mb-1">Login</h4>
            <p className="text-sm text-secondary">Access your dashboard</p>
          </div>
          
          <div className="text-center">
            <div className="bg-primary text-cream w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-3 text-xl font-bold">3</div>
            <h4 className="font-semibold text-primary mb-1">Create</h4>
            <p className="text-sm text-secondary">Add your tasks</p>
          </div>
          
          <div className="text-center">
            <div className="bg-primary text-cream w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-3 text-xl font-bold">4</div>
            <h4 className="font-semibold text-primary mb-1">Track</h4>
            <p className="text-sm text-secondary">Monitor progress</p>
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="mt-16 py-8 border-t border-gray-200">
        <p className="text-secondary text-sm">
          © 2024 Task Manager. Built with Express.js, React, Redux Toolkit, Vite & Tailwind CSS
        </p>
      </footer>
    </div>
  )
}

export default Home
