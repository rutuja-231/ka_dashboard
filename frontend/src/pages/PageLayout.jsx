import '../App.css';

export default function PageLayout({ title }) {
  return (
    <div className="page">
      <h2 className="page-title">{title}</h2>

      <div className="page-grid">
        <div className="card">Field Visit Summary</div>
        <div className="card">Travel & Distance Analysis</div>
        <div className="card">Attendance Snapshot</div>
        <div className="card">Regional Performance</div>
      </div>
    </div>
  );
}
