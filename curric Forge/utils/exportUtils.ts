
import { Curriculum } from "../types";

export const downloadAsJSON = (curriculum: Curriculum) => {
  const dataStr = JSON.stringify(curriculum, null, 2);
  const dataUri = 'data:application/json;charset=utf-8,' + encodeURIComponent(dataStr);
  
  const exportFileDefaultName = `${curriculum.program_title.replace(/\s+/g, '_')}_curriculum.json`;
  
  const linkElement = document.createElement('a');
  linkElement.setAttribute('href', dataUri);
  linkElement.setAttribute('download', exportFileDefaultName);
  linkElement.click();
};

export const downloadAsPDF = (curriculum: Curriculum) => {
  const { jsPDF } = (window as any).jspdf;
  const doc = new jsPDF();
  
  // Custom Styles
  const primaryColor = [79, 70, 229]; // Indigo-600
  const margin = 14;
  const pageWidth = doc.internal.pageSize.getWidth();
  
  // Header
  doc.setFillColor(15, 23, 42); // Slate-900
  doc.rect(0, 0, pageWidth, 40, 'F');
  
  doc.setTextColor(255, 255, 255);
  doc.setFont("Orbitron", "bold");
  doc.setFontSize(22);
  doc.text("CURRICUFORGE", margin, 20);
  doc.setFont("Inter", "normal");
  doc.setFontSize(10);
  doc.text("AI-POWERED ACADEMIC ARCHITECTURE", margin, 30);
  
  // Program Info
  doc.setTextColor(15, 23, 42);
  doc.setFontSize(18);
  doc.setFont("Inter", "bold");
  doc.text(curriculum.program_title, margin, 55);
  
  doc.setFontSize(10);
  doc.setFont("Inter", "normal");
  doc.text(`Duration: ${curriculum.duration || curriculum.total_days + ' Days'}`, margin, 65);
  doc.text(`Academic Weight: ${curriculum.total_credits} Credits`, margin, 71);
  
  let currentY = 80;

  curriculum.semesters.forEach((sem) => {
    // Page break check for header
    if (currentY > 260) {
      doc.addPage();
      currentY = 20;
    }

    doc.setFontSize(12);
    doc.setFont("Inter", "bold");
    doc.setTextColor(...primaryColor);
    doc.text(`MODULE ${sem.semester}`, margin, currentY);
    currentY += 6;

    const tableData = sem.courses.map(course => [
      course.course_name,
      course.credits.toString(),
      course.topics.slice(0, 3).map(t => t.title).join(", "),
      course.learning_outcomes.map(o => `• ${o}`).join("\n")
    ]);

    (doc as any).autoTable({
      startY: currentY,
      head: [['Course', 'Cr', 'Core Topics', 'Learning Outcomes']],
      body: tableData,
      theme: 'grid',
      margin: { left: margin, right: margin },
      headStyles: { 
        fillColor: primaryColor, 
        fontSize: 9, 
        fontStyle: 'bold',
        halign: 'center'
      },
      styles: { 
        fontSize: 8, 
        cellPadding: 3, 
        overflow: 'linebreak',
        font: 'Inter'
      },
      columnStyles: {
        0: { cellWidth: 35, fontStyle: 'bold' }, // Course Name
        1: { cellWidth: 10, halign: 'center' }, // Credits
        2: { cellWidth: 50 },                  // Topics
        3: { cellWidth: 'auto' }                // Outcomes (Dynamic)
      },
      didDrawPage: (data: any) => {
        currentY = data.cursor.y;
      }
    });

    currentY = (doc as any).lastAutoTable.finalY + 15;
  });

  // Final section check
  if (currentY > 230) {
    doc.addPage();
    currentY = 20;
  }

  // Capstone & Career Paths
  doc.setDrawColor(226, 232, 240); // Slate-200
  doc.line(margin, currentY, pageWidth - margin, currentY);
  currentY += 10;

  doc.setFontSize(12);
  doc.setTextColor(...primaryColor);
  doc.text("CAPSTONE PROJECT", margin, currentY);
  currentY += 8;
  
  doc.setFontSize(10);
  doc.setTextColor(71, 85, 105); // Slate-600
  const splitCapstone = doc.splitTextToSize(curriculum.capstone_project, pageWidth - (margin * 2));
  doc.text(splitCapstone, margin, currentY);
  currentY += splitCapstone.length * 5 + 10;

  doc.setFontSize(12);
  doc.setTextColor(...primaryColor);
  doc.text("CAREER EVOLUTION", margin, currentY);
  currentY += 8;
  
  doc.setFontSize(10);
  doc.setTextColor(71, 85, 105);
  doc.text(curriculum.career_paths.join("  |  "), margin, currentY);

  const fileName = curriculum.program_title.toLowerCase().replace(/\s+/g, '_');
  doc.save(`curricuforge_${fileName}.pdf`);
};
