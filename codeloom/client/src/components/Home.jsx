import "./Home.css";
import { Link } from "react-router-dom";


function Home() {
  return (
    <div className="home">

      {/* Hero Section */}

      <section className="hero">

        <h1>🍫 Welcome to CodeLoom</h1>

        <p className="subtitle">
          Learn • Practice • Build • Succeed
        </p>

        <Link to="/python">
          <button className="start-btn">
            🚀 Get Started
          </button>
        </Link>
        <input
className="search"
placeholder="🔍 Search Courses"
/>

      </section>

      {/* Statistics */}

      <section>

        <h2 className="section-title">
          📊 Platform Statistics
        </h2>

        <div className="stats">

          <div className="stat-card">
            <h1>50+</h1>
            <p>Programming Lessons</p>
          </div>

          <div className="stat-card">
           <h1>500+</h1>
            <p>Students</p>
          </div>

          <div className="stat-card">
            <h1>10+</h1>

            <p>Courses</p>
          </div>

          <div className="stat-card">
            <h1>4.9★</h1>
            <p>Rating</p>
          </div>

        </div>

      </section>

      {/* Featured Courses */}

      <section>

        <h2 className="section-title">
          🔥 Featured Courses
        </h2>

        <div className="course-container">

          <Link to="/python" className="card-link">
            <div className="course-card">
              <h1>🐍</h1>
              <h3>Python</h3>
              <p>Variables, Loops, Functions, OOP</p>
              <button>Start Learning</button>
            </div>
          </Link>

          <Link to="/sql" className="card-link">
            <div className="course-card">
              <h1>💾</h1>
              <h3>SQL</h3>
              <p>Database, Queries, Joins, CRUD</p>
              <button>Start Learning</button>
            </div>
          </Link>

          <Link to="/notes" className="card-link">
            <div className="course-card">
              <h1>📝</h1>
              <h3>My Notes</h3>
              <p>Create and Manage Notes</p>
              <button>Open Notes</button>
            </div>
          </Link>

          <Link to="/profile" className="card-link">
            <div className="course-card">
              <h1>👤</h1>
              <h3>Profile</h3>
              <p>View Your Profile</p>
              <button>View Profile</button>
            </div>
          </Link>

        </div>

      </section>

      {/* Progress */}

      <section>

        <h2 className="section-title">
          📈 Learning Progress
        </h2>

        <div className="progress-box">

          <p>Python (80%)</p>

          <div className="progress">
            <div className="fill" style={{ width: "80%" }}></div>
          </div>

          <p>SQL (60%)</p>

          <div className="progress">
            <div className="fill" style={{ width: "60%" }}></div>
          </div>

          <p>React (40%)</p>

          <div className="progress">
            <div className="fill" style={{ width: "40%" }}></div>
          </div>

        </div>

      </section>

      {/* Certificates */}

      <section>

        <h2 className="section-title">
          🏅 Certificates
        </h2>

        <div className="course-container">

          <div className="course-card">
            <h1>🥇</h1>
            <h3>Python Certificate</h3>
            <p>Complete Python Course</p>
            <button>View Certificate</button>
          </div>

          <div className="course-card">
            <h1>🥈</h1>
            <h3>SQL Certificate</h3>
            <p>Complete SQL Course</p>
            <button>View Certificate</button>
          </div>

          <div className="course-card">
            <h1>🥉</h1>
            <h3>React Certificate</h3>
            <p>Frontend Development</p>
            <button>View Certificate</button>
          </div>

        </div>

      </section>

      {/* Footer */}

      <footer className="footer">

        <h3>🍫 CodeLoom</h3>

        <p>Learn • Practice • Build • Succeed</p>

        <p>Made with ❤️ by Minnu</p>

      </footer>

    </div>
  );
}

export default Home;