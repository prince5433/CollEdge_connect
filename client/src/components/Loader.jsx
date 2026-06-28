const Loader = () => {
  return (
    <div className="loader-container">
      {[...Array(3)].map((_, i) => (
        <div key={i} className="skeleton skeleton-card" />
      ))}
    </div>
  );
};

export default Loader;
