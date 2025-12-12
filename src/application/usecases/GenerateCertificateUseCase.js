import PDFDocument from "pdfkit";
import { v4 as uuid } from "uuid";
import fs from "fs";
import path from "path";

export class GenerateCertificateUseCase {
  constructor(eventRepo, registrationRepo, userRepo) {
    this.eventRepo = eventRepo;
    this.registrationRepo = registrationRepo;
    this.userRepo = userRepo;
  }

  async execute(registrationId, userId) {
    const reg = await this.registrationRepo.findById(registrationId);
    if (!reg) throw new Error("Inscrição não encontrada");

    if (reg.usuarioId !== userId)
      throw new Error("Você não pode gerar certificado de outra pessoa");

    const user = await this.userRepo.findById(userId);
    const event = await this.eventRepo.findById(reg.eventoId);

    if (!["aprovada", "confirmada"].includes(reg.status))
      throw new Error("Inscrição não está aprovada");

    if (reg.nCheckinsRealizados < event.nCheckinsPermitidos)
      throw new Error("Você não atingiu o número mínimo de check-ins");

    // Gerar código único de verificação
    const codigo = uuid();

    // Caminho onde o PDF será gerado
    const folder = path.resolve("certificados");
    if (!fs.existsSync(folder)) fs.mkdirSync(folder);

    const filePath = path.join(folder, `${codigo}.pdf`);

    // Criar documento PDF
    const doc = new PDFDocument();

    const stream = fs.createWriteStream(filePath);
    doc.pipe(stream);

    // Título
    doc
      .fontSize(26)
      .text("CERTIFICADO DE PARTICIPAÇÃO", { align: "center" })
      .moveDown(2);

    // Corpo
    doc
      .fontSize(16)
      .text(`Certificamos que o(a) participante:`, { align: "center" })
      .moveDown(1);

    doc
      .fontSize(22)
      .text(user.nome, { align: "center", bold: true })
      .moveDown(1.5);

    doc
      .fontSize(16)
      .text(`Participou do evento:`, { align: "center" })
      .moveDown(1);

    doc
      .fontSize(20)
      .text(event.titulo, { align: "center" })
      .moveDown(1.5);

    doc
      .fontSize(14)
      .text(
        `Realizado no dia ${new Date(event.dataInicio).toLocaleDateString()}`,
        { align: "center" }
      )
      .moveDown(1);

    doc
      .fontSize(14)
      .text(`Carga horária: ${event.cargaHoraria}h`, { align: "center" })
      .moveDown(2);
    doc
      .fontSize(12)
      .text(`Código de verificação: ${codigo}`, { align: "center" })
      .moveDown(2);

    doc
      .fontSize(14)
      .text(`_____________________________________`, { align: "center" })
      .text(`${event.organizadorNome}`, { align: "center" })
      .text(`Organizador`, { align: "center" });

    doc.end();
    return {
      message: "Certificado gerado com sucesso",
      codigo,
      url: `/api/certificates/${codigo}`
    };
  }
}
