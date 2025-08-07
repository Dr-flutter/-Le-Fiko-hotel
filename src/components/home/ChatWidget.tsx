import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { MessageCircle, X, Send, User, Bot } from 'lucide-react';

const ChatWidget = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    {
      id: 1,
      type: 'bot',
      message: 'Bonjour ! Je suis l\'assistant virtuel de l\'Hôtel Le Fiko. Comment puis-je vous aider aujourd\'hui ?',
      timestamp: new Date()
    }
  ]);
  const [newMessage, setNewMessage] = useState('');

  const quickReplies = [
    'Réserver une chambre',
    'Voir les tarifs',
    'Services disponibles',
    'Contact téléphone'
  ];

  const handleSendMessage = () => {
    if (!newMessage.trim()) return;

    const userMessage = {
      id: messages.length + 1,
      type: 'user' as const,
      message: newMessage,
      timestamp: new Date()
    };

    setMessages([...messages, userMessage]);

    // Simulate bot response
    setTimeout(() => {
      let botResponse = '';
      const lowerMessage = newMessage.toLowerCase();
      
      if (lowerMessage.includes('réserver') || lowerMessage.includes('reservation')) {
        botResponse = 'Pour réserver une chambre, vous pouvez nous appeler au +237 6 78 83 75 95 ou utiliser notre formulaire en ligne. Souhaitez-vous que je vous redirige vers la page de réservation ?';
      } else if (lowerMessage.includes('tarif') || lowerMessage.includes('prix')) {
        botResponse = 'Nos chambres doubles sont à partir de 20 000 FCFA par nuit. Les tarifs peuvent varier selon la saison. Contactez-nous pour plus de détails !';
      } else if (lowerMessage.includes('service')) {
        botResponse = 'Nous proposons de nombreux services : navette aéroport, Wi-Fi gratuit, restaurant, bar, parking privé, climatisation et réception 24h/24.';
      } else if (lowerMessage.includes('contact') || lowerMessage.includes('téléphone')) {
        botResponse = 'Vous pouvez nous contacter au +237 6 78 83 75 95 ou par email à ibrahim@gmail.com. Notre réception est ouverte 24h/24.';
      } else {
        botResponse = 'Merci pour votre message ! Pour une assistance personnalisée, n\'hésitez pas à nous contacter au +237 6 78 83 75 95. Un de nos conseillers se fera un plaisir de vous aider.';
      }

      const botMessage = {
        id: messages.length + 2,
        type: 'bot' as const,
        message: botResponse,
        timestamp: new Date()
      };

      setMessages(prev => [...prev, botMessage]);
    }, 1000);

    setNewMessage('');
  };

  const handleQuickReply = (reply: string) => {
    setNewMessage(reply);
  };

  return (
    <>
      {/* Chat Toggle Button */}
      <Button
        onClick={() => setIsOpen(!isOpen)}
        className="fixed bottom-6 right-6 z-50 w-14 h-14 rounded-full bg-gradient-primary hover:shadow-glow animate-pulse-glow"
        size="sm"
      >
        {isOpen ? <X className="w-6 h-6" /> : <MessageCircle className="w-6 h-6" />}
      </Button>

      {/* Chat Window */}
      {isOpen && (
        <Card className="fixed bottom-44 right-6 z-50 w-80 h-96 shadow-2xl animate-scale-in">
          <CardHeader className="bg-gradient-primary text-primary-foreground p-2 rounded-t-lg">
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-secondary rounded-full flex items-center justify-center">
                <Bot className="w-5 h-5 text-primary" />
              </div>
              <div>
                <h3 className="font-semibold">Assistant Le Fiko</h3>
                <p className="text-xs opacity-90">En ligne maintenant</p>
              </div>
            </div>
          </CardHeader>

          <CardContent className="p-0 flex flex-col h-full">
            {/* Messages */}
            <div className="flex-1 p-4 space-y-3 overflow-y-auto bg-muted/20">
              {messages.map((msg) => (
                <div
                  key={msg.id}
                  className={`flex ${msg.type === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div className={`flex items-start space-x-2 max-w-[80%] ${msg.type === 'user' ? 'flex-row-reverse space-x-reverse' : ''}`}>
                    <div className={`w-6 h-6 rounded-full flex items-center justify-center ${
                      msg.type === 'user' ? 'bg-primary' : 'bg-secondary'
                    }`}>
                      {msg.type === 'user' ? 
                        <User className="w-3 h-3 text-primary-foreground" /> : 
                        <Bot className="w-3 h-3 text-primary" />
                      }
                    </div>
                    <div className={`p-2 rounded-lg ${
                      msg.type === 'user' 
                        ? 'bg-primary text-primary-foreground' 
                        : 'bg-background border'
                    }`}>
                      <p className="text-sm">{msg.message}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Quick Replies */}
            <div className="p-3 border-t">
              <div className="grid grid-cols-2 gap-2 mb-3">
                {quickReplies.map((reply, index) => (
                  <Button
                    key={index}
                    variant="outline"
                    size="sm"
                    onClick={() => handleQuickReply(reply)}
                    className="text-xs h-8"
                  >
                    {reply}
                  </Button>
                ))}
              </div>

              {/* Message Input */}
              <div className="flex space-x-2">
                <Input
                  value={newMessage}
                  onChange={(e) => setNewMessage(e.target.value)}
                  placeholder="Tapez votre message..."
                  className="flex-1 text-sm"
                  onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
                />
                <Button size="sm" onClick={handleSendMessage}>
                  <Send className="w-4 h-4" />
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      )}
    </>
  );
};

export default ChatWidget;
