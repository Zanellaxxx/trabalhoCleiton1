import './GridBlock.css';

function GridBlock({ number }) {
  return (
    <div className="grid-block">
      <span>{number}</span>
    </div>
  );
}

export default GridBlock;