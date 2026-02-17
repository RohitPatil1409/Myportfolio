import "./App.css";

function Resume() {
  return (
    <div className="page resume-page">
      <h2>MY RESUME</h2>
      <p>You can download my resume in PDF format below:</p>

      <a
        href="/Rohit_resume_IT.pdf"
        download="Rohit_Uttam_Patil_Resume.pdf"
        className="resume-btn"
      >
        Download Resume
      </a>
    </div>
  );
}

export default Resume;
