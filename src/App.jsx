import React from 'react';
import './App.css';

const SpeakerCard = ({ embedId, title, desc, videoUrl, badge = "Spotlight Talk" }) => {
  return (
    <div className="premium-card">
      <div className="video-wrapper">
        <iframe 
          src={`https://www.youtube.com/embed/${embedId}`} 
          title={title} 
          frameBorder="0" 
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
          allowFullScreen
        ></iframe>
      </div>
      
      <div className="card-content">
        <span className="badge">{badge}</span>
        
        <h2 className="card-title">{title}</h2>
        
        <p className="card-desc">
          {desc}
        </p>
        
        <button 
          className="watch-btn"
          onClick={() => window.open(videoUrl, '_blank', 'noopener,noreferrer')}
        >
          WATCH FULL TALK <span className="arrow-icon">→</span>
        </button>
      </div>
    </div>
  );
};

export default function App() {
  return (
    <div className="app-container">
      <SpeakerCard 
        embedId="0Q2l2KBOmC4"
        title="Forge Your Path with Grit and Courage"
        desc="IPS Vishwas Nangare Patil details his incredible journey from a small village to becoming a highly successful officer."
        videoUrl="https://youtu.be/0Q2l2KBOmC4?si=SQv08S_pIlEFK0WX"
      />
      
      <SpeakerCard 
        embedId="ytHTulb0o7E"
        title="From Wobbles to Wins — A Racer's Journey in India"
        desc="Aishwarya Pissay, the first Indian woman to win a World Championship in motorsport on two wheels, shares her inspiring journey."
        videoUrl="https://youtu.be/ytHTulb0o7E?si=cITzjM1iDSxcVnCj"
      />
      
      <SpeakerCard 
        embedId="ApMYZPagXFc"
        title="Reinvention as the Key to Longevity"
        desc="In a world that constantly demands certainty, Tanvi Malhara offers a refreshing perspective: not knowing may be the beginning of something meaningful."
        videoUrl="https://youtu.be/ApMYZPagXFc?si=qR9pcXrA_xI_ah2l"
      />
      
      <SpeakerCard 
        embedId="mbXkdLiX9A8"
        title="From Dreams to Melody: My Musical Journey"
        desc="Bela Shende’s TED Talk reflects on her 25-year journey in music — one shaped by perseverance, learning, and self-discovery."
        videoUrl="https://youtu.be/mbXkdLiX9A8?si=LHAmcZ0G0RRK3In8"
      />
    </div>
  );
}
