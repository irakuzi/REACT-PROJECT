import Card from './Card'
import Footer from './Footer'

const AboutUs = () => {
  const aboutCards = [
    {
      title: 'Our Mission',
      description: 'Empowering businesses through innovative technology solutions.',
      icon: '🎯',
      link: '/mission'
    },
    {
      title: 'Our Team',
      description: 'Expert professionals dedicated to your success.',
      icon: '👥',
      link: '/team'
    },
    {
      title: 'Our Values',
      description: 'Integrity, innovation, and customer-first approach.',
      icon: '⭐',
      link: '/values'
    }
  ];

  return (
    <div className="dashboard">
      <main className="main-content">
        <h1>THIS IS ABOUT US</h1>
        <div className="cards-container">
          {aboutCards.map((card, index) => (
            <Card 
              key={index}
              title={card.title}
              description={card.description}
              icon={card.icon}
              link={card.link}
            />
          ))}
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default AboutUs;
