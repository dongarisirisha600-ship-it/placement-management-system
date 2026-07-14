import './App.css';
import heroImage from './assets/hero.png';

const detailCards = [
  {
    title: 'Students',
    count: '120',
    code: 'ST-101',
    location: 'Mothadaka',
    description: 'Total registered students',
  },
  {
    title: 'Absent Students',
    count: '15',
    code: 'AB-205',
    location: 'Mothadaka',
    description: 'Students not present today',
  },
  {
    title: 'Present Students',
    count: '105',
    code: 'PR-306',
    location: 'Mothadaka',
    description: 'Students present today',
  },
];

function App() {
  return (
    <div className="app-shell">
      <div className="main-card">
        <div className="top-section">
          <div className="college-info">
            <p className="badge">Placement Management System</p>
            <h1>Chalapathi Institute of Engineering and Technology</h1>
            <p className="subtext">A complete dashboard for student attendance, placement updates, and campus activity.</p>
          </div>
          <img src={heroImage} alt="College campus illustration" className="main-image" />
        </div>

        <div className="detail-grid">
          {detailCards.map((card) => (
            <a href="#" className="detail-card" key={card.title}>
              <h3>{card.title}</h3>
              <p className="detail-count">{card.count}</p>
              <p>{card.description}</p>
              <p><strong>Code:</strong> {card.code}</p>
              <p><strong>Location:</strong> {card.location}</p>
            </a>
          ))}
        </div>
      </div>
    </div>
  );
}

export default App;
