import React, { useState, useRef, useEffect } from 'react';
import './BottomSection.css';

const BottomSection = ({ currentLecture }) => {
  const [activeTab, setActiveTab] = useState('about');
  const [messages, setMessages] = useState([
    { type: 'user', text: 'Why do we need variables in Python?' },
    { type: 'ai', text: 'Variables are used to store data values in memory so that we can use and manipulate that data throughout our program.' },
  ]);
  const [input, setInput] = useState('');
  const chatEndRef = useRef(null);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const sendMessage = () => {
    if (!input.trim()) return;
    const userMsg = input.trim();
    setInput('');
    setMessages(prev => [...prev, { type: 'user', text: userMsg }]);
    setTimeout(() => {
      setMessages(prev => [...prev, { type: 'ai', text: 'I’m a demo AI. You can integrate a real backend later.' }]);
    }, 500);
  };

  return (
    <div className="bottom-section">
      <div className="bottom-tabs">
        {[
          ['about', 'About'],
          ['notes', 'Notes'],
          ['resources', 'Resources'],
          ['downloads', 'Downloads'],
          ['ai', 'AI Assistant ✦'],
        ].map(([id, label]) => (
          <button
            key={id}
            className={activeTab === id ? 'active' : ''}
            onClick={() => setActiveTab(id)}
          >
            {label}
          </button>
        ))}
      </div>

      <div className="bottom-content">
        <div className="bottom-left">
          {activeTab === 'about' && (
            <div className="tab-panel">
              <h2>Variables & Data Types</h2>
              <p>
                In this lecture, you will learn about variables in Python and the different data types such as
                <code> int</code>, <code>float</code>, <code>str</code>, <code>bool</code> and more.
              </p>
              <hr />
              <h3>In this lecture you will learn:</h3>
              <ul className="learning-list">
                <li>What is a variable?</li>
                <li>Rules for naming variables</li>
                <li>Different data types in Python</li>
                <li>Examples of each data type</li>
              </ul>
            </div>
          )}
          {activeTab === 'notes' && (
            <div className="tab-panel">
              <h2>Lecture Notes</h2>
              <textarea placeholder="Write your notes here..." />
            </div>
          )}
          {activeTab === 'resources' && (
            <div className="tab-panel">
              <h2>Resources</h2>
              <div className="resource">📄 Python Variables PDF</div>
              <div className="resource">💻 Practice Code</div>
            </div>
          )}
          {activeTab === 'downloads' && (
            <div className="tab-panel">
              <h2>Downloads</h2>
              <button className="download-button">↓ Download Lecture Notes</button>
            </div>
          )}
          {activeTab === 'ai' && (
            <div className="tab-panel">
              <h2>AI Teaching Assistant</h2>
              <p>Ask questions about this lecture.</p>
            </div>
          )}
        </div>

        <div className="bottom-ai">
          <div className="ai-header">
            <div>🤖 <strong>AI Assistant</strong></div>
            <div>↻ ⋮</div>
          </div>
          <div className="chat-area">
            {messages.map((msg, idx) => (
              <div key={idx} className={msg.type === 'user' ? 'user-message' : 'ai-message'}>
                {msg.text}
              </div>
            ))}
            <div ref={chatEndRef} />
          </div>
          <div className="chat-input">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && sendMessage()}
              placeholder="Ask anything about this lecture..."
            />
            <button onClick={sendMessage}>➤</button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BottomSection;