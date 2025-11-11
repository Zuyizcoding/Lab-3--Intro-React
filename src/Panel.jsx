function Panel({ isActive, onShow, children }) {
  return (
    <div>
      {isActive ? (
        <div>
          {children}
          <button onClick={onShow}>Hide</button>
        </div>
      ) : (
        <button onClick={onShow}>Show</button>
      )}
    </div>
  );
}

export default Panel;

