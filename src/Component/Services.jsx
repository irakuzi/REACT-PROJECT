import Card from './Card'
import Footer from './Footer'

const Services = () => {
  const serviceCards = [
    {
      title: 'Web Development',
      description: 'Build modern, responsive websites with cutting-edge technologies.',
      icon: '💻'
    },
    {
      title: 'Cloud Solutions',
      description: 'Scalable cloud infrastructure and deployment services.',
      icon: '☁️'
    },
    {
      title: 'Data Analytics',
      description: 'Transform your data into actionable business insights.',
      icon: '📊'
    },
    {
      title: 'Mobile Apps',
      description: 'Native and cross-platform mobile application development.',
      icon: '📱'
    },
    {
      title: 'Security',
      description: 'Comprehensive cybersecurity and data protection solutions.',
      icon: '🔒'
    },
    {
      title: 'Consulting',
      description: 'Expert technical consulting and strategic planning services.',
      icon: '🎯'
    }
  ];

  return (
    <div className="dashboard">
      <main className="main-content">
        <h1>SERVICES PROVIDED</h1>
        <div className="cards-container">
          {serviceCards.map((card, index) => (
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

export default Services;
