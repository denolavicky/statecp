import React from "react";

class App extends React.Component {
  // Initial state of the component
  state = {
    Person: {
      fullName: "Victoria Adenola",
      bio: "I am a Product Designer and someone who loves podcasts",
      imgSrc: "https://placehold.co/600x400/png",
      profession: "Product Designer"
    },

    // Controls whether profile is visible or hidden
    show: false,

    // Tracks time since component mounted (in seconds)
    timeSinceMount: 0
  };

  // Stores the interval reference so we can clear it later
  interval = null;

  /**
   * Lifecycle Method
   * Runs once after the component is mounted
   * Used here to start the timer
   */
  componentDidMount() {
    this.interval = setInterval(() => {
      this.setState((prevState) => ({
        timeSinceMount: prevState.timeSinceMount + 1
      }));
    }, 1000);
  }

  /**
   * Lifecycle Method
   * Runs when component is removed from DOM
   * Used to clean up the interval (prevents memory leaks)
   */
  componentWillUnmount() {
    clearInterval(this.interval);
  }

  // Toggle profile visibility
  toggleProfile = () => {
    this.setState((prevState) => ({
      show: !prevState.show
    }));
  };

  render() {
    const { fullName, bio, imgSrc, profession } = this.state.Person;

    return (
      <div style={styles.container}>

        {/* Page title */}
        <h1 style={styles.title}>Profile Viewer</h1>

        {/* Toggle button */}
        <button style={styles.button} onClick={this.toggleProfile}>
          {this.state.show ? "Hide Profile" : "Show Profile"}
        </button>

        {/* Profile Card (conditional rendering) */}
        {this.state.show && (
          <div style={styles.card}>
            <img style={styles.image} src={imgSrc} alt="Profile" />

            <h2>{fullName}</h2>
            <p style={styles.bio}>{bio}</p>
            <p><strong>Profession:</strong> {profession}</p>
          </div>
        )}

        {/* Timer display */}
        <p style={styles.timer}>
          ⏱ Time since mounted: {this.state.timeSinceMount}s
        </p>

      </div>
    );
  }
}

/**
 * Simple inline styling object
 * Makes UI cleaner without external CSS
 */
const styles = {
  container: {
    textAlign: "center",
    fontFamily: "Arial, sans-serif",
    padding: "20px"
  },

  title: {
    marginBottom: "20px",
    color: "#333"
  },

  button: {
    padding: "10px 20px",
    marginBottom: "20px",
    border: "none",
    borderRadius: "8px",
    backgroundColor: "#007bff",
    color: "white",
    cursor: "pointer"
  },

  card: {
    width: "300px",
    margin: "0 auto",
    padding: "15px",
    borderRadius: "12px",
    boxShadow: "0px 4px 12px rgba(0,0,0,0.1)"
  },

  image: {
    width: "100%",
    borderRadius: "10px",
    marginBottom: "10px"
  },

  bio: {
    fontStyle: "italic",
    color: "#555"
  },

  timer: {
    marginTop: "20px",
    fontWeight: "bold"
  }
};

export default App;