import { Document, Page } from '@react-pdf/renderer';
import { Heading } from './pdfx/heading/pdfx-heading';
import { Text } from './pdfx/text/pdfx-text';
import { PdfGraph } from './pdfx/graph/pdfx-graph';
import { PdfAlert } from './pdfx/alert/pdfx-alert';
import { PdfCard } from './pdfx/card/pdfx-card';

export function MyDocument() {
  return (
    <Document>
      <Page size="A4" style={{ padding: 40, fontFamily: 'Helvetica' }}>
        <Heading level={1}>Quarterly Report</Heading>
        <Text>Overview of revenue performance for FY2026.</Text>

        <PdfAlert variant="info" title="Heads up">
          This report includes preliminary numbers for Q2 and may change.
        </PdfAlert>

        <PdfCard title="Revenue by Quarter" variant="bordered">
          <PdfGraph
            variant="bar"
            title="Revenue"
            subtitle="FY2026"
            xLabel="Quarter"
            yLabel="Revenue ($)"
            data={[
              { label: 'Q1', value: 4200 },
              { label: 'Q2', value: 6100 },
              { label: 'Q3', value: 5400 },
              { label: 'Q4', value: 7300 },
            ]}
            showValues
          />
        </PdfCard>

        <PdfAlert variant="success" title="On track">
          Revenue is up 18% year over year.
        </PdfAlert>
      </Page>
    </Document>
  );
}
