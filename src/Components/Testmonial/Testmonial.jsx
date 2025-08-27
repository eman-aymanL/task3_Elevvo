import { FaQuoteLeft, FaQuoteRight } from "react-icons/fa";
import { motion } from "framer-motion";

export default function Testmonial() {
  const testimonialsData = [
    {
      name: "Sarah Johnson",
      role: "Productivity Enthusiast",
      message: "TaskFlow has completely transformed the way I organize my daily tasks. Highly recommended!",
    },
    {
      name: "Michael Smith",
      role: "Team Lead",
      message: "The reminders and tracking features keep our team on top of deadlines. Love it!",
    },
    {
      name: "Emily Davis",
      role: "Freelancer",
      message: "I can manage multiple projects easily now. TaskFlow is a game-changer!",
    },
  ];

  return (
    <div id="testmonial" className="py-20 bg-neutral-700 text-white text-center">
      <motion.h2 className="text-4xl text-amber-500 font-bold mb-12" initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.8 }}
      > Testimonials
      </motion.h2>

      <div className="max-w-6xl mx-auto grid gap-8 sm:grid-cols-1 md:grid-cols-3 px-4"> {testimonialsData.map((testi, index) => (
          <motion.div
            key={index}
            className="bg-neutral-800 p-6 rounded-lg shadow-lg hover:shadow-xl transition flex flex-col justify-between" initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.8, delay: index * 0.2 }}>
            <FaQuoteLeft className="text-amber-500 text-3xl mb-4" />
            <p className="text-gray-200 mb-4">{testi.message}</p>
            <h3 className="text-amber-500 font-semibold">{testi.name}</h3>
            <span className="text-gray-300 text-sm">{testi.role}</span>
            <FaQuoteRight className="text-amber-500 text-3xl mt-4 self-end" />
          </motion.div>
        ))}
      </div>
    </div>
  );
}
