import jsPDF from 'jspdf';
import html2canvas from 'html2canvas';

export async function exportToJSON(workspace) {
  const dataStr = JSON.stringify(workspace, null, 2);
  const dataBlob = new Blob([dataStr], { type: 'application/json' });
  const url = URL.createObjectURL(dataBlob);
  const link = document.createElement('a');
  link.href = url;
  link.download = `${workspace.name.replace(/\s+/g, '-')}-${Date.now()}.json`;
  link.click();
  URL.revokeObjectURL(url);
}

export async function exportToPDF(workspace) {
  const gridElement = document.getElementById('grid-canvas-container');

  if (!gridElement) {
    console.error('Grid element not found');
    return;
  }

  try {
    // Capture the grid area as canvas
    const canvas = await html2canvas(gridElement, {
      backgroundColor: '#1a1a1a',
      scale: 2,
      logging: false,
      useCORS: true
    });

    const imgData = canvas.toDataURL('image/png');
    const pdf = new jsPDF({
      orientation: canvas.width > canvas.height ? 'landscape' : 'portrait',
      unit: 'px',
      format: [canvas.width, canvas.height]
    });

    pdf.addImage(imgData, 'PNG', 0, 0, canvas.width, canvas.height);
    pdf.save(`${workspace.name.replace(/\s+/g, '-')}-${Date.now()}.pdf`);
  } catch (error) {
    console.error('Error generating PDF:', error);
  }
}

export async function exportToPNG(workspace) {
  const gridElement = document.getElementById('grid-canvas-container');

  if (!gridElement) {
    console.error('Grid element not found');
    return;
  }

  try {
    const canvas = await html2canvas(gridElement, {
      backgroundColor: '#1a1a1a',
      scale: 2,
      logging: false,
      useCORS: true
    });

    canvas.toBlob((blob) => {
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = `${workspace.name.replace(/\s+/g, '-')}-${Date.now()}.png`;
      link.click();
      URL.revokeObjectURL(url);
    });
  } catch (error) {
    console.error('Error generating PNG:', error);
  }
}

export function loadFromJSON(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = (e) => {
      try {
        const data = JSON.parse(e.target.result);
        resolve(data);
      } catch (error) {
        reject(new Error('Invalid JSON file'));
      }
    };
    reader.onerror = () => reject(new Error('Error reading file'));
    reader.readAsText(file);
  });
}
