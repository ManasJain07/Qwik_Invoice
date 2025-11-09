import jsPDF from 'jspdf';
import html2canvas from 'html2canvas';

export const exportToPDF = async (elementId, fileName) => {
  const element = document.getElementById(elementId);
  if (!element) {
    throw new Error(`Element with id "${elementId}" not found`);
  }

  try {
    // Generate canvas from HTML
    const canvas = await html2canvas(element, {
      scale: 2,
      useCORS: true,
      backgroundColor: '#ffffff',
      logging: false, // Disable console logging from html2canvas
    });

    if (!canvas) {
      throw new Error('Failed to generate canvas from element');
    }

    const imgData = canvas.toDataURL('image/png');
    if (!imgData || imgData === 'data:,') {
      throw new Error('Failed to generate image data from canvas');
    }

    // Create PDF
    const pdf = new jsPDF({
      orientation: 'portrait',
      unit: 'mm',
      format: 'a4',
    });

    const pdfWidth = pdf.internal.pageSize.getWidth();
    const pdfHeight = (canvas.height * pdfWidth) / canvas.width;

    // Handle cases where content might be too large
    if (pdfHeight > pdf.internal.pageSize.getHeight() * 10) {
      throw new Error('Content is too large to export as PDF');
    }

    pdf.addImage(imgData, 'PNG', 0, 0, pdfWidth, pdfHeight);
    
    // Sanitize filename
    const safeFileName = (fileName || 'invoice').replace(/[^a-z0-9]/gi, '_');
    pdf.save(`${safeFileName}.pdf`);
  } catch (error) {
    console.error('Error generating PDF:', error);
    throw error;
  }
};

export const exportToPNG = async (elementId, fileName) => {
  const element = document.getElementById(elementId);
  if (!element) {
    throw new Error(`Element with id "${elementId}" not found`);
  }

  try {
    const canvas = await html2canvas(element, {
      scale: 2,
      useCORS: true,
      backgroundColor: '#ffffff',
      logging: false, // Disable console logging from html2canvas
    });

    if (!canvas) {
      throw new Error('Failed to generate canvas from element');
    }

    const dataUrl = canvas.toDataURL('image/png');
    if (!dataUrl || dataUrl === 'data:,') {
      throw new Error('Failed to generate image data from canvas');
    }

    // Create download link
    const link = document.createElement('a');
    // Sanitize filename
    const safeFileName = (fileName || 'invoice').replace(/[^a-z0-9]/gi, '_');
    link.download = `${safeFileName}.png`;
    link.href = dataUrl;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  } catch (error) {
    console.error('Error generating PNG:', error);
    throw error;
  }
};

