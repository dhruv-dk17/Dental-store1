import { NextResponse } from 'next/server';
import fs from 'fs';
import path from 'path';
import zlib from 'zlib';

export async function GET() {
  const zipPath = "d:\\dental store\\ezgif-3c47d1ceeae5c768-jpg.zip";
  const destDir = "d:\\dental store\\public\\hero-sequence";

  if (!fs.existsSync(zipPath)) {
    return NextResponse.json({ error: "ZIP archive not found at root folder." }, { status: 404 });
  }

  try {
    fs.mkdirSync(destDir, { recursive: true });
    const data = fs.readFileSync(zipPath);
    let offset = 0;
    let extractedCount = 0;
    const fileNames: string[] = [];

    while (offset < data.length - 30) {
      // Check for Local File Header Signature: PK\x03\x04
      if (data[offset] === 0x50 && data[offset+1] === 0x4b && data[offset+2] === 0x03 && data[offset+3] === 0x04) {
        const compMethod = data.readUInt16LE(offset + 8);
        const compressedSize = data.readUInt32LE(offset + 18);
        const uncompressedSize = data.readUInt32LE(offset + 22);
        const filenameLength = data.readUInt16LE(offset + 26);
        const extraFieldLength = data.readUInt16LE(offset + 28);
        
        const filename = data.toString("utf8", offset + 30, offset + 30 + filenameLength);
        const dataOffset = offset + 30 + filenameLength + extraFieldLength;
        
        if (compressedSize > 0) {
          const ext = path.extname(filename).toLowerCase();
          const isImage = [".jpg", ".jpeg", ".png"].includes(ext);
          const isMacMetadata = filename.includes("__MACOSX") || filename.includes(".DS_Store");
          
          if (isImage && !isMacMetadata) {
            const compressedData = data.subarray(dataOffset, dataOffset + compressedSize);
            let decompressedData: Buffer | null = null;
            
            if (compMethod === 8) { // DEFLATE
              decompressedData = zlib.inflateRawSync(compressedData);
            } else if (compMethod === 0) { // STORED (Uncompressed)
              decompressedData = compressedData;
            }
            
            if (decompressedData) {
              const flatFilename = path.basename(filename);
              const destFilePath = path.join(destDir, flatFilename);
              fs.writeFileSync(destFilePath, decompressedData);
              extractedCount++;
              fileNames.push(flatFilename);
            }
          }
        }
        offset = dataOffset + compressedSize;
      } else {
        offset++;
      }
    }
    
    // Sort names naturally
    fileNames.sort((a, b) => a.localeCompare(b, undefined, { numeric: true, sensitivity: 'base' }));

    return NextResponse.json({
      success: true,
      message: `Pure-JS unzip completed. Extracted ${extractedCount} sequence frames.`,
      count: extractedCount,
      firstFiles: fileNames.slice(0, 5),
      lastFiles: fileNames.slice(-5)
    });
  } catch (err: any) {
    return NextResponse.json({
      success: false,
      error: err.message
    }, { status: 500 });
  }
}
