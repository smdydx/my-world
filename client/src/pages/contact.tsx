
import { useState } from "react";
import { motion } from "framer-motion";
import { useMutation } from "@tanstack/react-query";
import { useScrollAnimation } from "@/hooks/use-scroll-animation";
import { useToast } from "@/hooks/use-toast";
import { apiRequest } from "@/lib/queryClient";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import AnimatedBackground from "@/components/animated-background";

interface ContactFormData {
  name: string;
  email: string;
  subject: string;
  message: string;
}

export default function Contact() {
  const { elementRef, isVisible } = useScrollAnimation();
  const { toast } = useToast();
  const [formData, setFormData] = useState<ContactFormData>({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const contactMutation = useMutation({
    mutationFn: async (data: ContactFormData) => {
      const response = await apiRequest("POST", "/api/contact", data);
      return response.json();
    },
    onSuccess: (data) => {
      toast({
        title: "Message Sent!",
        description: "Thank you for reaching out. I'll get back to you soon!",
        variant: "default",
      });
      setFormData({ name: "", email: "", subject: "", message: "" });
    },
    onError: (error) => {
      toast({
        title: "Error",
        description: "Failed to send message. Please try again or contact me directly.",
        variant: "destructive",
      });
    },
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) {
      toast({
        title: "Missing Information",
        description: "Please fill in all required fields.",
        variant: "destructive",
      });
      return;
    }
    contactMutation.mutate(formData);
  };

  const handleInputChange = (field: keyof ContactFormData, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const contactMethods = [
    {
      icon: "fas fa-envelope",
      title: "Email",
      value: "samadalam1216@gmail.com",
      description: "Send me an email for business inquiries",
      color: "text-primary",
      bgColor: "bg-primary/20",
      action: "mailto:samadalam1216@gmail.com"
    },
    {
      icon: "fas fa-phone",
      title: "Phone",
      value: "+91-9798514615",
      description: "Call me for urgent matters",
      color: "text-green-500",
      bgColor: "bg-green-500/20",
      action: "tel:+919798514615"
    },
    {
      icon: "fas fa-map-marker-alt",
      title: "Location",
      value: "New Delhi, India",
      description: "Available for local meetings",
      color: "text-blue-500",
      bgColor: "bg-blue-500/20",
      action: null
    },
    {
      icon: "fas fa-clock",
      title: "Availability",
      value: "Mon - Fri, 9 AM - 6 PM",
      description: "IST (Indian Standard Time)",
      color: "text-purple-500",
      bgColor: "bg-purple-500/20",
      action: null
    }
  ];

  const socialLinks = [
    {
      name: "LinkedIn",
      icon: "fab fa-linkedin",
      url: "https://www.linkedin.com/in/samad-alam-7bb71a250",
      color: "text-blue-600",
      bgColor: "bg-blue-600/20",
      hoverBg: "hover:bg-blue-600/30"
    },
    {
      name: "GitHub",
      icon: "fab fa-github",
      url: "https://github.com/smdydx",
      color: "text-gray-300",
      bgColor: "bg-gray-600/20",
      hoverBg: "hover:bg-gray-600/30"
    },
    {
      name: "Instagram",
      icon: "fab fa-instagram",
      url: "https://www.instagram.com/smdy_dx?igsh=MWdmdWp1cDF6d3F4cA==",
      color: "text-pink-400",
      bgColor: "bg-pink-600/20",
      hoverBg: "hover:bg-pink-600/30"
    },
    {
      name: "Twitter",
      icon: "fab fa-twitter",
      url: "#",
      color: "text-blue-400",
      bgColor: "bg-blue-400/20",
      hoverBg: "hover:bg-blue-400/30"
    }
  ];

  const faqs = [
    {
      question: "What services do you offer?",
      answer: "I specialize in backend development using Python, Django, and FastAPI. I also offer full-stack development, API development, database optimization, and system architecture consulting."
    },
    {
      question: "What's your typical response time?",
      answer: "I typically respond to emails within 24 hours during weekdays. For urgent matters, please call me directly."
    },
    {
      question: "Do you work on freelance projects?",
      answer: "Yes, I'm open to freelance opportunities, especially projects involving Python, Django, or modern web technologies."
    },
    {
      question: "What are your rates?",
      answer: "My rates vary depending on the project scope and complexity. Let's discuss your requirements, and I'll provide a competitive quote."
    }
  ];

  return (
    <div className="min-h-screen relative overflow-hidden" ref={elementRef}>
      <AnimatedBackground className="opacity-90" />
      
      <div className="relative z-10 pt-24 pb-16">
        <div className="container mx-auto max-w-6xl px-4">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h1 className="text-4xl md:text-6xl font-bold mb-4 gradient-text">Get In Touch</h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Let's discuss your next project and how I can help bring your ideas to life
            </p>
          </motion.div>

          {/* Contact Methods */}
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={isVisible ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16"
          >
            {contactMethods.map((method, index) => (
              <motion.div
                key={method.title}
                whileHover={{ scale: 1.05, y: -5 }}
                initial={{ opacity: 0, y: 30 }}
                animate={isVisible ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.4, delay: 0.4 + index * 0.1 }}
                className="bg-card p-6 rounded-lg border border-border card-hover text-center cursor-pointer"
                onClick={() => method.action && window.open(method.action)}
              >
                <div className={`w-16 h-16 ${method.bgColor} rounded-full flex items-center justify-center mx-auto mb-4`}>
                  <i className={`${method.icon} text-2xl ${method.color}`}></i>
                </div>
                <h3 className="font-semibold mb-2">{method.title}</h3>
                <p className="font-medium mb-1">{method.value}</p>
                <p className="text-sm text-muted-foreground">{method.description}</p>
              </motion.div>
            ))}
          </motion.div>

          {/* Main Content */}
          <div className="grid lg:grid-cols-2 gap-12 mb-16">
            {/* Contact Form */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={isVisible ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.6 }}
              className="bg-card p-8 rounded-lg border border-border card-hover"
            >
              <h2 className="text-2xl font-bold mb-6 gradient-text">Send Message</h2>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="name" className="block text-sm font-medium mb-2">
                      Full Name *
                    </Label>
                    <Input
                      id="name"
                      type="text"
                      value={formData.name}
                      onChange={(e) => handleInputChange("name", e.target.value)}
                      placeholder="John Doe"
                      required
                      className="w-full"
                    />
                  </div>
                  <div>
                    <Label htmlFor="email" className="block text-sm font-medium mb-2">
                      Email Address *
                    </Label>
                    <Input
                      id="email"
                      type="email"
                      value={formData.email}
                      onChange={(e) => handleInputChange("email", e.target.value)}
                      placeholder="john@example.com"
                      required
                      className="w-full"
                    />
                  </div>
                </div>

                <div>
                  <Label htmlFor="subject" className="block text-sm font-medium mb-2">
                    Subject
                  </Label>
                  <Input
                    id="subject"
                    type="text"
                    value={formData.subject}
                    onChange={(e) => handleInputChange("subject", e.target.value)}
                    placeholder="Project Discussion"
                    className="w-full"
                  />
                </div>

                <div>
                  <Label htmlFor="message" className="block text-sm font-medium mb-2">
                    Message *
                  </Label>
                  <Textarea
                    id="message"
                    rows={6}
                    value={formData.message}
                    onChange={(e) => handleInputChange("message", e.target.value)}
                    placeholder="Tell me about your project requirements, timeline, and budget..."
                    className="resize-none w-full"
                    required
                  />
                </div>

                <Button
                  type="submit"
                  disabled={contactMutation.isPending}
                  className="w-full bg-primary text-primary-foreground py-3 rounded-lg hover:bg-primary/90 transition-all transform hover:scale-105 font-medium"
                >
                  {contactMutation.isPending ? (
                    <>
                      <i className="fas fa-spinner fa-spin mr-2"></i>Sending Message...
                    </>
                  ) : (
                    <>
                      <i className="fas fa-paper-plane mr-2"></i>Send Message
                    </>
                  )}
                </Button>
              </form>
            </motion.div>

            {/* Contact Info & Social */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={isVisible ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.8 }}
              className="space-y-8"
            >
              {/* About Section */}
              <div className="bg-card p-8 rounded-lg border border-border card-hover">
                <h2 className="text-2xl font-bold mb-6 gradient-text">Let's Work Together</h2>
                <p className="text-muted-foreground mb-6 leading-relaxed">
                  I'm always excited to work on innovative projects and collaborate with talented individuals. 
                  Whether you need a robust backend solution, a complete web application, or technical consulting, 
                  I'm here to help transform your ideas into reality.
                </p>
                <div className="space-y-4">
                  <div className="flex items-center space-x-3">
                    <i className="fas fa-check-circle text-green-500"></i>
                    <span className="text-sm">Quick response within 24 hours</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <i className="fas fa-check-circle text-green-500"></i>
                    <span className="text-sm">Free initial consultation</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <i className="fas fa-check-circle text-green-500"></i>
                    <span className="text-sm">Competitive pricing</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <i className="fas fa-check-circle text-green-500"></i>
                    <span className="text-sm">Quality guaranteed work</span>
                  </div>
                </div>
              </div>

              {/* Social Links */}
              <div className="bg-card p-8 rounded-lg border border-border card-hover">
                <h3 className="text-xl font-bold mb-6">Connect With Me</h3>
                <div className="grid grid-cols-2 gap-4">
                  {socialLinks.map((social) => (
                    <motion.a
                      key={social.name}
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      href={social.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`${social.bgColor} ${social.hoverBg} p-4 rounded-lg flex items-center space-x-3 transition-colors`}
                    >
                      <i className={`${social.icon} text-xl ${social.color}`}></i>
                      <span className="font-medium">{social.name}</span>
                    </motion.a>
                  ))}
                </div>
              </div>

              {/* Availability */}
              <div className="bg-card p-8 rounded-lg border border-border card-hover">
                <h3 className="text-xl font-bold mb-6">Current Status</h3>
                <div className="space-y-4">
                  <div className="flex items-center space-x-3">
                    <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse"></div>
                    <span className="font-medium">Available for new projects</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <i className="fas fa-calendar text-primary"></i>
                    <span className="text-sm">Next available: Immediately</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <i className="fas fa-clock text-primary"></i>
                    <span className="text-sm">Response time: 24 hours</span>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>

          {/* FAQ Section */}
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={isVisible ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 1 }}
            className="bg-card p-8 rounded-lg border border-border card-hover"
          >
            <h2 className="text-2xl font-bold mb-8 text-center gradient-text">Frequently Asked Questions</h2>
            <div className="grid md:grid-cols-2 gap-6">
              {faqs.map((faq, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  animate={isVisible ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.4, delay: 1.2 + index * 0.1 }}
                  className="bg-background/50 p-6 rounded-lg"
                >
                  <h4 className="font-semibold mb-3 text-primary">{faq.question}</h4>
                  <p className="text-sm text-muted-foreground leading-relaxed">{faq.answer}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
