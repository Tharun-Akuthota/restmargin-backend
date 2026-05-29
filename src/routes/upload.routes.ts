import { Router } from "express";
import { upload } from "../config/multer";
import { authMiddleware, AuthRequest } from "../middleware/auth.middleware";
import prisma from "../config/prisma";
import { processCSV } from "../services/csv.service";

const router = Router();

router.post(
  "/",
  authMiddleware,
  upload.single("file"),
  async (req: AuthRequest, res) => {
    try {
      const file = req.file;

      if (!file) {
        return res.status(400).json({ message: "No file uploaded" });
      }

      const restaurantId = req.user.restaurantId;

      const uploadRecord = await prisma.upload.create({
        data: {
          fileUrl: file.path,
          restaurantId,
          status: "UPLOADED",
        },
      });

      await processCSV({
        filePath: file.path,
        restaurantId,
        uploadId: uploadRecord.id,
      });

      res.status(201).json({
        message: "File uploaded successfully",
        upload: uploadRecord,
      });
    } catch (err) {
      console.error(err);

      return res.status(500).json({
        message: "Upload Failed",
      });
    }
  },
);

export default router;
