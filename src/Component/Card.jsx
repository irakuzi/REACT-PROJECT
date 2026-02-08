const Card = ({ title, description, icon, link, image }) => {
  return (
    <div 
      className="card" 
      style={image ? { backgroundImage: `url(${image})`, backgroundSize: 'cover', backgroundPosition: 'center' } : {}}
    >
      {!image && <div className="card-icon">{icon}</div>}
      <h3 className="card-title">{title}</h3>
      <p className="card-description">{description}</p>
      {link && <a href={link} className="card-link">Learn More</a>}
    </div>
  );
};

export default Card;
