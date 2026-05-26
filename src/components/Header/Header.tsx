import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import logoImg from '../../assets/logo.svg';
import styles from './Header.module.scss';

interface HeaderProps {
  onMenuClick: () => void;
}

const Header: React.FC<HeaderProps> = ({ onMenuClick }) => {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState('');

  const handleLogout = () => {
    navigate('/login');
  };

  return (
    <header className={styles.header} role="banner">
      <div className={styles.left}>
        <button
          className={styles.menuBtn}
          onClick={onMenuClick}
          aria-label="Toggle sidebar menu"
        >
          <span /><span /><span />
        </button>
        <div className={styles.logo}>
          <img src={logoImg} alt="Lendsqr" className={styles.logoImg} />
        </div>
      </div>

      <div className={styles.center}>
        <div className={styles.searchBar}>
          <input
            id="header-search"
            type="search"
            placeholder="Search for anything"
            value={searchQuery}
            onChange={e => setSearchQuery(e.target.value)}
            className={styles.searchInput}
            aria-label="Search"
          />
          <button className={styles.searchBtn} aria-label="Submit search">
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
              <path d="M13 13L9.5 9.5M11 6A5 5 0 1 1 1 6a5 5 0 0 1 10 0z" stroke="white" strokeWidth="1.5" strokeLinecap="round"/>
            </svg>
          </button>
        </div>
      </div>

      <div className={styles.right}>
        <a href="#" className={styles.docsLink}>Docs</a>
        <button className={styles.iconBtn} aria-label="Notifications">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
            <path d="M12 22c1.1 0 2-.9 2-2h-4c0 1.1.89 2 2 2zm6-6V11c0-3.07-1.64-5.64-4.5-6.32V4c0-.83-.67-1.5-1.5-1.5s-1.5.67-1.5 1.5v.68C7.63 5.36 6 7.92 6 11v5l-2 2v1h16v-1l-2-2z" fill="#545F7D"/>
          </svg>
        </button>
        <div className={styles.userInfo}>
          <div className={styles.avatar} aria-label="User avatar">
            <img src="https://randomuser.me/api/portraits/men/10.jpg" alt="Admin avatar" />
          </div>
          <button className={styles.userName} onClick={handleLogout} aria-label="User menu">
            Adedeji
            <svg width="10" height="6" viewBox="0 0 10 6" fill="none" style={{marginLeft:'4px'}}>
              <path d="M1 1l4 4 4-4" stroke="#213F7D" strokeWidth="1.5" strokeLinecap="round"/>
            </svg>
          </button>
        </div>
      </div>
    </header>
  );
};

export default Header;
