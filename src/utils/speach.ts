export function speak(text: string) {
  if (!("speechSynthesis" in window)) {
    alert("Speech synthesis is not supported in this browser.");
    return;
  }

  const synth = window.speechSynthesis;

  // Agar pehle se bol raha ho to stop kar do
  synth.cancel();

  const utterance = new SpeechSynthesisUtterance(text);

  // English Voice
  utterance.lang = "en-US";
  utterance.rate = 1;
  utterance.pitch = 1;
  utterance.volume = 1;

  synth.speak(utterance);
}