import logo from "../assets/logo.png";

export default function Home() {
  return (
    <div
      className="min-h-screen bg-cover bg-center p-10"
      style={{
        backgroundImage:
          "url('https://images.unsplash.com/photo-1507525428034-b723cf961d3e')",
      }}
    >
      <div className="backdrop-blur-md bg-white/50 p-10 rounded-2xl max-w-3xl mx-auto shadow-xl">
        <img src={logo} alt="Gokul Holidays" className="w-48 mx-auto mb-6" />
        <h1 className="text-4xl font-bold text-center mb-4">
          Welcome to Gokul Holidays
        </h1>
        <p className="text-center text-lg tracking-wide">
          LIVE • THRIVE • EXPLORE
        </p>
      </div>
    </div>
  );
}
