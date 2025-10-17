import HelloBox from "./components/HelloBox";

export default function HomePage() {
  return (
    <main style={{ maxWidth: 720, margin: "40px auto", padding: "0 16px" }}>
      <h1 style={{ marginBottom: 16 }}>W2D1 — Next.js Kickoff</h1>
      <p style={{ marginBottom: 16 }}>
        Today we created our first Client Component and rendered it on the
        homepage.
      </p>
      <HelloBox />
    </main>
  );
}
