import { FaTasks, FaChartLine, FaBell } from "react-icons/fa";
import { motion } from "framer-motion";

export default function Features() {
  const featuresData = [
    {
      icon: <FaTasks className="text-amber-500 text-5xl mb-4" />,
      title: "Organize Tasks",
      description: "Create, edit, and categorize your tasks easily."
    },
    {
      icon: <FaChartLine className="text-amber-500 text-5xl mb-4" />,
      title: "Track Progress",
      description: "See which tasks are done and pending at a glance."
    },
    {
      icon: <FaBell className="text-amber-500 text-5xl mb-4" />,
      title: "Set Reminders",
      description: "Never miss a deadline with notifications."
    }
  ];

  return (
    <div id="features" className="py-32 md:min-h-[60vh] bg-neutral-700 text-white text-center">
      <motion.h2 className="text-4xl text-amber-500 font-bold mb-12" initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.8 }}
      > Features
      </motion.h2>
      <div className="max-w-6xl mx-auto grid gap-8 sm:grid-cols-1 md:grid-cols-3 px-4">
        {featuresData.map((feature, index) => (
          <motion.div key={index} className="bg-neutral-800 p-6 rounded-lg shadow-lg hover:shadow-xl transition" initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.8, delay: index * 0.2 }} // stagger effect
          > {feature.icon} <h3 className="text-amber-500 text-2xl font-semibold mb-2">{feature.title}</h3> <p className="text-gray-200">{feature.description}</p>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
