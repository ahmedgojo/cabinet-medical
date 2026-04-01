import jsPDF from "jspdf";

export function generatePrescriptionPdf({ clinic, consult }) {
  const doc = new jsPDF();
  doc.setFontSize(16);
  doc.text("ORDONNANCE", 105, 18, { align: "center" });

  doc.setFontSize(11);
  doc.text(`${clinic.name}`, 14, 30);
  doc.text(`${clinic.address}`, 14, 36);
  doc.text(`Tél: ${clinic.phone}`, 14, 42);

  doc.setFontSize(12);
  doc.text(`Médecin: ${consult.doctorName} (${consult.specialty})`, 14, 55);
  doc.text(`Patient: ${consult.patientName}`, 14, 62);
  doc.text(`Date: ${new Date(consult.dateISO).toLocaleString()}`, 14, 69);

  doc.setFontSize(12);
  doc.text("Médicaments:", 14, 82);
  doc.setFontSize(11);

  let y = 90;
  (consult.meds || []).forEach((m, i) => {
    const line = `${i + 1}. ${m.name} — ${m.dose} — ${m.frequency} — ${m.duration}`;
    doc.text(line, 14, y);
    y += 7;
    if (y > 270) {
      doc.addPage();
      y = 20;
    }
  });

  y += 6;
  doc.setFontSize(12);
  doc.text("Diagnostic:", 14, y);
  y += 7;
  doc.setFontSize(11);
  doc.text(doc.splitTextToSize(consult.diagnosis || "-", 180), 14, y);

  doc.save(`ordonnance_${consult.rdvId}.pdf`);
}

export function generateInvoicePdf({ clinic, invoice }) {
  const doc = new jsPDF();
  doc.setFontSize(16);
  doc.text("FACTURE", 105, 18, { align: "center" });

  doc.setFontSize(11);
  doc.text(`${clinic.name}`, 14, 30);
  doc.text(`${clinic.address}`, 14, 36);
  doc.text(`Tél: ${clinic.phone}`, 14, 42);

  doc.setFontSize(12);
  doc.text(`Facture: ${invoice.id}`, 14, 58);
  doc.text(`RDV: ${invoice.rdvId}`, 14, 65);
  doc.text(`Patient: ${invoice.patientName}`, 14, 72);
  doc.text(`Médecin: ${invoice.doctorName}`, 14, 79);
  doc.text(`Date: ${new Date(invoice.createdAt).toLocaleString()}`, 14, 86);

  doc.setFontSize(13);
  doc.text(`Montant: ${invoice.amount} DH`, 14, 102);
  doc.setFontSize(12);
  doc.text(`Statut: ${invoice.status}`, 14, 112);

  doc.save(`facture_${invoice.id}.pdf`);
}
