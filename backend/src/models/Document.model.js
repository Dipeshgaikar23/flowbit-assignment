import mongoose from 'mongoose';

const documentSchema = new mongoose.Schema(
  {
    _id: String,
    name: {
      type: String,
      required: true,
    },
    filePath: String,
    fileSize: Number,
    fileType: String,
    status: {
      type: String,
      enum: ['pending', 'processing', 'processed', 'failed'],
      default: 'pending',
      index: true,
    },
    organizationId: {
      type: String,
      required: true,
      index: true,
    },
    departmentId: {
      type: String,
      required: true,
      index: true,
    },
    uploadedById: {
      type: String,
      required: true,
      index: true,
    },
    metadata: {
      docId: String,
      userId: String,
      organizationId: String,
      departmentId: String,
      templateId: String,
      templateName: String,
      title: String,
      description: String,
      uploadedAt: Date,
      originalFileName: String,
      uploadedBy: String,
    },
    isValidatedByHuman: {
      type: Boolean,
      default: false,
    },
    extractedData: {
      llmData: {
        invoice: {
          value: {
            invoiceId: { value: String, confidence: String },
            invoiceDate: { value: Date, confidence: String },
            deliveryDate: { value: Date, confidence: String },
          },
        },
        vendor: {
          value: {
            vendorName: { value: String, confidence: String },
            vendorPartyNumber: { value: String, confidence: String },
            vendorAddress: { value: String, confidence: String },
            vendorTaxId: { value: String, confidence: String },
          },
        },
        payment: {
          value: {
            dueDate: { value: Date, confidence: String },
            paymentTerms: { value: String, confidence: String },
            bankAccountNumber: { value: String, confidence: String },
            BIC: { value: String, confidence: String },
            accountName: { value: String, confidence: String },
            netDays: { value: Number, confidence: String },
            discountPercentage: { value: String, confidence: String },
            discountDays: { value: Number, confidence: String },
            discountDueDate: { value: Date, confidence: String },
            discountedTotal: { value: String, confidence: String },
          },
        },
        summary: {
          value: {
            documentType: { value: String, confidence: String },
            subTotal: { value: Number, confidence: String },
            totalTax: { value: Number, confidence: String },
            invoiceTotal: { value: Number, confidence: String },
            currencySymbol: { value: String, confidence: String },
          },
        },
        customer: {
          value: {
            customerName: { value: String, confidence: String },
            customerAddress: { value: String, confidence: String },
          },
        },
        lineItems: {
          value: {
            items: {
              value: [
                {
                  srNo: { value: Number, confidence: String },
                  description: { value: String, confidence: String },
                  quantity: { value: Number, confidence: String },
                  unitPrice: { value: Number, confidence: String },
                  totalPrice: { value: Number, confidence: String },
                  Sachkonto: { value: String, confidence: String },
                  BUSchluessel: { value: String, confidence: String },
                },
              ],
            },
          },
        },
      },
      savedAt: Date,
      savedBy: String,
      isEdited: Boolean,
      lastValidatedAt: Date,
      validatedBy: String,
    },
    processedAt: Date,
    validatedData: {
      lastValidatedAt: Date,
      validatedBy: String,
      status: String,
    },
  },
  {
    timestamps: true,
    collection: 'documents',
  }
);

// Indexes for better query performance
documentSchema.index({ status: 1, createdAt: -1 });
documentSchema.index({ 'extractedData.llmData.invoice.value.invoiceId.value': 1 });
documentSchema.index({ 'extractedData.llmData.vendor.value.vendorName.value': 1 });

export default mongoose.model('Document', documentSchema);