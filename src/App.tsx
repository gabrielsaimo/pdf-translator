import { useState } from 'react';
import PDFUploader from './components/PDFUploader';
import PDFViewer from './components/PDFViewer';

function App() {
  const [selectedFile, setSelectedFile] = useState<File | null>(null);

  const handleFileSelect = (file: File) => {
    setSelectedFile(file);
  };

  const handleClose = () => {
    setSelectedFile(null);
  };

  return (
    <>
      {!selectedFile ? (
        <PDFUploader onFileSelect={handleFileSelect} />
      ) : (
        <PDFViewer file={selectedFile} onClose={handleClose} />
      )}
    </>
  );
}

export default App;
