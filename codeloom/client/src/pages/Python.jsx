import "./Python.css";

function Python() {
  return (
    <div className="python">

      <h1>🐍 Python Programming</h1>

      <p className="subtitle">
        Learn Python from Beginner to Advanced
      </p>

      <div className="progress-card">

        <h3>Your Progress</h3>

        <div className="progress">
          <div className="progress-fill"></div>
        </div>

        <p>80% Completed</p>

      </div>

      <h2 className="heading">
        Python Topics
      </h2>

      <div className="topics">

        <div className="topic">
          <h3>Variables</h3>
          <p>Store values inside variables.</p>
        </div>

        <div className="topic">
          <h3>Loops</h3>
          <p>for loop and while loop.</p>
        </div>

        <div className="topic">
          <h3>Functions</h3>
          <p>Create reusable blocks of code.</p>
        </div>

        <div className="topic">
          <h3>Lists</h3>
          <p>Store multiple values in one variable.</p>
        </div>

        <div className="topic">
          <h3>Dictionaries</h3>
          <p>Key and Value pair collections.</p>
        </div>

        <div className="topic">
          <h3>OOP</h3>
          <p>Classes and Objects.</p>
        </div>

      </div>

      <div className="code-box">

        <h2>Example Program</h2>

        <pre>
{`name = "CodeLoom"

print("Welcome", name)

for i in range(5):
    print(i)`}
        </pre>

      </div>

    </div>
  );
}

export default Python;