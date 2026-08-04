import "./Profile.css";

function Profile() {
  return (
    <div className="profile">

      <div className="profile-card">

        <img
          src="c:\Users\admin\Pictures\WhatsApp Image 2026-02-08 at 12.55.59.jpeg"
          alt="Profile"
          className="profile-img"
        />

        <h1>Chathurya Reddy</h1>

        <h3>MERN Stack Student</h3>

        <div className="info">

          <p>📧 Email : chathurya@gmail.com</p>

          <p>🎓 Course : Full Stack Development</p>

          <p>💻 Skills : HTML, CSS, JavaScript, React, Node.js, MongoDB</p>

          <p>🏆 Certificates : 3 Completed</p>

        </div>

        <button>Edit Profile</button>

      </div>

    </div>
  );
}

export default Profile;