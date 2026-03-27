import React, { useState } from "react";
import { Inquiry } from "@/entities/Inquiry";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Mail, Phone, MapPin, Send, CheckCircle, Rocket } from "lucide-react";
import { motion } from "framer-motion";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    company: "",
    phone: "",
    service_interest: "",
    budget_range: "",
    message: ""
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    try {
      await Inquiry.create(formData);
      setIsSubmitted(true);
      setFormData({
        name: "",
        email: "",
        company: "",
        phone: "",
        service_interest: "",
        budget_range: "",
        message: ""
      });
    } catch (error) {
      console.error("Error submitting inquiry:", error);
    }
    
    setIsSubmitting(false);
  };

  const handleInputChange = (field, value) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  if (isSubmitted) {
    return (
      <div className="min-h-screen py-20 flex items-center justify-center relative">
        <motion.div
          initial={{ opacity: 0, scale: 0.8, y: 50 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center"
        >
          <div className="w-24 h-24 bg-gradient-to-r from-green-400 to-emerald-400 rounded-full flex items-center justify-center mx-auto mb-8 shadow-2xl shadow-green-500/30">
            <CheckCircle className="w-12 h-12 text-white" />
          </div>
          <h1 className="text-4xl font-bold text-white mb-6">Mission Control Contacted!</h1>
          <p className="text-xl text-gray-400 mb-10 max-w-md mx-auto leading-relaxed">
            Your transmission has been received. Our cosmic team will respond within 24 hours with launch coordinates.
          </p>
          <Button 
            onClick={() => setIsSubmitted(false)} 
            className="bg-gradient-to-r from-purple-600 to-blue-600 text-white font-bold px-8 py-4 space-glow"
          >
            Send Another Transmission
          </Button>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen py-20 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div 
          className="text-center mb-20"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <div className="inline-flex items-center gap-3 px-6 py-3 rounded-full bg-gradient-to-r from-purple-600/20 to-blue-600/20 border border-purple-500/30 backdrop-blur-sm mb-8">
            <Rocket className="w-5 h-5 text-purple-400" />
            <span className="text-purple-300 font-medium tracking-wider">MISSION CONTROL</span>
          </div>
          
          <h1 className="text-4xl md:text-6xl font-bold mb-8">
            <span className="bg-gradient-to-r from-white via-purple-200 to-blue-200 bg-clip-text text-transparent">
              Ready for Launch?
            </span>
            <br />
            <span className="bg-gradient-to-r from-purple-400 via-blue-400 to-cyan-400 bg-clip-text text-transparent">
              Let's Create Magic
            </span>
          </h1>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto leading-relaxed">
            Your cosmic journey begins with a single transmission. Share your vision and let's illuminate the digital universe together.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-5 gap-12">
          <motion.div
            className="lg:col-span-3"
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <Card className="bg-black/40 backdrop-blur-xl border border-purple-500/20 space-glow">
              <CardHeader className="pb-6">
                <CardTitle className="text-3xl font-bold text-white mb-2">
                  Launch Your Project
                </CardTitle>
                <p className="text-gray-400 text-lg">
                  Begin your interstellar journey by sharing your cosmic vision.
                </p>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid md:grid-cols-2 gap-6">
                    <div className="space-y-3">
                      <Label htmlFor="name" className="text-purple-300 text-lg">Commander Name *</Label>
                      <Input 
                        id="name" 
                        value={formData.name} 
                        onChange={(e) => handleInputChange("name", e.target.value)} 
                        required 
                        className="h-12 bg-black/40 border-purple-500/30 text-white placeholder:text-gray-500 focus:border-purple-400"
                        placeholder="Your stellar name"
                      />
                    </div>
                    <div className="space-y-3">
                      <Label htmlFor="email" className="text-blue-300 text-lg">Transmission ID *</Label>
                      <Input 
                        id="email" 
                        type="email" 
                        value={formData.email} 
                        onChange={(e) => handleInputChange("email", e.target.value)} 
                        required 
                        className="h-12 bg-black/40 border-blue-500/30 text-white placeholder:text-gray-500 focus:border-blue-400"
                        placeholder="your@cosmic-email.com"
                      />
                    </div>
                  </div>

                  <div className="grid md:grid-cols-2 gap-6">
                    <div className="space-y-3">
                      <Label htmlFor="company" className="text-cyan-300 text-lg">Starship Name</Label>
                      <Input 
                        id="company" 
                        value={formData.company} 
                        onChange={(e) => handleInputChange("company", e.target.value)} 
                        className="h-12 bg-black/40 border-cyan-500/30 text-white placeholder:text-gray-500 focus:border-cyan-400"
                        placeholder="Your galactic enterprise"
                      />
                    </div>
                    <div className="space-y-3">
                      <Label htmlFor="phone" className="text-emerald-300 text-lg">Cosmic Frequency</Label>
                      <Input 
                        id="phone" 
                        value={formData.phone} 
                        onChange={(e) => handleInputChange("phone", e.target.value)} 
                        className="h-12 bg-black/40 border-emerald-500/30 text-white placeholder:text-gray-500 focus:border-emerald-400"
                        placeholder="9987498847"
                      />
                    </div>
                  </div>

                  <div className="grid md:grid-cols-2 gap-6">
                    <div className="space-y-3">
                      <Label className="text-purple-300 text-lg">Mission Type *</Label>
                      <Select value={formData.service_interest} onValueChange={(value) => handleInputChange("service_interest", value)} required>
                        <SelectTrigger className="h-12 bg-black/40 border-purple-500/30 text-white focus:border-purple-400">
                          <SelectValue placeholder="Select your cosmic mission" />
                        </SelectTrigger>
                        <SelectContent className="bg-black/90 border-purple-500/30">
                          <SelectItem value="social_media">Social Media Mastery</SelectItem>
                          <SelectItem value="app_development">Stellar App Development</SelectItem>
                          <SelectItem value="ui_design">Galactic UI/UX Design</SelectItem>
                          <SelectItem value="logo_design">Cosmic Logo Design</SelectItem>
                          <SelectItem value="product_design">Universal Product Design</SelectItem>
                          <SelectItem value="branding">Interstellar Branding</SelectItem>
                          <SelectItem value="full_package">Complete Galaxy Package</SelectItem>
                          <SelectItem value="consultation">Strategic Consultation</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="space-y-3">
                      <Label className="text-blue-300 text-lg">Fuel Budget</Label>
                      <Select value={formData.budget_range} onValueChange={(value) => handleInputChange("budget_range", value)}>
                        <SelectTrigger className="h-12 bg-black/40 border-blue-500/30 text-white focus:border-blue-400">
                          <SelectValue placeholder="Select your budget range" />
                        </SelectTrigger>
                        <SelectContent className="bg-black/90 border-blue-500/30">
                          <SelectItem value="under_5k">Under ₹5,000</SelectItem>
                          <SelectItem value="5k_10k">₹5,000 - ₹10,000</SelectItem>
                          <SelectItem value="10k_25k">₹10,000 - ₹25,000</SelectItem>
                          <SelectItem value="25k_50k">₹25,000 - ₹50,000</SelectItem>
                          <SelectItem value="50k_plus">₹50,000+</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  <div className="space-y-3">
                    <Label htmlFor="message" className="text-cyan-300 text-lg">Cosmic Vision *</Label>
                    <Textarea 
                      id="message" 
                      value={formData.message} 
                      onChange={(e) => handleInputChange("message", e.target.value)} 
                      required 
                      className="min-h-32 bg-black/40 border-cyan-500/30 text-white placeholder:text-gray-500 focus:border-cyan-400"
                      placeholder="Share your interstellar dreams, objectives, and the cosmic magic you want to create..."
                    />
                  </div>

                  <Button
                    type="submit"
                    size="lg"
                    disabled={isSubmitting}
                    className="w-full bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-500 hover:to-blue-500 text-white font-bold h-14 space-glow"
                  >
                    {isSubmitting ? (
                      <div className="flex items-center gap-3">
                        <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                        Launching Transmission...
                      </div>
                    ) : (
                      <>
                        <Rocket className="mr-3 w-5 h-5" />
                        Launch Your Project
                        <Send className="ml-3 w-5 h-5" />
                      </>
                    )}
                  </Button>
                </form>
              </CardContent>
            </Card>
          </motion.div>

          <motion.div
            className="space-y-8 lg:col-span-2"
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            <Card className="bg-gradient-to-br from-purple-900/40 via-blue-900/40 to-cyan-900/40 backdrop-blur-xl border border-purple-500/30 text-white">
              <CardContent className="p-8">
                <h3 className="text-2xl font-bold mb-8 bg-gradient-to-r from-white to-purple-200 bg-clip-text text-transparent">
                  Mission Control Center
                </h3>
                <div className="space-y-8">
                  <div className="flex items-center gap-4">
                    <div className="w-14 h-14 bg-gradient-to-r from-purple-500 to-pink-500 rounded-2xl flex items-center justify-center">
                      <Mail className="w-7 h-7 text-white" />
                    </div>
                    <div>
                      <p className="font-semibold text-gray-200 text-lg">Cosmic Mail</p>
                      <a href="mailto:hello@aethrien.com" className="text-purple-300 hover:text-purple-200 transition-colors text-lg">
                        hello@aethrien.com
                      </a>
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="w-14 h-14 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-2xl flex items-center justify-center">
                      <Phone className="w-7 h-7 text-white" />
                    </div>
                    <div>
                      <p className="font-semibold text-gray-200 text-lg">Galactic Frequency</p>
                      <a href="tel:9987498847" className="text-blue-300 hover:text-blue-200 transition-colors text-lg">
                        9987498847
                      </a>
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="w-14 h-14 bg-gradient-to-r from-emerald-500 to-teal-500 rounded-2xl flex items-center justify-center">
                      <MapPin className="w-7 h-7 text-white" />
                    </div>
                    <div>
                      <p className="font-semibold text-gray-200 text-lg">Cosmic Portal</p>
                      <a href="https://aethrien.com" target="_blank" rel="noopener noreferrer" className="text-emerald-300 hover:text-emerald-200 transition-colors text-lg">
                        aethrien.com
                      </a>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-black/40 backdrop-blur-xl border border-blue-500/20">
              <CardContent className="p-8">
                <h3 className="text-2xl font-bold text-white mb-6">Why Choose Our Constellation?</h3>
                <div className="space-y-4">
                  {[
                    "✨ 10+ years navigating digital galaxies",
                    "🚀 Custom solutions from cosmic blueprints",
                    "⭐ 24/7 mission support across time zones",
                    "🌟 Proven trajectory of stellar success",
                    "💫 Competitive pricing for all space budgets"
                  ].map((benefit, index) => (
                    <div key={index} className="flex items-center gap-3">
                      <div className="w-2 h-2 bg-gradient-to-r from-purple-400 to-blue-400 rounded-full"></div>
                      <span className="text-gray-300 text-lg">{benefit}</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </div>
    </div>
  );
}