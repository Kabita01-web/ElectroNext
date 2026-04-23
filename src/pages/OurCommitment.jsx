import React from 'react';
import { Target, Truck, ShieldCheck, Heart, Headphones, Award } from 'lucide-react';
import { motion } from 'framer-motion';

const OurCommitment = () => {
  const commitments = [
    {
      icon: Award,
      title: "Quality Electronics",
      desc: "We only partner with industry-leading brands to ensure every device meets our rigorous standards of technical excellence.",
      color: "bg-blue-50 text-blue-600"
    },
    {
      icon: Truck,
      title: "Fast Delivery",
      desc: "Our optimized logistics network ensures your premium gadgets reach your doorstep with lightning speed and absolute care.",
      color: "bg-emerald-50 text-emerald-600"
    },
    {
      icon: ShieldCheck,
      title: "Secure Payment",
      desc: "Every transaction is protected by bank-level encryption and advanced fraud prevention systems for your peace of mind.",
      color: "bg-purple-50 text-purple-600"
    },
    {
      icon: Heart,
      title: "Customer Satisfaction",
      desc: "Your happiness is our priority. We offer a 30-day no-questions-asked return policy and world-class post-purchase support.",
      color: "bg-rose-50 text-rose-600"
    },
    {
      icon: Headphones,
      title: "World-Class Support",
      desc: "Get 24/7 expert technical assistance from our global support team whenever you need help with your devices.",
      color: "bg-amber-50 text-amber-600"
    },
    {
      icon: Target,
      title: "Warranty Guarantee",
      desc: "All our products come with a minimum of 1-year comprehensive warranty coverage, plus optional extended protection plans.",
      color: "bg-indigo-50 text-indigo-600"
    }
  ];

  return (
    <div className="bg-white min-h-screen">
      {/* Hero */}
      <section className="bg-gray-50 pt-24 pb-32 border-b border-gray-100">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary font-bold text-xs uppercase tracking-widest mb-6"
          >
            Our Core Values
          </motion.div>
          <h1 className="text-5xl lg:text-7xl font-black text-gray-900 tracking-tighter mb-8 leading-tight">
            Built for Excellence, <span className="text-primary italic">Committed</span> to You
          </h1>
          <p className="text-xl text-gray-500 font-medium leading-relaxed">
            At ElectroShop, we believe that technology should empower people. Our commitment is to provide the best tools for the modern lifestyle with unmatched service and reliability.
          </p>
        </div>
      </section>

      {/* Commitments Grid */}
      <section className="section-container relative -mt-16 z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {commitments.map((item, index) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-white p-10 rounded-[2.5rem] border border-gray-100 shadow-premium hover:shadow-premium-hover transition-all duration-300 group"
            >
              <div className={`w-16 h-16 ${item.color} rounded-2xl flex items-center justify-center mb-8 transition-transform group-hover:scale-110 duration-300`}>
                <item.icon size={32} />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4 tracking-tight">{item.title}</h3>
              <p className="text-gray-500 font-medium leading-relaxed">
                {item.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Quality Statement */}
      <section className="section-container">
         <div className="bg-gray-900 rounded-[4rem] p-12 md:p-24 flex flex-col items-center text-center text-white relative overflow-hidden">
             <div className="absolute top-0 right-0 w-96 h-96 bg-primary/10 rounded-full blur-[100px]" />
             <div className="max-w-3xl relative z-10">
                <h2 className="text-4xl md:text-5xl font-black mb-8 leading-tight italic">"Excellence is not an act, but a habit of selecting the best."</h2>
                <p className="text-gray-400 text-lg mb-12">
                   We meticulously vet every product in our catalog to ensure it aligns with our philosophy of premium performance and lasting value.
                </p>
                <div className="h-1 w-20 bg-primary mx-auto rounded-full" />
                <div className="mt-8 font-bold uppercase tracking-widest text-primary text-sm">Founder's Pledge</div>
             </div>
         </div>
      </section>
    </div>
  );
};

export default OurCommitment;
