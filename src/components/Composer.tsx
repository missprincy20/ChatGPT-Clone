import { useRef } from "react";
interface ComposerProps {
    value: string;
    onChange: (content: string) => void;
    onSend: (content: string) => void;
    model: string;
    onModelChange: (model: string) => void;
}

export default function Composer({ value, onChange, onSend, model, onModelChange }: ComposerProps) {

    const recognitionRef = useRef<any>(null);

const startListening = () => {
    console.log("Mic button clicked");

  const SpeechRecognition =
    (window as any).SpeechRecognition ||
    (window as any).webkitSpeechRecognition;

  if (!SpeechRecognition) {
    alert("Speech Recognition is not supported in this browser.");
    return;
  }

  const recognition = new SpeechRecognition();

  recognition.lang = "en-US"; // Hindi ke liye "hi-IN"
  recognition.interimResults = false;
  recognition.maxAlternatives = 1;

  recognition.onresult = (event: any) => {
    const transcript = event.results[0][0].transcript;

    // Input box me text dikhana
    onChange(transcript);

    // Automatically send karna
    setTimeout(() => {
        onChange(transcript);
        onSend(transcript);
    }, 100);
};

  recognition.start();

  recognitionRef.current = recognition;
};




    return (

        <div className="flex items-center bg-white rounded-full p-2 mx-4 mb-6"> 
            <input
                value={value}
                onChange={(e) => onChange(e.target.value)}
                placeholder="Type your message..."
                className="flex-1 pl-4 outline-none bg-transparent"
                type="text"
                onKeyDown={(e) => {
                    if (e.key === "Enter" && !e.shiftKey) {
                        e.preventDefault();
                        onSend(value);
                    }
                }}
            >
            </input>

            <select
                aria-label="Select model"
                value={model}
                onChange={(e: any) => onModelChange(e.target.value)}
                className="outline-none bg-transparent text-black"
            >
                <option> llama-3.1-8b-instant </option>
                <option> llama-3.3-70b-versatile </option>
                <option> openai/gpt-oss-120b </option>

            </select>

            <button
            onClick={startListening}
            className="ml-2 bg-blue-600 text-white px-4 py-2 rounded-full"
            >
                🎤
            </button>


            <button 
                disabled={value.trim() === ""}
                onClick={() => onSend(value)}
                className="ml-2 bg-black text-white disabled:opacity-50 disabled:cursor-not-allowed px-4 py-2 rounded-full"
            >
                Send
            </button>
            
        </div>
    )

}