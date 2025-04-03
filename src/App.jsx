import FaceSeekWidget from "./FaceSeekWidget.jsx";

const REF = import.meta.env.VITE_FACESEEK_REF || "YOURCODE";

export default function App() {
  return (
    <main style={{ maxWidth: 720, margin: "2rem auto", padding: "0 1rem", font: "16px/1.6 system-ui" }}>
      <h1>Our verification toolbox</h1>
      <p>The tools our desk uses before a reader's photo runs.</p>
      <FaceSeekWidget kind="face" refCode={REF} />
      <FaceSeekWidget kind="ai" refCode={REF} />
      <p><small>Never name a person from a match alone.</small></p>
    </main>
  );
}
