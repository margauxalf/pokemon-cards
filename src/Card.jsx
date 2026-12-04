const Card = ({ children, color }) => {
  return (
    <div className="card" style={{ backgroundColor: color }}>
      {children}
    </div>
  );
};

export default Card;
