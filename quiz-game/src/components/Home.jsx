import React from 'react';
import { Gamepad2, Brain, Activity, Target } from 'lucide-react';

const Home = ({ onSelectGame }) => {
  return (
    <div className="home" style={{ width: '100%' }}>
      <div className="hero-banner">
        <div style={{ zIndex: 2 }}>
          <h2 className="hero-title" style={{ fontSize: '3rem', letterSpacing: '-1px' }}>
            PLAY <span>HORIZON</span>
          </h2>
          <p className="hero-subtitle" style={{ maxWidth: '26rem' }}>
            Your arcade in one place—pick a game below and start playing in seconds.
          </p>
        </div>
        <img
          src="https://png.pngtree.com/thumb_back/fw800/background/20231219/pngtree-game-c4d-entertainment-game-background-image_15523486.png"
          alt="Gaming scene"
          referrerPolicy="no-referrer"
          style={{
            width: 'min(100%, 320px)',
            maxHeight: '220px',
            objectFit: 'contain',
            zIndex: 2,
            borderRadius: '16px',
            filter: 'drop-shadow(0 16px 32px rgba(0, 0, 0, 0.45))',
          }}
        />
      </div>

      <h3 className="section-title">
        <Gamepad2 size={24} color="var(--primary)" /> 
        Available Games
      </h3>
      
      <div className="game-grid">
        
        <div className="game-card sudoku" onClick={() => onSelectGame('sudoku')}>
          <div className="game-icon">
            <img
              src="https://media.madebyteachers.com/wp-content/uploads/2023/03/29183747/100-sudoku-easy-tpt.png"
              alt="Sudoku"
              referrerPolicy="no-referrer"
              style={{ width: '100%', height: '100%', objectFit: 'cover', borderRadius: '16px' }}
            />
          </div>
          <h3>Sudoku</h3>
          <p>The ultimate test of logic and deduction. Challenge your mind.</p>
        </div>

        <div className="game-card snake" onClick={() => onSelectGame('snake')}>
          <div className="game-icon" style={{ background: 'transparent', border: 'none', boxShadow: 'none' }}>
            <img
              src="https://www.coolmathgames.com/sites/default/files/Snake_OG-logo.jpg"
              alt="Neon Snake"
              referrerPolicy="no-referrer"
              style={{ width: '100%', height: '100%', objectFit: 'contain' }}
            />
          </div>
          <h3>Neon Snake</h3>
          <p>A modern twist on the Nokia classic. Fast reflexes required.</p>
        </div>

        <div className="game-card quiz" onClick={() => onSelectGame('quiz-lobby')}>
          <div className="game-icon" style={{ background: 'transparent', border: 'none', boxShadow: 'none' }}>
            <img
              src="https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEhSmKZvI3_KZyk84QGsFN3ScQkr168BBT-4Oivjp8eu9aU_od46MiBJmOywv0xkRtVj_QPUPXv2LYiDpNBo5uSXkgjaBX4Ymh9K83AS8n4GESVeU8X3hBfwOOOjtmvsg9dzR2G1KFix0Qa46InkAL_wqwc_SC6ksl0OR25eAU3QfmFnWzs24FywHcJC7A/w1600/quiz.webp"
              alt="QuizMaster"
              referrerPolicy="no-referrer"
              style={{ width: '100%', height: '100%', objectFit: 'contain' }}
            />
          </div>
          <h3>QuizMaster</h3>
          <p>Answer rapidly. The legacy mini-game tests your knowledge.</p>
        </div>

      </div>
    
    </div>
  );
};

export default Home;
