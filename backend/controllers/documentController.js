import Document from '../models/Document.js';
import Flashcard from '../models/Flashcard.js';
import Quiz from '../models/Quiz.js';
import { extractTextFromPDF } from '../utils/pdfParser.js';
import { chunkText } from '../utils/textChunker.js';
import mongoose from 'mongoose';
import crypto from 'crypto';
import { deletePdfAsset, uploadPdfBuffer } from '../config/cloudinary.js';

// @desc    Upload PDF document
// @route   POST /api/documents/upload
// @access  Private
export const uploadDocument = async (req, res, next) => {
  let cloudinaryAsset;
  try {
    if (!req.file) {
  return res.status(400).json({
    success: false,
    error: 'Please upload a PDF file',
    statusCode: 400
  });
}

const { title } = req.body;

if (!title) {
  return res.status(400).json({
    success: false,
    error: 'Please provide a document title',
    statusCode: 400
  });
}

if (!process.env.CLOUDINARY_CLOUD_NAME || !process.env.CLOUDINARY_API_KEY || !process.env.CLOUDINARY_API_SECRET) {
  return res.status(500).json({
    success: false,
    error: 'PDF storage is not configured on the server',
    statusCode: 500,
  });
}

const cloudinaryPublicId = `document-${req.user._id}-${crypto.randomUUID()}`;
cloudinaryAsset = await uploadPdfBuffer(req.file.buffer, cloudinaryPublicId);

// Create document record
const document = await Document.create({
  userId: req.user._id,
  title,
  fileName: req.file.originalname,
  filePath: cloudinaryAsset.secure_url,
  cloudinaryPublicId: cloudinaryAsset.public_id,
  cloudinaryResourceType: cloudinaryAsset.resource_type,
  fileSize: req.file.size,
  status: 'processing'
});

// Process PDF in background (in production, use a queue like Bull)
processPDF(document._id, req.file.buffer).catch(err => {
  console.error('PDF processing error:', err);
});

res.status(201).json({
  success: true,
  data: document,
  message: 'Document uploaded successfully. Processing in progress...'
});
  } catch (error) {
    // Avoid leaving an unreferenced Cloudinary asset if the database write fails.
    if (cloudinaryAsset?.public_id) {
      await deletePdfAsset(cloudinaryAsset.public_id).catch((cleanupError) => {
        console.error('Cloudinary cleanup error:', cleanupError);
      });
    }
    next(error);
  }
};

// helper function to process pdf
const processPDF = async (documentId, fileBuffer) => {
   try {
  const { text } = await extractTextFromPDF(fileBuffer);

  // Create chunks
  const chunks = chunkText(text, 500, 50);

  // Update document
  await Document.findByIdAndUpdate(documentId, {
    extractedText: text,
    chunks: chunks,
    status: 'ready'
  });

  console.log(`Document ${documentId} processed successfully`);
} catch (error) {
  console.error(`Error processing document ${documentId}:`, error);

  await Document.findByIdAndUpdate(documentId, {
    status: 'failed'
  });
}
};

// @desc    Get all user documents
// @route   GET /api/documents
// @access  Private
export const getDocuments = async (req, res, next) => {
 try {
const documents = await Document.aggregate([
  {
    $match: { userId: new mongoose.Types.ObjectId(req.user._id) }
  },
  {
    $lookup: {
      from: 'flashcards',
      localField: '_id',
      foreignField: 'documentId',
      as: 'flashcardSets'
    }
  },
  {
    $lookup: {
      from: 'quizzes',
      localField: '_id',
      foreignField: 'documentId',
      as: 'quizzes'
    }
  },
  {
    $addFields: {
      flashcardCount: { $size: '$flashcardSets' },
      quizCount: { $size: '$quizzes' }
    }
  },
  {
    $project: {
      extractedText: 0,
      chunks: 0,
      flashcardSets: 0,
      quizzes: 0
    }
  },
  {
    $sort: { uploadDate: -1 }
  }
]);

res.status(200).json({
  success: true,
  count: documents.length,
  data: documents
})
  } catch (error) {
    next(error);
  }
};

// @desc    Get single document with chunks
// @route   GET /api/documents/:id
// @access  Private
export const getDocument = async (req, res, next) => {
  try {
    const document = await Document.findOne({
      _id: req.params.id,
      userId: req.user._id
    });

    if (!document) {
      return res.status(404).json({
        success: false,
        error: 'Document not found',
        statusCode: 404
      });
    }

    // Get counts of associated flashcards and quizzes
    const flashcardCount = await Flashcard.countDocuments({ documentId: document._id, userId: req.user._id });
    const quizCount = await Quiz.countDocuments({ documentId: document._id, userId: req.user._id });

    // Update last accessed
    document.lastAccessed = Date.now();
    await document.save();

    // Combine document data with counts
    const documentData = document.toObject();
    documentData.flashcardCount = flashcardCount;
    documentData.quizCount = quizCount;

    res.status(200).json({
      success: true,
      data: documentData
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Delete document
// @route   DELETE /api/documents/:id
// @access  Private
export const deleteDocument = async (req, res, next) => {
try {
    const document = await Document.findOne({
  _id: req.params.id,
  userId: req.user._id
});

if (!document) {
  return res.status(404).json({
    success: false,
    error: 'Document not found',
    statusCode: 404
  });
}
// Delete the Cloudinary asset when available (older local records have no public ID).
if (document.cloudinaryPublicId) {
  await deletePdfAsset(document.cloudinaryPublicId, document.cloudinaryResourceType);
}

// Delete document
await document.deleteOne();

res.status(200).json({
  success: true,
  message: 'Document deleted successfully'
});
  } catch (error) {
    next(error);
  }
};

