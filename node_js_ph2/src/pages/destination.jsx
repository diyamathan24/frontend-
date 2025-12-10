import { motion } from "framer-motion";

export default function Destinations() {
  const places = ["Bali", "Swiss Alps", "Maldives", "Dubai", "Thailand"];

  return (
    <div
      className="min-h-screen bg-cover bg-center p-10"
      style={{
        backgroundImage:
          "url('https://images.unsplash.com/photo-1500530855697-b586d89ba3ee')",
      }}
    >
      <div className="backdrop-blur-md bg-white/50 p-10 rounded-2xl max-w-5xl mx-auto shadow-xl">
        <h2 className="text-4xl font-bold text-center mb-10">Top Destinations</h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {places.map((place) => (
            <motion.div
              whileHover={{ scale: 1.05 }}
              key={place}
              className="p-6 rounded-xl bg-white/70 shadow text-center font-semibold text-xl"
            >
              {place}
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
