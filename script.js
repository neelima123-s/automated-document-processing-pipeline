async function processFile() {
  const file = document.getElementById("fileInput").files[0];
  if (!file) return alert("Upload file");

  const output = document.getElementById("output");
  output.innerText = "Processing...";

  const { data: { text } } = await Tesseract.recognize(file, 'eng');

  // Extract fields using Regex
  const name = text.match(/Name[:\- ]+(.*)/i)?.[1] || "Not Found";
  const amount = text.match(/Amount[:\- ]+(\d+)/i)?.[1] || "Not Found";
  const date = text.match(/Date[:\- ]+([\d\/\-]+)/i)?.[1] || "Not Found";
  const id = text.match(/ID[:\- ]+(\w+)/i)?.[1] || "Not Found";

  // Validation
  let validation = {
    name: name !== "Not Found",
    amount: !isNaN(amount),
    date: date !== "Not Found",
    id: id !== "Not Found"
  };

  // Action Trigger
  let action = "Rejected ❌";
  if (validation.name && validation.amount && validation.date && validation.id) {
    action = "Approved ✅";
  }

  // Output JSON
  const result = {
    name,
    amount,
    date,
    id,
    validation,
    action
  };

  output.innerText = JSON.stringify(result, null, 2);
}