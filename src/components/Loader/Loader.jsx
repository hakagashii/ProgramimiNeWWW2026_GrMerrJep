import './Loader.css';

// Treguesi "Duke u ngarkuar..." ndërkohë që fetch() merr të dhënat
function Loader({ text = 'Duke u ngarkuar...' }) {
  return (
    <div className="loader" role="status">
      <span className="loader__spinner" />
      <span>{text}</span>
    </div>
  );
}

export default Loader;
