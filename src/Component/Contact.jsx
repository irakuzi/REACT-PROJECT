import Card from './Card'
import Footer from './Footer'

const Contact = () => {
  const contactCards = [
    {
      title: 'Email Support',
      description: 'Reach us at contact@garden.com for inquiries.',
      icon: '📧'
    },
    {
      title: 'Phone Support',
      description: 'Call us at +1 234 567 8900 for immediate assistance.',
      icon: '📞'
    },
    {
      title: 'Live Chat',
      description: 'Connect with our support team in real-time.',
      icon: '💬'
    }
  ];

  return (
    <div className="dashboard">
      <main className="main-content">
        <h1>CONTACT US</h1>
        <div className="cards-container">
          {contactCards.map((card, index) => (
            <Card 
              key={index}
              title={card.title}
              description={card.description}
              icon={card.icon}
            />
          ))}
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default Contact;
