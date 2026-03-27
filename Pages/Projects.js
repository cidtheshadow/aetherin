import React, { useState, useEffect } from "react";
import { Portfolio } from "@/entities/Portfolio";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { 
  Smartphone, Palette, MessageSquare, Zap, Star, 
  ExternalLink, ArrowRight, Eye, Rocket
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const projectIcons = {
  social_media: MessageSquare,
  app_development: Smartphone,
  ui_design: Palette,
  logo_design: Zap,
  product_design: Star
};

const categoryColors = {
  social_media: "from-blue-500 to-cyan-500",
  app_development: "from-purple-500 to-pink-500", 
  ui_design: "from-emerald-500 to-teal-500",
  logo_design: "from-orange-500 to-red-500",
  product_design: "from-indigo-500 to-purple-500"
};

const categoryGradients = {
  social_media: "bg-gradient-to-br from-blue-600/20 to-cyan-600/20",
  app_development: "bg-gradient-to-br from-purple-600/20 to-pink-600/20",
  ui_design: "bg-gradient-to-br from-emerald-600/20 to-teal-600/20", 
  logo_design: "bg-gradient-to-br from-orange-600/20 to-red-600/20",
  product_design: "bg-gradient-to-br from-indigo-600/20 to-purple-600/20"
};

export default function Projects() {
  const [projects, setProjects] = useState([]);
  const [activeCategory, setActiveCategory] = useState("all");
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    loadProjects();
  }, []);

  const loadProjects = async () => {
    try {
      const data = await Portfolio.list();
      setProjects(data);
    } catch (error) {
      console.error("Error loading projects:", error);
    }
    setIsLoading(false);
  };

  const categories = [
    { id: "all", label: "All Projects", icon: Rocket },
    { id: "social_media", label: "Social Media", icon: MessageSquare },
    { id: "app_development", label: "App Development", icon: Smartphone },
    { id: "ui_design", label: "UI/UX Design", icon: Palette },
    { id: "logo_design", label: "Logo Design", icon: Zap },
    { id: "product_design", label: "Product Design", icon: Star }
  ];

  const filteredProjects = activeCategory === "all" ? 
    projects : 
    projects.filter(project => project.category === activeCategory);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: { 
      y: 0, 
      opacity: 1,
      transition: { duration: 0.6 }
    }
  };

  return (
    <div className="min-h-screen py-20 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Hero Section */}
        <motion.div 
          className="text-center mb-20"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <div className="inline-flex items-center gap-3 px-6 py-3 rounded-full bg-gradient-to-r from-purple-600/20 to-blue-600/20 border border-purple-500/30 backdrop-blur-sm mb-8">
            <Rocket className="w-5 h-5 text-purple-400" />
            <span className="text-purple-300 font-medium tracking-wider">COSMIC PORTFOLIO</span>
          </div>
          
          <h1 className="text-4xl md:text-6xl font-bold mb-8">
            <span className="bg-gradient-to-r from-white via-purple-200 to-blue-200 bg-clip-text text-transparent">
              Stellar Projects
            </span>
            <br />
            <span className="bg-gradient-to-r from-purple-400 via-blue-400 to-cyan-400 bg-clip-text text-transparent">
              Across Galaxies
            </span>
          </h1>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto leading-relaxed">
            Journey through our constellation of digital masterpieces, each project a unique star illuminating the infinite possibilities of creative innovation.
          </p>
        </motion.div>

        {/* Categories Filter */}
        <motion.div
          className="mb-12"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.3 }}
        >
          <Tabs value={activeCategory} onValueChange={setActiveCategory} className="w-full">
            <TabsList className="grid w-full grid-cols-2 md:grid-cols-3 lg:grid-cols-6 mb-8 bg-black/40 backdrop-blur-xl border border-purple-500/20">
              {categories.map((category) => {
                const IconComponent = category.icon;
                return (
                  <TabsTrigger
                    key={category.id}
                    value={category.id}
                    className="flex items-center gap-2 text-xs md:text-sm text-gray-300 data-[state=active]:text-white data-[state=active]:bg-gradient-to-r data-[state=active]:from-purple-600 data-[state=active]:to-blue-600"
                  >
                    <IconComponent className="w-4 h-4" />
                    <span className="hidden md:inline">{category.label}</span>
                    <span className="md:hidden">{category.label.split(' ')[0]}</span>
                  </TabsTrigger>
                );
              })}
            </TabsList>

            <TabsContent value={activeCategory}>
              {isLoading ? (
                <motion.div 
                  className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
                  variants={containerVariants}
                  initial="hidden"
                  animate="visible"
                >
                  {Array(6).fill(0).map((_, i) => (
                    <Card key={i} className="bg-black/40 border-purple-500/20 animate-pulse h-96">
                      <div className="w-full h-48 bg-purple-500/20 rounded-t-lg"></div>
                      <div className="p-6">
                        <div className="h-6 w-3/4 bg-purple-500/20 rounded mb-3"></div>
                        <div className="h-4 w-1/2 bg-purple-500/20 rounded mb-4"></div>
                        <div className="h-4 w-full bg-purple-500/20 rounded"></div>
                      </div>
                    </Card>
                  ))}
                </motion.div>
              ) : (
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeCategory}
                    className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
                    variants={containerVariants}
                    initial="hidden"
                    animate="visible"
                    exit="hidden"
                  >
                    {filteredProjects.map((project, index) => {
                      const IconComponent = projectIcons[project.category] || Star;
                      const colorGradient = categoryColors[project.category] || "from-gray-500 to-gray-600";
                      const bgGradient = categoryGradients[project.category] || "bg-gradient-to-br from-gray-600/20 to-gray-700/20";
                      
                      return (
                        <motion.div
                          key={project.id}
                          variants={itemVariants}
                          whileHover={{ y: -10, scale: 1.02 }}
                          transition={{ duration: 0.3 }}
                        >
                          <Card className="group relative overflow-hidden bg-black/40 backdrop-blur-xl border border-purple-500/20 h-96 hover:border-purple-400/50 transition-all duration-500 hover:shadow-2xl hover:shadow-purple-900/30">
                            <div className="relative h-48 overflow-hidden">
                              {project.image_url ? (
                                <img 
                                  src={project.image_url} 
                                  alt={project.title}
                                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                                />
                              ) : (
                                <div className={`w-full h-full ${bgGradient} flex items-center justify-center`}>
                                  <IconComponent className="w-16 h-16 text-white/60" />
                                </div>
                              )}
                              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                              
                              {/* Hover Overlay */}
                              <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                                <div className="flex gap-3">
                                  <Button size="sm" className="bg-white/20 backdrop-blur-md text-white border-white/30 hover:bg-white/30">
                                    <Eye className="w-4 h-4 mr-2" />
                                    View
                                  </Button>
                                  {project.project_url && (
                                    <Button size="sm" className="bg-purple-600/80 backdrop-blur-md text-white hover:bg-purple-600">
                                      <ExternalLink className="w-4 h-4 mr-2" />
                                      Live
                                    </Button>
                                  )}
                                </div>
                              </div>
                            </div>
                            
                            <CardContent className="p-6 relative">
                              <div className="flex items-center justify-between mb-3">
                                <div className={`w-8 h-8 bg-gradient-to-r ${colorGradient} rounded-lg flex items-center justify-center`}>
                                  <IconComponent className="w-4 h-4 text-white" />
                                </div>
                                <Badge className="bg-purple-500/20 text-purple-300 border-purple-500/30">
                                  {project.category.replace('_', ' ')}
                                </Badge>
                              </div>
                              
                              <h3 className="text-xl font-bold text-white mb-2 group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-purple-400 group-hover:to-blue-400 transition-all duration-300">
                                {project.title}
                              </h3>
                              
                              <p className="text-sm text-purple-300 mb-2 font-medium">
                                {project.client_name}
                              </p>
                              
                              <p className="text-gray-400 text-sm leading-relaxed mb-4 line-clamp-3">
                                {project.description}
                              </p>

                              {project.technologies && project.technologies.length > 0 && (
                                <div className="flex flex-wrap gap-2 mb-4">
                                  {project.technologies.slice(0, 3).map((tech, idx) => (
                                    <span key={idx} className="text-xs bg-blue-500/20 text-blue-300 px-2 py-1 rounded-full border border-blue-500/30">
                                      {tech}
                                    </span>
                                  ))}
                                  {project.technologies.length > 3 && (
                                    <span className="text-xs text-gray-500">+{project.technologies.length - 3} more</span>
                                  )}
                                </div>
                              )}

                              {project.results && (
                                <div className="text-xs text-emerald-400 font-medium">
                                  <span className="inline-block w-2 h-2 bg-emerald-400 rounded-full mr-2"></span>
                                  {project.results}
                                </div>
                              )}
                            </CardContent>

                            {/* Cosmic particles effect */}
                            <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none">
                              <div className="absolute top-1/4 left-1/4 w-1 h-1 bg-purple-400 rounded-full animate-ping"></div>
                              <div className="absolute top-3/4 right-1/4 w-0.5 h-0.5 bg-blue-400 rounded-full animate-ping" style={{animationDelay: '0.5s'}}></div>
                              <div className="absolute top-1/2 right-1/3 w-1 h-1 bg-cyan-400 rounded-full animate-ping" style={{animationDelay: '1s'}}></div>
                            </div>
                          </Card>
                        </motion.div>
                      );
                    })}
                  </motion.div>
                </AnimatePresence>
              )}
            </TabsContent>
          </Tabs>
        </motion.div>

        {/* Call to Action */}
        <motion.div 
          className="text-center py-16"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <div className="max-w-3xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
              Ready to Create Your Own
              <br />
              <span className="bg-gradient-to-r from-purple-400 via-blue-400 to-cyan-400 bg-clip-text text-transparent">
                Stellar Project?
              </span>
            </h2>
            <p className="text-lg text-gray-400 mb-8">
              Let's embark on a cosmic journey together and bring your vision to life among the stars.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" className="bg-gradient-to-r from-purple-600 to-blue-600 text-white font-bold hover:from-purple-500 hover:to-blue-500 px-8 space-glow">
                <Rocket className="mr-2 w-5 h-5" />
                Start Your Project
                <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}