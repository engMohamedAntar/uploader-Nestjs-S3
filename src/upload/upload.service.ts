import { Injectable } from '@nestjs/common';
import { PutObjectCommand, S3Client } from '@aws-sdk/client-s3';

@Injectable()
export class UploadService {
  private s3Client: S3Client;
  constructor() {
    this.s3Client = new S3Client();
  }

  async upload(fileName: string, file: Buffer) {
    await this.s3Client.send(
      new PutObjectCommand({
        Bucket: 'test-bucket-1758695328637',
        Key: fileName,
        Body: file,
      }),
    );
  }
}
