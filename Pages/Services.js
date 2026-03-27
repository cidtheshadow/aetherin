import React, { useState, useEffect } from "react";
import { Service } from "@/entities/Service";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Smartphone, Palette, MessageSquare, Zap, Star, TrendingUp, Package,
  ArrowRight, CheckCircle, Clock, Users } from
"lucide-react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { createPageUrl } from "@/utils";

const serviceIcons = {
  social_media: MessageSquare,
  app_development: Smartphone,
  ui_design: Palette,
  logo_design: Zap,
  product_design: Star,
  branding: Package,
  marketing: TrendingUp
};

const categoryColors = {
  social_media: "from-blue-500 to-cyan-500",
  app_development: "from-purple-500 to-pink-500",
  ui_design: "from-emerald-500 to-teal-500",
  logo_design: "from-orange-500 to-red-500",
  product_design: "from-indigo-500 to-purple-500",
  branding: "from-rose-500 to-pink-500",
  marketing: "from-green-500 to-emerald-500"
};

export default function Services() {
  const [services, setServices] = useState([]);
  const [activeCategory, setActiveCategory] = useState("all");
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    loadServices();
  }, []);

  const loadServices = async () => {
    try {
      const data = await Service.list();
      setServices(data);
    } catch (error) {
      console.error("Error loading services:", error);
    }
    setIsLoading(false);
  };

  const categories = [
  { id: "all", label: "All Services" },
  { id: "social_media", label: "Social Media" },
  { id: "app_development", label: "App Development" },
  { id: "ui_design", label: "UI/UX Design" },
  { id: "logo_design", label: "Logo Design" },
  { id: "product_design", label: "Product Design" },
  { id: "branding", label: "Branding" },
  { id: "marketing", label: "Marketing" }];


  const filteredServices = activeCategory === "all" ?
  services :
  services.filter((service) => service.category === activeCategory);

  const fadeIn = {
    initial: { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.6 }
  };

  return (
    <div className="min-h-screen py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}>

          <h1 className="text-4xl md:text-6xl font-bold mb-6">
            <span className="bg-gradient-to-r from-gray-900 to-gray-600 bg-clip-text text-transparent">
              Our Services
            </span>
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Comprehensive digital solutions tailored to elevate your brand and drive meaningful results.
          </p>
        </motion.div>

        {/* Service Categories */}
        <motion.div
          className="mb-12"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.3 }}>

          <Tabs value={activeCategory} onValueChange={setActiveCategory} className="w-full">
            <TabsList className="grid w-full grid-cols-2 md:grid-cols-4 lg:grid-cols-8 mb-8">
              {categories.map((category) =>
              <TabsTrigger
                key={category.id}
                value={category.id}
                className="text-xs md:text-sm">

                  {category.label}
                </TabsTrigger>
              )}
            </TabsList>

            <TabsContent value={activeCategory}>
              {isLoading ?
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                  {Array(6).fill(0).map((_, i) =>
                <div key={i} className="animate-pulse">
                      <Card className="h-80">
                        <CardContent className="p-6">
                          <div className="w-16 h-16 bg-gray-200 rounded-2xl mb-4" />
                          <div className="h-6 bg-gray-200 rounded mb-2" />
                          <div className="h-4 bg-gray-200 rounded mb-4" />
                          <div className="space-y-2">
                            <div className="h-3 bg-gray-200 rounded" />
                            <div className="h-3 bg-gray-200 rounded w-2/3" />
                          </div>
                        </CardContent>
                      </Card>
                    </div>
                )}
                </div> :

              <motion.div
                className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.6 }}>

                  {filteredServices.map((service, index) => {
                  const IconComponent = serviceIcons[service.category] || Star;
                  const colorGradient = categoryColors[service.category] || "from-gray-500 to-gray-600";

                  return (
                    <motion.div
                      key={service.id}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.6, delay: index * 0.1 }}>

                        <Card className="group h-full hover:shadow-xl transition-all duration-300 hover:-translate-y-2 border-0 bg-white/80 backdrop-blur-sm">
                          <CardHeader className="pb-4">
                            <div className={`w-16 h-16 bg-gradient-to-r ${colorGradient} rounded-2xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300`}>
                              <IconComponent className="w-8 h-8 text-white" />
                            </div>
                            <CardTitle className="text-xl font-bold text-gray-900">
                              {service.title}
                            </CardTitle>
                            <Badge variant="secondary" className="w-fit">
                              {service.category.replace('_', ' ')}
                            </Badge>
                          </CardHeader>
                          <CardContent className="pt-0">
                            <p className="text-gray-600 mb-6 leading-relaxed">
                              {service.description}
                            </p>
                            
                            {service.features && service.features.length > 0 &&
                          <div className="mb-6">
                                <h4 className="font-semibold text-gray-900 mb-3">Key Features:</h4>
                                <ul className="space-y-2">
                                  {service.features.slice(0, 3).map((feature, idx) =>
                              <li key={idx} className="flex items-center gap-2 text-sm text-gray-600">
                                      <CheckCircle className="w-4 h-4 text-green-500 flex-shrink-0" />
                                      {feature}
                                    </li>
                              )}
                                </ul>
                              </div>
                          }
                            
                            <div className="flex items-center justify-between">
                              {service.starting_price &&
                            <div>
                                  <span className="text-sm text-gray-500">Starting at</span>
                                  <div className="text-2xl font-bold text-gray-900">
                                    ${service.starting_price}
                                  </div>
                                </div>
                            }
                              <Link to={createPageUrl("Contact")}>
                                <Button size="sm" className="ml-auto">
                                  Get Quote
                                  <ArrowRight className="w-4 h-4 ml-1" />
                                </Button>
                              </Link>
                            </div>
                          </CardContent>
                        </Card>
                      </motion.div>);

                })}
                </motion.div>
              }
            </TabsContent>
          </Tabs>
        </motion.div>

        {/* Process Section */}
        <motion.section
          className="py-16"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}>

          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              <span className="bg-gradient-to-r from-gray-900 to-gray-600 bg-clip-text text-transparent">
                Our Process
              </span>
            </h2>
            <p className="text-lg text-gray-600">
              Simple, streamlined, and results-driven approach to every project
            </p>
          </div>

          <div className="grid md:grid-cols-4 gap-8">
            {[
            {
              step: "01",
              title: "Discovery",
              description: "We understand your goals, target audience, and challenges",
              icon: Users,
              color: "from-blue-500 to-cyan-500"
            },
            {
              step: "02",
              title: "Strategy",
              description: "We develop a customized roadmap tailored to your needs",
              icon: TrendingUp,
              color: "from-purple-500 to-pink-500"
            },
            {
              step: "03",
              title: "Execution",
              description: "We bring your vision to life with precision and creativity",
              icon: Zap,
              color: "from-emerald-500 to-teal-500"
            },
            {
              step: "04",
              title: "Optimization",
              description: "We monitor, measure, and optimize for continuous improvement",
              icon: Clock,
              color: "from-orange-500 to-red-500"
            }].
            map((process, index) =>
            <motion.div
              key={index}
              className="text-center"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}>

                <div className={`w-20 h-20 bg-gradient-to-r ${process.color} rounded-3xl flex items-center justify-center mx-auto mb-6`}>
                  <process.icon className="w-10 h-10 text-white" />
                </div>
                <div className="text-sm font-bold text-gray-400 mb-2">{process.step}</div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">{process.title}</h3>
                <p className="text-gray-600">{process.description}</p>
              </motion.div>
            )}
          </div>
        </motion.section>

        {/* CTA Section */}
        <motion.section
          className="text-center py-16"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}>

          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            <span className="bg-gradient-to-r from-gray-900 to-gray-600 bg-clip-text text-transparent">
              Ready to Get Started?
            </span>
          </h2>
          <p className="text-lg text-gray-600 mb-8 max-w-2xl mx-auto">
            Let's discuss your project and create something amazing together.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to={createPageUrl("Contact")}>
              <Button size="lg" className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 px-8">
                Start Your Project
                <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
            </Link>
            <Link to={createPageUrl("Packages")}>
              <Button size="lg" variant="outline" className="px-8">
                View Packages
              </Button>
            </Link>
          </div>
        </motion.section>
      </div>
    </div>);

}