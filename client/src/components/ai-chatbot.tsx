import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import aiChatbotIcon from "@assets/generated_images/AI_chatbot_interface_b6d96ab2.png";

interface Message {
  id: string;
  text: string;
  sender: 'user' | 'bot';
  timestamp: Date;
}

export default function AIChatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const [inputValue, setInputValue] = useState("");
  const [isTyping, setIsTyping] = useState(false);

  // Simple AI responses - no external API needed
  const getAIResponse = (userMessage: string): string => {
    const message = userMessage.toLowerCase();
    
    if (message.includes('hello') || message.includes('hi') || message.includes('hey')) {
      return "नमस्ते! मैं Samad के portfolio में आपकी help करने के लिए हूँ। आप projects, skills, या experience के बारे में पूछ सकते हैं!";
    }
    
    if (message.includes('project') || message.includes('work')) {
      return "Samad ने gaming platform backend, e-commerce API, और ML-based emotion recognition जैसे exciting projects पर काम किया है। कौन सा project आपको interesting लगता है?";
    }
    
    if (message.includes('skill') || message.includes('technology') || message.includes('tech')) {
      return "Samad expert है Django, FastAPI, PostgreSQL, Machine Learning, और modern web technologies में। Backend development और AI/ML इनकी specialty है!";
    }
    
    if (message.includes('experience') || message.includes('work experience')) {
      return "Samad को 3+ years का experience है full-stack development में। उन्होंने high-performance applications बनाए हैं जो thousands of users handle करते हैं।";
    }
    
    if (message.includes('contact') || message.includes('hire') || message.includes('email')) {
      return "आप Samad से contact कर सकते हैं: samadalam1216@gmail.com पर। वे freelance projects और full-time opportunities के लिए available हैं!";
    }
    
    if (message.includes('gaming') || message.includes('game')) {
      return "Gaming platform backend Samad का latest project है! इसमें multiplayer support, real-time interactions, और scalable architecture है। बहुत impressive work है!";
    }
    
    if (message.includes('machine learning') || message.includes('ml') || message.includes('ai')) {
      return "Samad का Speech Emotion Recognition system 70.17% accuracy के साथ काम करता है। TensorFlow और CNN का use करके बनाया गया है!";
    }
    
    if (message.includes('thank') || message.includes('thanks')) {
      return "कोई बात नहीं! अगर कुछ और पूछना हो तो बेझिझक पूछिए। मैं यहाँ आपकी help के लिए हूँ! 😊";
    }
    
    // Default responses
    const defaultResponses = [
      "Interesting question! Samad के portfolio में बहुत कुछ interesting है। Projects, skills या experience के बारे में specific पूछिए!",
      "मैं Samad के बारे में बता सकता हूँ! उनके projects, technical skills, या work experience के बारे में क्या जानना चाहते हैं?",
      "Great question! Samad एक talented developer है। आप उनके gaming projects, AI/ML work, या backend expertise के बारे में पूछ सकते हैं!",
    ];
    
    return defaultResponses[Math.floor(Math.random() * defaultResponses.length)];
  };

  const handleSendMessage = () => {
    if (!inputValue.trim()) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      text: inputValue,
      sender: 'user',
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage]);
    setInputValue("");
    setIsTyping(true);

    // Simulate typing delay
    setTimeout(() => {
      const botResponse: Message = {
        id: (Date.now() + 1).toString(),
        text: getAIResponse(inputValue),
        sender: 'bot',
        timestamp: new Date()
      };
      
      setMessages(prev => [...prev, botResponse]);
      setIsTyping(false);
    }, 1000 + Math.random() * 1000);
  };

  return (
    <>
      {/* Chat Trigger Button */}
      <motion.button
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ delay: 2 }}
        onClick={() => setIsOpen(true)}
        className="fixed bottom-20 right-6 md:bottom-6 z-50 w-14 h-14 bg-primary text-primary-foreground rounded-full shadow-lg hover:shadow-xl transition-all"
        data-testid="button-chatbot-open"
      >
        <img src={aiChatbotIcon} alt="AI Assistant" className="w-8 h-8 mx-auto rounded-full" />
      </motion.button>

      {/* Chat Window */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.8, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.8, y: 20 }}
            className="fixed bottom-20 right-6 md:bottom-20 w-80 h-96 bg-card border border-border rounded-lg shadow-2xl z-50 flex flex-col"
            data-testid="window-chatbot"
          >
            {/* Header */}
            <div className="p-4 border-b border-border bg-primary/10 rounded-t-lg">
              <div className="flex justify-between items-center">
                <div className="flex items-center space-x-2">
                  <img src={aiChatbotIcon} alt="AI" className="w-6 h-6 rounded-full" />
                  <div>
                    <h3 className="font-semibold text-sm">AI Portfolio Assistant</h3>
                    <p className="text-xs text-muted-foreground">हमेशा आपकी सेवा में</p>
                  </div>
                </div>
                <Button
                  onClick={() => setIsOpen(false)}
                  size="sm"
                  variant="ghost"
                  className="h-6 w-6 p-0"
                  data-testid="button-chatbot-close"
                >
                  <i className="fas fa-times text-xs"></i>
                </Button>
              </div>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-3 space-y-3">
              {messages.length === 0 && (
                <div className="text-center text-muted-foreground text-sm py-8">
                  <img src={aiChatbotIcon} alt="AI" className="w-12 h-12 mx-auto mb-2 opacity-50" />
                  <p>नमस्ते! मैं Samad के portfolio assistant हूँ।</p>
                  <p className="text-xs mt-1">Projects या skills के बारे में पूछिए!</p>
                </div>
              )}
              
              {messages.map((message) => (
                <motion.div
                  key={message.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className={`flex ${message.sender === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div
                    className={`max-w-[80%] p-2 rounded-lg text-xs ${
                      message.sender === 'user'
                        ? 'bg-primary text-primary-foreground ml-2'
                        : 'bg-muted text-foreground mr-2'
                    }`}
                  >
                    {message.text}
                  </div>
                </motion.div>
              ))}

              {isTyping && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="flex justify-start"
                >
                  <div className="bg-muted text-foreground p-2 rounded-lg text-xs mr-2">
                    <div className="flex space-x-1">
                      <div className="w-2 h-2 bg-current rounded-full animate-pulse"></div>
                      <div className="w-2 h-2 bg-current rounded-full animate-pulse" style={{ animationDelay: '0.2s' }}></div>
                      <div className="w-2 h-2 bg-current rounded-full animate-pulse" style={{ animationDelay: '0.4s' }}></div>
                    </div>
                  </div>
                </motion.div>
              )}
            </div>

            {/* Input */}
            <div className="p-3 border-t border-border">
              <div className="flex space-x-2">
                <Input
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                  placeholder="कुछ पूछिए..."
                  className="text-xs"
                  onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
                  data-testid="input-chatbot-message"
                />
                <Button 
                  onClick={handleSendMessage} 
                  size="sm" 
                  disabled={!inputValue.trim()}
                  data-testid="button-send-message"
                >
                  <i className="fas fa-paper-plane text-xs"></i>
                </Button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}