import { useState } from "react";
import axios from "axios";

export default function App() {

  const [resume, setResume] = useState(null);

  const [emails, setEmails] = useState("");

  const [subject, setSubject] = useState("");

  const [message, setMessage] = useState("");

  const [logs, setLogs] = useState([
    "System Ready..."
  ]);

  const [isSending, setIsSending] = useState(false);

  const [isPaused, setIsPaused] = useState(false);

  const [stopSending, setStopSending] = useState(false);

  // Upload Resume
  const handleResumeUpload = (e) => {

    const file = e.target.files[0];

    if (file) {

      setResume(file);

      setLogs((prev) => [
        ...prev,
        `Resume uploaded: ${file.name}`
      ]);
    }
  };

  // Sleep Function
  const sleep = (ms) => {
    return new Promise((resolve) => setTimeout(resolve, ms));
  };

  // Start Sending
  const handleStart = async () => {

    if (!resume) {

      setLogs((prev) => [
        ...prev,
        "Please upload resume first."
      ]);

      return;
    }

    if (!emails) {

      setLogs((prev) => [
        ...prev,
        "Please enter HR emails."
      ]);

      return;
    }

    try {

      setIsSending(true);

      setLogs((prev) => [
        ...prev,
        "Uploading resume..."
      ]);

      // Upload Resume
      const uploadData = new FormData();

      uploadData.append("file", resume);

      await axios.post(
        "http://127.0.0.1:8000/upload-resume",
        uploadData,
        {
          headers: {
            "Content-Type": "multipart/form-data",
          },
        }
      );

      setLogs((prev) => [
        ...prev,
        "Resume uploaded successfully."
      ]);

      // Start Email Automation
      setLogs((prev) => [
        ...prev,
        "Starting email automation..."
      ]);

      const emailData = new FormData();

      emailData.append(
        "emails",
        emails
      );

      emailData.append(
        "subject",
        subject || "Job Application"
      );

      emailData.append(
        "message",
        message || "Please find my resume attached."
      );

      emailData.append(
      "filename",
       resume.name
      );

      console.log("Sending Data:");

      console.log({
        emails,
        subject,
        message
      });

      const response = await axios.post(
        "http://127.0.0.1:8000/send-emails",
        emailData,
        {
          headers: {
            "Content-Type": "multipart/form-data",
          },
        }
      );

      const backendLogs = response.data.logs;

      backendLogs.forEach((log) => {

        setLogs((prev) => [
          ...prev,
          log
        ]);

      });

    } catch (error) {

      console.log(error);

      setLogs((prev) => [
        ...prev,
        "Something went wrong."
      ]);

    } finally {

      setIsSending(false);

    }
  };

  return (

    <div className="min-h-screen bg-slate-900 text-white p-6">

      {/* Header */}
      <div className="mb-8">

        <h1 className="text-4xl font-bold">
          SmartApply AI
        </h1>

        <p className="text-slate-400 mt-2">
          Automated Resume Email Sender
        </p>

      </div>

      {/* Top Grid */}
      <div className="grid md:grid-cols-2 gap-6">

        {/* Upload Resume */}
        <div className="bg-slate-800 p-6 rounded-2xl shadow-lg">

          <h2 className="text-2xl font-semibold mb-4">
            Upload Resume
          </h2>

          <div className="border-2 border-dashed border-slate-600 rounded-xl p-10 text-center">

            <input
              type="file"
              onChange={handleResumeUpload}
            />

            {resume && (

              <p className="mt-4 text-green-400">
                {resume.name}
              </p>

            )}

          </div>

        </div>

        {/* Automation Settings */}
        <div className="bg-slate-800 p-6 rounded-2xl shadow-lg">

          <h2 className="text-2xl font-semibold mb-4">
            Automation Settings
          </h2>

          <div className="mb-4">

            <label className="block mb-2">
              Delay Between Emails (sec)
            </label>

            <input
              type="number"
              defaultValue="45"
              className="w-full p-3 rounded-lg bg-slate-700 outline-none"
            />

          </div>

          <div>

            <label className="block mb-2">
              Daily Email Limit
            </label>

            <input
              type="number"
              defaultValue="30"
              className="w-full p-3 rounded-lg bg-slate-700 outline-none"
            />

          </div>

        </div>

      </div>

      {/* HR Emails */}
      <div className="bg-slate-800 p-6 rounded-2xl shadow-lg mt-6">

        <h2 className="text-2xl font-semibold mb-4">
          HR Emails
        </h2>

        <textarea
          placeholder="Enter emails separated by commas..."
          value={emails}
          onChange={(e) => setEmails(e.target.value)}
          className="w-full h-40 p-4 rounded-xl bg-slate-700 outline-none"
        />

      </div>

      {/* Email Content */}
      <div className="bg-slate-800 p-6 rounded-2xl shadow-lg mt-6">

        <h2 className="text-2xl font-semibold mb-4">
          Email Message
        </h2>

        <input
          type="text"
          placeholder="Email Subject"
          value={subject}
          onChange={(e) => setSubject(e.target.value)}
          className="w-full p-3 rounded-lg bg-slate-700 outline-none mb-4"
        />

        <textarea
          placeholder="Write your email..."
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          className="w-full h-52 p-4 rounded-xl bg-slate-700 outline-none"
        />

      </div>

      {/* Buttons */}
      <div className="flex gap-4 mt-8">

        <button
          onClick={handleStart}
          disabled={isSending}
          className="bg-blue-600 hover:bg-blue-700 px-6 py-3 rounded-xl font-semibold transition disabled:opacity-50"
        >
          {isSending ? "Sending..." : "Start Sending"}
        </button>

        <button
          onClick={() => {

            setIsPaused(!isPaused);

            setLogs((prev) => [
              ...prev,
              !isPaused
                ? "Automation paused."
                : "Automation resumed."
            ]);
          }}
          className="bg-yellow-600 hover:bg-yellow-700 px-6 py-3 rounded-xl font-semibold transition"
        >
          {isPaused ? "Resume" : "Pause"}
        </button>

        <button
          onClick={() => {

            setStopSending(true);

            setLogs((prev) => [
              ...prev,
              "Automation stopped."
            ]);

          }}
          className="bg-red-600 hover:bg-red-700 px-6 py-3 rounded-xl font-semibold transition"
        >
          Stop
        </button>

      </div>

      {/* Logs */}
      <div className="bg-slate-800 p-6 rounded-2xl shadow-lg mt-8">

        <h2 className="text-2xl font-semibold mb-4">
          Live Logs
        </h2>

        <div className="bg-black rounded-xl p-4 h-60 overflow-y-auto font-mono text-green-400 space-y-2">

          {logs.map((log, index) => (

            <p key={index}>
              {log}
            </p>

          ))}

        </div>

      </div>

    </div>
  );
}