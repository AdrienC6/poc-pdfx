import { PDFDownloadLink } from '@react-pdf/renderer';
import { MyDocument } from './components/MyDocument';
import './App.css';

function App() {
  return (
    <div className="App">
      <header className="App-header">
        <h1>PDFx Demo</h1>
        <p>Download a PDF with a graph, alerts and a card.</p>
        <PDFDownloadLink
          document={<MyDocument />}
          fileName="report.pdf"
          style={{
            padding: '12px 24px',
            background: '#2563eb',
            color: '#fff',
            borderRadius: 6,
            textDecoration: 'none',
            fontWeight: 600,
          }}
        >
          {({ loading }) => (loading ? 'Preparing PDF...' : 'Download PDF')}
        </PDFDownloadLink>
      </header>
    </div>
  );
}

export default App;
