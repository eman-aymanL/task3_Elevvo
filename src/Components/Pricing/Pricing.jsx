import { motion } from "framer-motion";

export default function Pricing() {
  const pricingData = [
    {
      plan: "Free",
      price: "$0",
      features: ["Manage up to 10 tasks", "Basic reminders", "Single project"],
    },
    {
      plan: "Pro",
      price: "$9.99/mo",
      features: ["Unlimited tasks", "Advanced reminders", "Multiple projects", "Priority support"],
    },
    {
      plan: "Team",
      price: "$29.99/mo",
      features: ["Team collaboration", "Unlimited projects", "Advanced analytics", "Priority support"],
    },
  ];

  return (
    <div id="pricing" className="py-20 bg-neutral-700 text-white text-center">
      <motion.h2
        className="text-4xl text-amber-500 font-bold mb-12"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
      >
        Pricing
      </motion.h2>

      <div className="max-w-6xl mx-auto grid gap-8 sm:grid-cols-1 md:grid-cols-3 px-4">
        {pricingData.map((plan, index) => (
          <motion.div key={index} className="bg-neutral-800 p-8 rounded-lg shadow-lg hover:shadow-xl transition flex flex-col justify-between" initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.8, delay: index * 0.2 }}
          > <h3 className="text-amber-500 text-2xl font-bold mb-4">{plan.plan}</h3>

           <p className="text-gray-200 text-xl font-semibold mb-6">{plan.price}</p> <ul className="text-gray-200 mb-6 space-y-2">  
             {plan.features.map((feature, i) => (   
                <li key={i}>• {feature}</li>   ))}
                 </ul> <button className="bg-amber-500 text-white font-bold px-6 py-3 rounded-lg hover:bg-amber-400 transition"> Choose Plan </button>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
