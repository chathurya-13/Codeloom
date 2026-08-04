import "./SQL.css";

function SQL() {
  return (
    <div className="sql">

      <h1>💾 SQL Programming</h1>

      <p className="subtitle">
        Learn SQL from Beginner to Advanced
      </p>

      <div className="progress-card">

        <h3>Your Progress</h3>

        <div className="progress">
          <div className="progress-fill"></div>
        </div>

        <p>70% Completed</p>

      </div>

      <h2 className="heading">
        SQL Topics
      </h2>

      <div className="topics">

        <div className="topic">
          <h3>SELECT</h3>
          <p>Retrieve data from a database table.</p>
        </div>

        <div className="topic">
          <h3>INSERT</h3>
          <p>Add new records into a table.</p>
        </div>

        <div className="topic">
          <h3>UPDATE</h3>
          <p>Modify existing records.</p>
        </div>

        <div className="topic">
          <h3>DELETE</h3>
          <p>Remove records from a table.</p>
        </div>

        <div className="topic">
          <h3>JOINS</h3>
          <p>Combine data from multiple tables.</p>
        </div>

        <div className="topic">
          <h3>GROUP BY</h3>
          <p>Group records and perform calculations.</p>
        </div>

      </div>

      <div className="code-box">

        <h2>Example Query</h2>

        <pre>{`SELECT * FROM Students;

INSERT INTO Students
(Name, Age)
VALUES
('Rahul',20);

UPDATE Students
SET Age = 21
WHERE Name='Rahul';`}</pre>

      </div>

    </div>
  );
}

export default SQL;