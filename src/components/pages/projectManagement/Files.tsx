import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";

type UploadedFile = {
  id: number;
  name: string;
  account: string;
  profile: string; // Avatar or file preview
  url: string; // File URL for download
};

const Files = () => {
  const [files, setFiles] = useState<UploadedFile[]>([
    {
      id: 1,
      name: "Contract.pdf",
      account: "Marketing",
      profile:
        "https://ui-avatars.com/api/?name=John+Doe&background=0D8ABC&color=fff",
      url: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
    },
    {
      id: 2,
      name: "Design.png",
      account: "Product",
      profile:
        "https://ui-avatars.com/api/?name=Jane+Smith&background=F97316&color=fff",
      url: "https://via.placeholder.com/300.png",
    },
  ]);

  const handleUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const uploadedFiles = e.target.files;
    if (!uploadedFiles) return;

    const newFiles: UploadedFile[] = Array.from(uploadedFiles).map((file) => ({
      id: Date.now() + Math.random(),
      name: file.name,
      account: "General",
      profile:
        "https://ui-avatars.com/api/?name=New+File&background=10B981&color=fff",
      // For demo purposes, use an object URL. In production, upload to server.
      url: URL.createObjectURL(file),
    }));

    setFiles((prev) => [...prev, ...newFiles]);
  };

  const downloadFile = (url: string, name: string) => {
    const link = document.createElement("a");
    link.href = url;
    link.download = name;
    link.click();
  };

  const downloadAllFiles = () => {
    files.forEach((file) => {
      downloadFile(file.url, file.name);
    });
  };

  return (
    <div className="mt-8">
      {/* Header: Upload + Download All */}
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-lg font-bold">Uploaded Files</h2>
        <div className="flex items-center gap-3">
          <Button variant="outline" onClick={downloadAllFiles}>
            Download All
          </Button>
          <label className="cursor-pointer">
            <Input
              type="file"
              multiple
              onChange={handleUpload}
              className="hidden"
            />
            <Button>Upload Files</Button>
          </label>
        </div>
      </div>

      {/* Table */}
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>File Name</TableHead>
            <TableHead>Account</TableHead>
            <TableHead className="text-center">Actions</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {files.length === 0 ? (
            <TableRow>
              <TableCell colSpan={4} className="text-center text-gray-500">
                No files uploaded yet.
              </TableCell>
            </TableRow>
          ) : (
            files.map((file) => (
              <TableRow key={file.id}>
                <TableCell className="font-medium">
                  <div className="flex gap-3 items-center">
                    <img
                      src={file.profile}
                      alt={file.name}
                      className="w-10 h-10 rounded-full"
                    />{file.name}</div></TableCell>
                <TableCell><Badge>
                  {file.account}</Badge></TableCell>
                <TableCell className="text-center">
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => downloadFile(file.url, file.name)}
                  >
                    Download
                  </Button>
                </TableCell>
              </TableRow>
            ))
          )}
        </TableBody>
      </Table>
    </div>
  );
};

export default Files;
