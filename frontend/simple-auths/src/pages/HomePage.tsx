import NavBar from "../components/NavBar";

export default function HomePage() {
  return (
    <>
      <NavBar />
      <div className="hero min-h-screen bg-base-200">
        <div className="hero-content text-center">
          <div>
            <h1 className="text-5xl font-bold">Main</h1>
            <p className="py-6">Welcome to my website!</p>
          </div>
        </div>
      </div>
    </>
  );
}
