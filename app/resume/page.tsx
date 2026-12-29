import { existsSync } from "node:fs";
import { join } from "node:path";
import { Download01Icon, FileAttachmentIcon } from "hugeicons-react";

export const metadata = {
  title: "Resume",
  description: "Samuel Ajayi's Professional Resume / CV.",
  alternates: {
    canonical: "/resume",
  },
};

// Checked at build time: adding public/Samuel_Ajayi_CV.pdf brings the download back.
const hasCv = existsSync(join(process.cwd(), "public", "Samuel_Ajayi_CV.pdf"));

export default function ResumePage() {
  return (
    <div className="mx-auto w-full max-w-2xl px-6 py-12 sm:px-8 sm:pt-20">
      <div className="max-w-2xl">
        <h1 className="text-4xl font-bold tracking-tight text-foreground mb-4">
          Resume
        </h1>
        <p className="text-base text-muted mb-8 leading-7">
          My engineering, product and growth experience.
        </p>

        {hasCv ? (
        <div className="rounded-lg border border-alabaster-grey bg-surface p-6 sm:p-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <div className="p-3 bg-background rounded-lg text-muted">
              <FileAttachmentIcon size={24} />
            </div>
            <div>
              <h2 className="text-lg font-bold text-foreground">Samuel_Ajayi_CV.pdf</h2>
              <p className="text-xs text-muted mt-1">
                Blockchain Developer & Product Manager Resume
              </p>
            </div>
          </div>
          <a
            href="/Samuel_Ajayi_CV.pdf"
            download
            className="inline-flex items-center gap-2 rounded min-h-11 bg-bright-marine px-5 py-2.5 text-sm font-semibold text-background shadow-sm transition hover:bg-foreground w-full sm:w-auto justify-center"
          >
            <Download01Icon size={16} />
            <span>Download PDF</span>
          </a>
        </div>
        ) : (
          <a
            href="mailto:samuelajayi554@gmail.com?subject=Your%20CV"
            className="inline-flex min-h-11 items-center rounded bg-bright-marine px-5 text-base font-semibold text-background transition-colors hover:bg-foreground"
          >
            Email me for my CV
          </a>
        )}
      </div>
    </div>
  );
}
