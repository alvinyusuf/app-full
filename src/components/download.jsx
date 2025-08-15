export function DownloadExcel() {
  const handleDownload = () => {
    fetch("/api/export-excel")
      .then(res => res.blob())
      .then(blob => {
        const url = window.URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = url;
        a.download = "produk.xlsx";
        a.click();
      });
  };

  return <button className="btn btn-ghost rounded-xl w-full" onClick={handleDownload}>Download Excel</button>;
}

export function DownloadPDF() {
  const handleDownload = async () => {
    const res = await fetch("/api/export-pdf");
    if (!res.ok) {
      console.error("Failed to fetch PDF");
      return;
    }

    const blob = await res.blob();
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "produk.pdf";
    document.body.appendChild(a);
    a.click();
    a.remove();

    setTimeout(() => window.URL.revokeObjectURL(url), 1000);
  };

  return <button className="btn btn-ghost rounded-xl w-full" onClick={handleDownload}>Download PDF</button>;
}
