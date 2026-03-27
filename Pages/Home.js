import React from "react";
import { Link } from "react-router-dom";
import { createPageUrl } from "@/utils";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { ArrowRight, Star, Users, Zap, Smartphone, Palette, TrendingUp, MessageSquare, Rocket } from "lucide-react";
import { motion } from "framer-motion";

const fadeIn = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.8 }
};

const stagger = {
  animate: {
    transition: {
      staggerChildren: 0.2
    }
  }
};

export default function Home() {
  return (
    <div className="min-h-screen relative">
      {/* Hero Section */}
      <motion.section 
        className="relative pt-20 pb-32 overflow-hidden"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.2 }}
      >
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-black/10 to-black/30" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_80%_at_50%_-20%,rgba(139,69,255,0.4),rgba(255,255,255,0))]" />
        
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.3 }}
          >
            <div className="flex justify-center mb-8">
              <div className="inline-flex items-center gap-3 px-6 py-3 rounded-full bg-gradient-to-r from-purple-600/20 to-blue-600/20 border border-purple-500/30 backdrop-blur-sm">
                <Rocket className="w-5 h-5 text-purple-400" />
                <span className="text-purple-300 font-medium tracking-wider">LIGHT FLOW AND INFLUENCE</span>
              </div>
            </div>
            
            <h1 className="text-4xl md:text-6xl lg:text-8xl font-bold mb-8 leading-tight">
              <span className="block bg-gradient-to-r from-white via-purple-200 to-blue-200 bg-clip-text text-transparent">
                Illuminating
              </span>
              <span className="block bg-gradient-to-r from-purple-400 via-blue-400 to-cyan-400 bg-clip-text text-transparent">
                Digital Universes
              </span>
            </h1>
            
            <p className="text-xl md:text-2xl text-gray-300 mb-12 max-w-4xl mx-auto leading-relaxed">
              We navigate the infinite cosmos of creativity, crafting stellar digital experiences that transcend boundaries and inspire cosmic connections across the digital frontier.
            </p>
          </motion.div>
          
          <motion.div
            className="flex flex-col sm:flex-row gap-6 justify-center items-center"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.8 }}
          >
            <Link to={createPageUrl("Contact")}>
              <Button size="lg" className="bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-500 hover:to-blue-500 px-10 py-6 text-lg group text-white font-bold space-glow">
                Begin Your Journey
                <ArrowRight className="ml-3 w-6 h-6 group-hover:translate-x-1 transition-transform" />
              </Button>
            </Link>
            <Link to={createPageUrl("Portfolio")}>
              <Button variant="outline" size="lg" className="px-10 py-6 text-lg border-2 border-purple-500/50 hover:bg-purple-500/10 text-purple-200 hover:border-purple-400">
                Explore Our Galaxy
              </Button>
            </Link>
          </motion.div>
        </div>
      </motion.section>

      {/* Floating Stats */}
      <motion.section 
        className="py-20 relative"
        variants={stagger}
        initial="initial"
        whileInView="animate"
        viewport={{ once: true }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { number: "30+", label: "Projects Completed", icon: Star, color: "from-purple-500 to-pink-500" },
              { number: "20+", label: "Happy Clients", icon: Users, color: "from-blue-500 to-cyan-500" },
              { number: "75%", label: "Average ROI", icon: TrendingUp, color: "from-emerald-500 to-teal-500" },
              { number: "24/7", label: "Support", icon: MessageSquare, color: "from-orange-500 to-red-500" }
            ].map((stat, index) => (
              <motion.div 
                key={index} 
                variants={fadeIn} 
                className="text-center group"
                whileHover={{ scale: 1.05 }}
                transition={{ duration: 0.3 }}
              >
                <div className={`w-20 h-20 bg-gradient-to-br ${stat.color} rounded-3xl flex items-center justify-center mx-auto mb-6 shadow-2xl group-hover:shadow-3xl transition-all duration-500`}>
                  <stat.icon className="w-10 h-10 text-white" />
                </div>
                <div className="text-4xl font-bold text-white mb-3">{stat.number}</div>
                <div className="text-gray-400 text-lg">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.section>

      {/* Services Constellation */}
      <motion.section 
        className="py-20 relative"
        variants={stagger}
        initial="initial"
        whileInView="animate"
        viewport={{ once: true }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div variants={fadeIn} className="text-center mb-20">
            <h2 className="text-4xl md:text-6xl font-bold mb-8">
              <span className="bg-gradient-to-r from-white via-purple-200 to-blue-200 bg-clip-text text-transparent">
                Our Service
              </span>
              <br />
              <span className="bg-gradient-to-r from-purple-400 via-blue-400 to-cyan-400 bg-clip-text text-transparent">
                Constellation
              </span>
            </h2>
            <p className="text-xl text-gray-400 max-w-3xl mx-auto leading-relaxed">
              Each service is a star in our constellation of creativity, working in harmony to illuminate your digital destiny.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10">
            {[
              {
                icon: MessageSquare,
                title: "Social Media Mastery",
                description: "Orchestrating cosmic conversations across digital dimensions, creating viral content that travels at light speed.",
                color: "from-blue-500 to-cyan-500",
                glow: "shadow-blue-500/30"
              },
              {
                icon: Smartphone,
                title: "Stellar App Development",
                description: "Engineering applications that transcend earthly boundaries, powered by innovation and cosmic creativity.",
                color: "from-purple-500 to-pink-500",
                glow: "shadow-purple-500/30"
              },
              {
                icon: Palette,
                title: "Galactic UI/UX Design",
                description: "Crafting interfaces so intuitive they feel like telepathy, with aesthetics that rival nebular beauty.",
                color: "from-emerald-500 to-teal-500",
                glow: "shadow-emerald-500/30"
              }
            ].map((service, index) => (
              <motion.div 
                key={index} 
                variants={fadeIn}
                whileHover={{ y: -10 }}
                transition={{ duration: 0.3 }}
              >
                <Card className={`group h-full bg-black/40 backdrop-blur-xl border-0 hover:bg-black/60 transition-all duration-500 hover:shadow-2xl ${service.glow}`}>
                  <CardContent className="p-10">
                    <div className={`w-20 h-20 bg-gradient-to-r ${service.color} rounded-3xl flex items-center justify-center mb-8 group-hover:scale-110 transition-transform duration-500 shadow-2xl`}>
                      <service.icon className="w-10 h-10 text-white" />
                    </div>
                    <h3 className="text-2xl font-bold mb-6 text-white group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-purple-400 group-hover:to-blue-400 transition-all duration-300">
                      {service.title}
                    </h3>
                    <p className="text-gray-400 leading-relaxed text-lg">
                      {service.description}
                    </p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>

          <motion.div variants={fadeIn} className="text-center mt-16">
            <Link to={createPageUrl("Services")}>
              <Button size="lg" variant="outline" className="px-10 py-6 text-lg border-2 border-purple-500/50 hover:bg-purple-500/10 text-purple-200 hover:border-purple-400">
                Explore All Services
                <ArrowRight className="ml-3 w-6 h-6" />
              </Button>
            </Link>
          </motion.div>
        </div>
      </motion.section>

      {/* CTA Section */}
      <motion.section 
        className="py-20 relative"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 1 }}
        viewport={{ once: true }}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-purple-900/30 via-blue-900/30 to-cyan-900/30" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-6xl font-bold text-white mb-8">
              Ready to Launch Your
              <br />
              <span className="bg-gradient-to-r from-purple-400 via-blue-400 to-cyan-400 bg-clip-text text-transparent">
                Digital Odyssey?
              </span>
            </h2>
            <p className="text-xl text-gray-300 mb-12 max-w-3xl mx-auto leading-relaxed">
              Let's embark on an extraordinary journey through the cosmos of creativity. Your vision awaits among the stars.
            </p>
            <div className="flex flex-col sm:flex-row gap-6 justify-center">
              <Link to={createPageUrl("Contact")}>
                <Button size="lg" className="bg-gradient-to-r from-purple-600 to-blue-600 text-white font-bold hover:from-purple-500 hover:to-blue-500 px-10 py-6 text-lg space-glow">
                  <Rocket className="mr-3 w-6 h-6" />
                  Launch Your Project
                </Button>
              </Link>
            </div>
          </motion.div>
        </div>
      </motion.section>
    </div>
  );
}