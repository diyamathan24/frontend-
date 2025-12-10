export default function Contact() {
  return (
    <div
      className="min-h-screen bg-cover bg-center p-10"
      style={{
        backgroundImage:
          "url('https://images.unsplash.com/photo-1526778548025-fa2f459cd5c1')",
      }}
    >
      <div className="backdrop-blur-md bg-white/50 p-10 rounded-2xl max-w-3xl mx-auto shadow-xl">
        <h2 className="text-4xl font-bold mb-6 text-center">Contact Us</h2>
        <p className="text-center mb-6 text-lg">Plan your dream vacation with us!</p>

        <form className="grid gap-5">
          <input
            className="p-3 rounded-xl border"
            placeholder="Your Name"
            type="text"
          />
          <input
            className="p-3 rounded-xl border"
            placeholder="Email"
            type="email"
          />
          <textarea
            className="p-3 rounded-xl border"
            placeholder="Message"
            rows="4"
          />
          <button className="bg-blue-600 text-white p-3 rounded-xl font-bold shadow hover:bg-blue-700 duration-200">
            Send
          </button>
        </form>
      </div>
    </div>
  );
}
import { usercontext } from "../context/Context";
import { useContext } from "react";
import FormComponent from "../hooks/Form";
const Contact = () => {
  const { user } = useContext(usercontext);
  return (
    <div>
      <h1>name=const first = useContext(second)</h1>
      </div>
  )
};
export default Contact;
import { useState } from "react";