import React from "react";

function Home({ setPage }) {
  return (
    <div style={styles.container}>
      <h1 style={styles.title}></h1>
      
      <p style={styles.description}>
        This application demonstrates reusable UI components, 
        controlled state management, and asynchronous operations 
        using React.
      </p>

      <div style={styles.buttonContainer}>
        <button style={styles.button} onClick={() => setPage("buttons")}>
          Buttons Demo
        </button>

        <button style={styles.button} onClick={() => setPage("state")}>
          State Demo
        </button>

        <button style={styles.button} onClick={() => setPage("async")}>
          Async Demo
        </button>

        <button style={styles.button} onClick={() => setPage("table")}>
          Table Demo
        </button>

        <button style={styles.button} onClick={() => setPage("chart")}>
          Chart Demo
        </button>
      </div>
    </div>
  );
}

const styles = {
  container: {
    textAlign: "center",
    padding: "40px",
  },
  title: {
    fontSize: "32px",
    marginBottom: "20px",
  },
  description: {
    fontSize: "18px",
    marginBottom: "30px",
  },
  buttonContainer: {
    display: "flex",
    flexDirection: "column",
    gap: "15px",
    alignItems: "center",
  },
  button: {
    padding: "10px 20px",
    fontSize: "16px",
    cursor: "pointer",
  },
};

export default Home;