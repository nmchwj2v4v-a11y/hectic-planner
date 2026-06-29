type HeaderProps = {
  total: number;
  completed: number;
};

function Header({ total, completed }: HeaderProps) {
  return (
    <header className="header">
      <p className="subtitle">
        Student Productivity System
      </p>

      <h1>Hectic Planner</h1>

      <p className="description">
        Organise your study life in one place.
      </p>

      <div className="summary-row">

        <div className="summary-card">
          <h2>{total}</h2>
          <p>Total Tasks</p>
        </div>

        <div className="summary-card completed">
          <h2>{completed}</h2>
          <p>Completed</p>
        </div>

      </div>
    </header>
  );
}

export default Header;