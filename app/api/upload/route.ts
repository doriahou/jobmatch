import { serverUploadFile, DifyServerError } from "@/lib/difyServer";

export async function POST(request: Request) {
  try {
    const form = await request.formData();
    const file = form.get("file");

    if (!(file instanceof File)) {
      return Response.json({ error: "Choose a valid resume file." }, { status: 400 });
    }

    const workflow = form.get("workflow") === "interview" ? "interview" : "analysis";
    const fileId = await serverUploadFile(file, workflow);
    return Response.json({ file_id: fileId });
  } catch (err) {
    const status = err instanceof DifyServerError ? err.status : 500;
    const message = status === 429
      ? "Too many requests. Wait a moment and try again."
      : "We couldn’t upload your resume. Please try again.";
    return Response.json({ error: message, code: err instanceof DifyServerError ? "DIFY_ERROR" : "INTERNAL" }, { status });
  }
}
