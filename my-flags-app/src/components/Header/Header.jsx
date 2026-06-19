import './Header.css'
import moonIcon from '../../assets/moon.svg'
import sunIcon from '../../assets/sun.svg'

function Header({ theme, toggleTheme }) {

  return (
    <header className='header'>
      <h1 className="header__title">Where in the world?</h1>
      <button className="header__theme" onClick={toggleTheme}>
        <img src={theme === 'dark' ? sunIcon : moonIcon} alt="theme" />
        <p>{theme === 'dark' ? 'Light Mode' : 'Dark Mode'}</p>
      </button>
    </header>
  )
}

export default Header
