// import Composer from "./components/Composer";
// import MessagesContainer from "./components/MessagesContainer";
// import useChat from "./hooks/useChat";

// function App() {

//   const {
//         messages,
//         input,
//         setInput,
//         sendMessage,
//         isLoading,
//         error,
//         retry,
//         model,
//         setModel
//     } = useChat();

//   return (
//     <div className="flex h-dvh flex-col bg-red-200 text-slate-90">
//       <MessagesContainer messages={messages} isLoading={isLoading} error={error} retry={retry} />
//       <Composer value={input} onChange={setInput} onSend={sendMessage} model={model} onModelChange={setModel} />
//     </div>
//   )
// }

// export default App

import Composer from "./components/Composer";
import MessagesContainer from "./components/MessagesContainer";
import useChat from "./hooks/useChat";

function App() {

  const {
        messages,
        input,
        setInput,
        sendMessage,
        isLoading,
        error,
        retry,
        model,
        setModel
    } = useChat();

  return (
    <div className="flex h-dvh flex-col bg-pink-200 text-slate-90">
      <MessagesContainer messages={messages} isLoading={isLoading} error={error} retry={retry} />
      <Composer value={input} onChange={setInput} onSend={sendMessage} model={model} onModelChange={setModel} />
    </div>
  )
}

export default App


// import { useState } from "react";
// import Composer from "./components/Composer";
// import MessagesContainer from "./components/MessagesContainer";
// import useChat from "./hooks/useChat";

// function App() {
//   const {
//     messages,
//     input,
//     setInput,
//     sendMessage,
//     isLoading,
//     error,
//     retry,
//     model,
//     setModel
//   } = useChat();

//   // ✅ Active section state
//   const [activeSection, setActiveSection] = useState("dashboard");

//   const menuItems = [
//     { id: "dashboard", label: "🏠 Dashboard" },
//     { id: "resume", label: "📄 Resume Analyzer" },
//     { id: "coding", label: "💻 Coding Practice" },
//     { id: "aptitude", label: "🧠 Aptitude" },
//     { id: "interview", label: "🎤 Mock Interview" },
//     { id: "company", label: "🏢 Company Prep" },
//     { id: "planner", label: "📅 Daily Planner" },
//     { id: "progress", label: "📊 Progress Tracker" }
//   ];

//   return (
//     <div className="app">

//       {/* Sidebar */}
//       <div className="sidebar"> 
//         <h2>Placement Agent</h2> 
//         <ul> {menuItems.map((item) => ( <li key={item.id}> {item.label}</li> ))} 
//         </ul> {menuItems.map((item) => ( <button key={item.id} onClick={() => setActiveSection(item.id)} className={activeSection === item.id ? "active" : ""} > {item.label} </button> ))} </div>
      

//       {/* Chat Area */}
//       <div className="chat-area">
//         <MessagesContainer
//           messages={messages}
//           isLoading={isLoading}
//           error={error}
//           retry={retry}
//         />

//         <Composer
//           value={input}
//           onChange={setInput}
//           onSend={sendMessage}
//           model={model}
//           onModelChange={setModel}
//         />
//       </div>

//     </div>
//   );
// }

// export default App;
