import Card from './Card'
import Footer from './Footer'

const Term = () => {
  const termCards = [
    {
      title: 'Terms of Service',
      description: 'Review our terms and conditions for using our services.',
      icon: '📋',
      link: '/chairperson'
    },
    {
      title: 'Collaborators',
      description: 'Meet our trusted partners and collaborators.',
      icon: '🤝',
      link: '/collaborators'
    },
    {
      title: 'User Agreement',
      description: 'Understand your rights and responsibilities as a user.',
      icon: '✍️',
      link: '/user-agreement'
    }
  ];

  return (
    <div className="dashboard">
      <main className="main-content">
        <h1>TERMS DIVIDED</h1>
        <div className="cards-container">
          {termCards.map((card, index) => (
            <Card 
              key={index}
              title={card.title}
              description={card.description}
              icon={card.icon}
              image={card.image}
              link={card.link}
            />
          ))}
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default Term;
