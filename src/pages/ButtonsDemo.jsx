import React from "react";
import Button from "../components/Button";
import Card from "../components/Card";

function ButtonsDemo({ goHome }) {
  return (
    <Card>
      <div style={styles.header}>
        <button onClick={goHome} style={styles.backBtn}>
          ⬅ Back
        </button>
        <h2>Buttons Showcase</h2>
      </div>

      {/* Variants Section */}
      <div style={styles.section}>
        <h3>Variants</h3>
        <div style={styles.buttonGroup}>
          <Button label="Primary" variant="primary" />
          <Button label="Secondary" variant="secondary" />
          <Button label="Danger" variant="danger" />
          <Button label="Disabled" variant="primary" disabled />
        </div>
      </div>

      {/* Sizes Section */}
      <div style={styles.section}>
        <h3>Sizes</h3>
        <div style={styles.buttonGroup}>
          <Button label="Small" variant="primary" size="small" />
          <Button label="Medium" variant="secondary" size="medium" />
          <Button label="Large" variant="danger" size="large" />
        </div>
      </div>

      {/* Click Event Section */}
      <div style={styles.section}>
        <h3>Click Event Demo</h3>
        <Button
          label="Click Me"
          variant="primary"
          onClick={() => alert("Button Clicked Successfully!")}
        />
      </div>
    </Card>
  );
}

const styles = {
  header: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: "20px",
  },
  backBtn: {
    padding: "6px 12px",
    cursor: "pointer",
  },
  section: {
    marginBottom: "30px",
  },
  buttonGroup: {
    display: "flex",
    gap: "15px",
    flexWrap: "wrap",
  },
};

export default ButtonsDemo;