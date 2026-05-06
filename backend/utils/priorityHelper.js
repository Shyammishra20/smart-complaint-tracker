const getPriority = (text = "") => {
  const lowerText = text.toLowerCase();

  if (
    lowerText.includes("urgent") ||
    lowerText.includes("not working") ||
    lowerText.includes("no electricity") ||
    lowerText.includes("wifi not working")
  ) {
    return "High";
  }

  if (
    lowerText.includes("slow") ||
    lowerText.includes("delay") ||
    lowerText.includes("issue")
  ) {
    return "Medium";
  }

  return "Low";
};

module.exports = getPriority;